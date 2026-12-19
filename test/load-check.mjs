import { pathToFileURL } from 'node:url';

export async function checkLoad(url, { requests = 100, concurrency = 10, maxP95 = 0 } = {}) {
  const timings = [];
  let next = 0;
  let failed = 0;
  const start = performance.now();
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (next < requests) {
      next++;
      const before = performance.now();
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
        await response.arrayBuffer();
        if (!response.ok) failed++;
      } catch {
        failed++;
      }
      timings.push(performance.now() - before);
    }
  }));
  timings.sort((a, b) => a - b);
  const percentile = p => Math.round(timings[Math.ceil(timings.length * p) - 1] || 0);
  const result = {
    requests, concurrency, failed,
    requestsPerSecond: Math.round(requests / ((performance.now() - start) / 1000)),
    p50Ms: percentile(0.5), p95Ms: percentile(0.95), p99Ms: percentile(0.99),
  };
  console.log('Load check', JSON.stringify(result));
  if (failed || (maxP95 && result.p95Ms > maxP95)) throw Error('Load check failed');
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const url = new URL(process.argv[2] || 'http://localhost:3000/units');
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) throw Error('Use a local URL');
  await checkLoad(url.toString(), { maxP95: Number(process.env.LOAD_P95_MS || 0) });
}
