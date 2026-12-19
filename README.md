# Airbnb Clone API

A NestJS backend for an accommodation marketplace. Users can list a unit, manage its photos, request stays, save favorites and review completed bookings. System administrators maintain the reference data and application settings used by the booking flow.

The project grew out of the [NestJS Airbnb Clone API course project](https://github.com/Boghdady/nestjs-airbnb-clone-api). This repository follows that project’s module structure and extends the local setup with ESM imports, isolated integration checks and the fixes described below.

## Getting started

Use Node.js 24.14.0 and pnpm. Docker Compose starts a MongoDB replica set, MinIO and Mailpit for local development.

~~~powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env
~~~

Open `.env` and replace the placeholder credentials. Keep the file out of Git. The [local setup guide](docs/local-setup.md) lists the settings and explains the service configuration.

~~~powershell
pnpm docker:up
pnpm start:dev
~~~

Wait for MongoDB to become healthy and for the MinIO initialization container to finish. Swagger is at [http://localhost:3000/api/docs](http://localhost:3000/api/docs), Mailpit at [http://localhost:8025](http://localhost:8025), and the MinIO console at [http://localhost:9001](http://localhost:9001).

## What the API covers

| Area | Routes and behavior |
| --- | --- |
| Accounts | `/otp/send`, `/otp/verify`, `/auth/register`, `/auth/login`, `/auth/refresh-token`, `/auth/me` |
| Password recovery | `/forget-password/send`, `/forget-password/verify`, `/forget-password/reset` |
| Reference data | Countries, cities, currencies and unit categories have create, list, detail, update and soft-delete operations |
| Settings | `/app-settings` stores the VAT rate and minimum listing price |
| Units | `/units` supports listing, owner updates, activation, photos and public browsing |
| Bookings | `/bookings` checks availability, calculates charges, records requests and supports status changes and cancellation |
| Favorites and reviews | `/unit-favorites` saves units for a user; completed bookings can be reviewed through the booking endpoint |
| Email | SMTP sends verification and recovery codes. Administrators can also use `/mail/send` |

Swagger contains the request bodies, response schemas and authorization requirements for individual routes. Sign in and use **Authorize** with the access token to try protected endpoints.

## Roles and a booking walkthrough

There are two stored roles, `admin` and `user`. A user acts as a host when managing a unit they own and as a guest when requesting a stay. Ownership checks are performed in the relevant use cases.

1. Sign in as the system administrator configured in `.env`. Create a country, city, currency and unit category, then set the application’s VAT rate and minimum price.
2. Send and verify an email OTP, then register a user with the verified code. Register a second user for the guest flow.
3. As the host, create a unit with its location, category, capacity, daily price and photos.
4. As the guest, check availability and submit a booking request. The booking calculation uses the daily price, number of days and configured VAT.
5. The host can update the booking status. The guest can cancel an eligible booking and submit a review after completion.

The access token is used for protected requests. Refresh tokens are rotated on use and stored as SHA-256 digests. Tokens issued before the storage change require a new login.

## How the code is organized

Each feature lives under `src` with its controller, service, DTOs, schema, repository and use cases where needed. The application uses TypeScript with ESM, so relative imports include the `.js` extension.

~~~mermaid
flowchart LR
    Client --> Guards
    Guards --> Controller
    Controller --> Service
    Service --> UseCase
    UseCase --> Repository
    Repository --> Mongoose
    Mongoose --> MongoDB
~~~

### Use cases and single responsibility

Controllers handle HTTP inputs and route metadata. Services expose feature operations and delegate to a use case. A use case owns the rules for one operation.

For example, `CreateCountryUsecase` checks whether a country already exists, calls `CountryRepository` to save it and maps the result to a response DTO. The controller does not need to know how that query is written.

The [use case walkthrough](docs/use-cases.md) follows the request through these layers with a sequence diagram.

### Repository pattern

`BaseRepository<T>` contains shared Mongoose operations such as creation, lookup, updates, pagination and aggregation. Feature repositories provide their own model and can add queries specific to that feature.

`findOne` returns a lean object. `create` returns a hydrated Mongoose document. Keeping that distinction in mind matters when mapping results to DTOs.

See the [repository guide](docs/repositories.md) for the data-access diagram and examples.

### Validation, authorization and responses

- DTOs use class-validator and Swagger decorators. The global validation pipe transforms input and rejects unknown fields.
- JWT and role guards protect routes by default. Public routes use `@Public()`, and role restrictions use `@Authorize()`.
- A response interceptor wraps ordinary responses in `data` and includes `meta` for paginated results.
- The exception filter formats errors. Arabic and English messages live in `src/i18n`. Select a language with `?lang=ar`, `x-lang` or `Accept-Language`, in that order. `FULLBACK_LANGUAGE` sets the fallback.
- Request logging records the method, URL, status, duration and request ID.

### Bookings and storage

Booking creation and date changes use a MongoDB transaction and a write on the unit to serialize competing requests. This requires a replica set. Unit photos are stored through the S3-compatible storage service, with MinIO used locally. Mailpit captures development emails so OTP and password-reset flows can be tested without sending real mail.

## Checks

~~~powershell
pnpm test
pnpm exec tsc --noEmit --incremental false -p tsconfig.json
pnpm lint
pnpm build
pnpm test:e2e
~~~

The end-to-end check needs the local services and a completed build. It starts a separate app instance, creates a temporary database and bucket, exercises the API and removes its test data. The flow includes role checks, token rotation, translations and concurrent booking requests.

For a shorter run after building, use `node test/full-flow.mjs` to see each check in the terminal.

## Request limits and performance checks

Login, registration, refresh and password-recovery endpoints have request limits. OTP and email endpoints also limit requests per normalized email address. Counters are stored in MongoDB and expire after the configured window. A rejected request returns HTTP 429 with a `Retry-After` header.

The policy values are in [rate-limit.policy.ts](src/common/rate-limit/rate-limit.policy.ts). The application uses the request IP reported by Express. Configure trusted proxies explicitly if the API runs behind a reverse proxy.

Run `pnpm audit --audit-level high` to check dependency advisories. The GitHub Actions workflow runs the type check, audit, lint, unit tests, build and integration checks.

For a local read-only load check against a running API, use `node test/load-check.mjs http://localhost:3000/units`. It reports throughput and latency percentiles. Set `LOAD_P95_MS` to enforce a local p95 threshold. The integration workflow also runs a small load check against its isolated test application.

## Before deploying

Use a managed replica set or an equivalent MongoDB deployment with transactions, private storage credentials, a real SMTP provider and a strong JWT secret. Configure monitoring, backups and a secret-management process before exposing the API to the internet. Use a strong production JWT secret of at least 32 characters.
