import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { checkLoad } from './load-check.mjs';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Run against an isolated database and bucket on the local development services.
const root = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
process.loadEnvFile(path.join(root, '.env'));
const require = createRequire(path.join(root, 'package.json'));
const mongoose = require('mongoose');
const { S3Client, CreateBucketCommand, ListObjectsV2Command, DeleteObjectsCommand, DeleteBucketCommand } = require('@aws-sdk/client-s3');
const local = h => ['localhost', '127.0.0.1', '[::1]'].includes(h);
const mongo = new URL(process.env.MONGO_URI);
const s3url = new URL(process.env.MINIO_S3_ENDPOINT);
if (!local(mongo.hostname) || !local(s3url.hostname) || !local(process.env.SMTP_HOST) || process.env.SMTP_PORT !== '1025') {
  throw Error('This test requires local MongoDB, MinIO and Mailpit.');
}
const id = randomBytes(6).toString('hex');
const dbName = `airbnb_test_${id}`, bucket = `airbnb-test-${id}`;
mongo.pathname = `/${dbName}`;
const uri = mongo.toString();
const adminEmail = `admin-${id}@example.com`, hostEmail = `host-${id}@example.com`, guestEmail = `guest-${id}@example.com`;
const password = `Local-${randomBytes(12).toString('hex')}!`;
const emails = new Set([adminEmail, hostEmail, guestEmail]);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const port = await new Promise((resolve, reject) => { const server = createServer(); server.on('error', reject); server.listen(0, '127.0.0.1', () => { const n=server.address().port; server.close(() => resolve(n)); }); });
const base = `http://127.0.0.1:${port}`;
const s3 = new S3Client({ endpoint: s3url.toString(), region: process.env.AWS_S3_REGION, forcePathStyle: true,
  credentials: { accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY } });
let child, connection, bucketCreated = false, failures = 0, passes = 0;
const attempted = new Set();
let spec;
const log = (s, label) => console.log(`${s} ${label}`);
async function call(method, url, body, token, expected) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
  const response = await fetch(base + url, { method, headers, body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body), signal: AbortSignal.timeout(20000) });
  const text = await response.text(); let json;
  try { json = text ? JSON.parse(text) : undefined; } catch { json = undefined; }
  const routePath=url.split('?')[0];
  const match = Object.keys(spec?.paths || {}).find(p=>p===routePath) || Object.keys(spec?.paths || {}).find(p => new RegExp('^' + p.replace(/\{[^}]+\}/g, '[^/]+') + '$').test(routePath));
  if (match) attempted.add(`${method.toLowerCase()} ${match}`);
  const ok = expected ? expected.includes(response.status) : response.ok;
  if (!ok) { failures++; log('FAIL', `${method} ${url.split('?')[0]} → ${response.status} ${JSON.stringify(json?.error || json?.errors || json?.message || '')}`); throw Error(`Unexpected HTTP ${response.status}`); }
  passes++; log('PASS', `${method} ${url.split('?')[0]} → ${response.status}`);
  return json?.data ?? json;
}
const post = (u,b,t) => call('POST',u,b,t);
const get = (u,t) => call('GET',u,undefined,t);
const patch = (u,b,t) => call('PATCH',u,b,t);
const del = (u,b,t) => call('DELETE',u,b,t);
async function probe(fn) { try { return await fn(); } catch { return undefined; } }
const oid = o => { const v=o?._id || o?.id; if (!v) throw Error('Response has no id'); return v; };
async function mailCode(email) {
  for (let i=0;i<30;i++) {
    const listing=await (await fetch('http://127.0.0.1:8025/api/v1/messages?limit=1000')).json();
    const message=listing.messages.find(m => m.To?.some(t => t.Address === email));
    if (message) {
      const detail=await (await fetch(`http://127.0.0.1:8025/api/v1/message/${message.ID}`)).json();
      const code=(detail.Text || '').match(/\b\d{6}\b/)?.[0];
      if (code) return code;
    }
    await sleep(300);
  }
  throw Error('OTP did not arrive in Mailpit');
}
async function register(email, name, phoneNumber) {
  await post('/otp/send',{email});
  const code=await mailCode(email);
  await post('/otp/verify',{email,code});
  const auth=await post('/auth/register',{name,email,phoneNumber,password,otpCode:code});
  return auth;
}
function form(country, city, category) {
  const f=new FormData();
  for(const [k,v] of Object.entries({title:'Local test apartment',description:'A test apartment for integration checks',address:'12 Test Street',costPerDay:'1200',country,city,unitCategory:category,roomsCount:'2',adultsCount:'3',kidsCount:'2',hasInternetService:'true',hasKitchen:'true',hasPrivateGarage:'false'})) f.append(k,v);
  const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aXcAAAAASUVORK5CYII=','base64');
  f.append('photos',new Blob([png],{type:'image/png'}),'test.png');
  return f;
}
try {
  await s3.send(new CreateBucketCommand({Bucket:bucket})); bucketCreated=true;
  connection=await mongoose.createConnection(uri,{serverSelectionTimeoutMS:10000}).asPromise();
  child=spawn(process.execPath,['dist/main.js'],{cwd:root,env:{...process.env,NODE_ENV:'development',PORT:String(port),MONGO_URI:uri,
    AWS_S3_BUCKET_NAME:bucket,JWT_SECRET:randomBytes(32).toString('hex'),SYSTEM_ADMIN_NAME:'Test Admin',SYSTEM_ADMIN_EMAIL:adminEmail,SYSTEM_ADMIN_PASSWORD:password},stdio:['ignore','pipe','pipe']});
  child.stdout.resume(); child.stderr.resume();
  for(let i=0;i<150;i++) { if(child.exitCode!==null) throw Error('Test application exited during startup'); try {const r=await fetch(base+'/api/docs-json',{signal:AbortSignal.timeout(1000)});if(r.ok){spec=await r.json();break;}}catch{} await sleep(300); }
  if(!spec) throw Error('Test application did not become ready');
  for (const [lang, expected] of [['ar', 'بيانات تسجيل الدخول غير صحيحة'], ['en', 'Invalid credentials']]) {
    const response = await fetch(base + '/auth/login?lang=' + lang, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: adminEmail, password: 'incorrect', role: 'admin' }),
    });
    const body = await response.json();
    assert.equal(response.status, 400);
    assert.equal(body.error[0].message, expected);
    const validation = await fetch(base + '/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-lang': lang },
      body: JSON.stringify({ email: 'invalid', role: 'user' }),
    });
    const errors = (await validation.json()).error;
    assert.equal(validation.status, 400);
    assert.ok(errors.some(e => e.field === 'email' && e.message.includes(lang === 'ar' ? 'بريدًا' : 'email')));
    log('PASS', 'Error and validation translation: ' + lang);
  }
  const admin=(await post('/auth/login',{email:adminEmail,password,role:'admin'})).accessToken;
  await get('/auth/me',admin);
  await call('GET','/auth/me',undefined,undefined,[401]);
  let hostAuth, guestAuth;
  try { hostAuth=await register(hostEmail,'Test Host','01000000001'); guestAuth=await register(guestEmail,'Test Guest','01000000002'); } catch(e) {log('BLOCKED','User registration flow: '+e.message);}
  let host=hostAuth?.accessToken, guest=guestAuth?.accessToken;
  if(host && guest) {
    const logged=await post('/auth/login',{email:hostEmail,password,role:'user'}); host=logged.accessToken;
    await sleep(1200);
    const refreshed=await post('/auth/refresh-token',{refreshToken:logged.refreshToken}); host=refreshed.accessToken;
    await probe(() => call('POST','/auth/refresh-token',{refreshToken:logged.refreshToken},undefined,[403]));
    const rotations = await Promise.all([1, 2].map(() => fetch(base + '/auth/refresh-token', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: refreshed.refreshToken }),
    })));
    const rotationStatuses = rotations.map(r => r.status).sort((a, b) => a - b);
    await Promise.all(rotations.map(r => r.text()));
    assert.deepEqual(rotationStatuses, [201, 403]);
    log('PASS', 'Concurrent refresh rotation');
    await get('/auth/me',host);
    await call('POST','/countries',{name:'Forbidden'},host,[403]);
  }
  const country=oid(await post('/countries',{name:'Test Country',countryCode:'TC'},admin));
  let city;
  const createdCity=await probe(() => post('/cities',{name:'Test City',country},admin));
  if(createdCity) city=oid(createdCity);
  else {
    // Fixture only in the isolated test database so later checks can continue.
    const inserted=await connection.collection('cities').insertOne({name:'Test City',country,isDeleted:false,createdAt:new Date(),updatedAt:new Date()});
    city=inserted.insertedId.toString(); log('FIXTURE','City seeded in isolated database after API failure');
  }
  const currency=oid(await post('/currencies',{name:'Test Currency',currencyCode:'TST'},admin));
  const category=oid(await post('/unit-categories',{name:'Test Apartment',icon:'home'},admin));
  await call('PUT','/app-settings',{vatRate:14,minPrice:100},admin);
  await get('/app-settings',admin);
  if (!host) throw Error('User token is required for settings authorization checks');
  const settings = await get('/app-settings',host);
  await call('PUT','/app-settings',{vatRate:20,minPrice:200},host,[403]);
  await call('PUT','/app-settings',{vatRate:20,minPrice:200},undefined,[401]);
  const unchanged = await get('/app-settings',host);
  assert.equal(unchanged.vatRate,settings.vatRate);
  assert.equal(unchanged.minPrice,settings.minPrice);
  for(const [route,key,value] of [['countries',country,{name:'Updated Country'}],['cities',city,{name:'Updated City'}],['currencies',currency,{name:'Updated Currency'}],['unit-categories',category,{name:'Updated Apartment'}]]) {
    await probe(() => get('/'+route,admin)); await probe(() => get(`/${route}/${key}`,admin)); await probe(() => patch(`/${route}/${key}`,value,admin));
  }
  if(host && guest) {
    const unit=await post('/units',form(country,city,category),host); const unitId=oid(unit);
    await get('/units');
    if (process.env.RUN_LOAD_CHECK === '1') await checkLoad(base + '/units');
    await get(`/units/${unitId}`); await get('/units/me',host);
    await call('PATCH',`/units/${unitId}`,{title:'Unauthorized update'},guest,[403]);
    const morePhotos=new FormData();
    morePhotos.append('photos',new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aXcAAAAASUVORK5CYII=','base64')],{type:'image/png'}),'second.png');
    await probe(() => call('PATCH',`/units/${unitId}/photos`,morePhotos,host));
    await patch(`/units/${unitId}`,{title:'Updated test apartment'},host);
    await patch(`/units/${unitId}/deactivate`,{},host); await patch(`/units/${unitId}/activate`,{},host);
    await call('POST',`/unit-favorites/${unitId}`,undefined,guest); await get('/unit-favorites',guest); await del(`/unit-favorites/${unitId}`,undefined,guest);
    const start=new Date(Date.now()+10*86400000); start.setUTCHours(0,0,0,0); const end=new Date(start.getTime()+3*86400000);
    const bookingBody={unit:unitId,checkIn:start.toISOString(),checkOut:end.toISOString(),adultsCount:2,kidsCount:1};
    await get(`/bookings/check-availability?${new URLSearchParams(bookingBody)}`);
    await probe(() => call('POST','/bookings',{...bookingBody,checkIn:new Date(start.getTime()+20*86400000).toISOString(),checkOut:new Date(end.getTime()+20*86400000).toISOString()},guest,[201]));
    const booking=await post('/bookings',{...bookingBody,notes:'Local test'},guest); const bookingId=oid(booking);
    await get('/bookings/me',guest); await get('/bookings',admin); await get(`/bookings/${bookingId}`,guest);
    await probe(() => call('PATCH',`/bookings/${bookingId}/status`,{status:'CONFIRMED'},guest,[403]));
    await probe(() => call('PATCH',`/bookings/${bookingId}/cancel`,{cancellationReason:'Not owner'},host,[403]));
    await patch(`/bookings/${bookingId}`,{notes:'Updated test note'},guest);
    await patch(`/bookings/${bookingId}/status`,{status:'CONFIRMED'},host);
    await patch(`/bookings/${bookingId}/status`,{status:'COMPLETED'},host);
    await patch(`/bookings/${bookingId}/submit-review`,{rating:5,comment:'Test review'},guest);
    await get(`/units/${unitId}/reviews`);
    const secondStart=new Date(end.getTime()+3*86400000), secondEnd=new Date(secondStart.getTime()+86400000);
    const second=await post('/bookings',{...bookingBody,notes:'Local test',checkIn:secondStart.toISOString(),checkOut:secondEnd.toISOString()},guest);
    await patch(`/bookings/${oid(second)}/cancel`,{cancellationReason:'Test cancellation'},guest);
    const raceBody={...bookingBody,notes:'Concurrent test',checkIn:new Date(start.getTime()+40*86400000).toISOString(),checkOut:new Date(end.getTime()+40*86400000).toISOString()};
    const race=await Promise.all([1,2].map(() => fetch(base+'/bookings',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${guest}`},body:JSON.stringify(raceBody)})));
    const statuses=race.map(r=>r.status); await Promise.all(race.map(r=>r.text()));
    if(statuses.filter(s=>s===201).length!==1 || statuses.filter(s=>s===400).length!==1) {failures++;log('FAIL',`Concurrent booking accepted twice (${statuses.join(',')})`);}
    else {passes++;log('PASS',`Concurrent booking statuses ${statuses.join(',')}`);}
    const currentUnit=await get(`/units/${unitId}`);
    if(currentUnit.photos?.length) await del(`/units/${unitId}/photos`,{photos:currentUnit.photos},host);
    await del(`/units/${unitId}`,undefined,host);
    await post('/forget-password/send',{email:guestEmail});
    const code=await mailCode(guestEmail);
    await post('/forget-password/verify',{email:guestEmail,code});
    await post('/forget-password/reset',{email:guestEmail,code,newPassword:password+'-new'});
    await post('/auth/login',{email:guestEmail,password:password+'-new',role:'user'});
  }
  await post('/mail/send',{to:guestEmail,subject:'Local API smoke test',text:'Test message'},admin);
  for(const [route,key] of [['unit-categories',category],['currencies',currency],['cities',city],['countries',country]]) await probe(() => del(`/${route}/${key}`,undefined,admin));
  const attempts = await Promise.all(Array.from({ length: 25 }, () => fetch(base + '/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-lang': 'en' },
    body: JSON.stringify({ email: 'rate-limit-test@example.com', password: 'incorrect', role: 'admin' }),
  })));
  const limited = attempts.filter(response => response.status === 429);
  assert.ok(limited.length > 0);
  assert.ok(attempts.every(response => [400, 429].includes(response.status)));
  assert.ok(limited.every(response => Number(response.headers.get('retry-after')) > 0));
  await Promise.all(attempts.map(response => response.text()));
  log('PASS', 'Rate limit rejects concurrent login attempts with Retry-After');
} catch(e) { log('BLOCKED',e.message); failures++; }
finally {
  if(child && child.exitCode===null) {child.kill(); await sleep(800);}
  if(connection && /^airbnb_test_[a-f0-9]{12}$/.test(dbName)) {try {await connection.dropDatabase();} catch {failures++; log('WARN','Test database cleanup failed');} await connection.close();}
  if(bucketCreated && /^airbnb-test-[a-f0-9]{12}$/.test(bucket)) {try {let page; do {page=await s3.send(new ListObjectsV2Command({Bucket:bucket}));if(page.Contents?.length) await s3.send(new DeleteObjectsCommand({Bucket:bucket,Delete:{Objects:page.Contents.map(o=>({Key:o.Key}))}}));} while(page.IsTruncated); await s3.send(new DeleteBucketCommand({Bucket:bucket}));} catch {failures++;log('WARN','Test bucket cleanup failed');}}
  try {const listing=await (await fetch('http://127.0.0.1:8025/api/v1/messages?limit=1000')).json(); const ids=listing.messages.filter(m=>m.To?.some(t=>emails.has(t.Address))).map(m=>m.ID); if(ids.length) await fetch('http://127.0.0.1:8025/api/v1/messages',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({IDs:ids})});} catch {log('WARN','Mailpit cleanup failed');}
  s3.destroy();
  const all=Object.entries(spec?.paths||{}).flatMap(([p,methods])=>Object.keys(methods).filter(m=>['get','post','put','patch','delete'].includes(m)).map(m=>`${m} ${p}`));
  console.log(`Checks passed=${passes} failures=${failures} routes attempted=${attempted.size}/${all.length}`);
  const missing=all.filter(r=>!attempted.has(r)); if(missing.length) console.log('Routes not exercised:',missing.join(', '));
  if(failures) process.exitCode=1;
}
