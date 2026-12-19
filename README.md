# Airbnb Clone API

A NestJS REST API for an accommodation marketplace. A user can publish a unit, manage its photos, request a stay, save favorites and review a completed booking. The API also maintains location and category data, VAT and minimum listing price settings.

Browse the [public Swagger reference](https://bahaaosama12.github.io/Airbnb-Clone/). It is read-only; run the API locally to send requests.

The API runs locally with MongoDB, MinIO and Mailpit. Swagger is available at [http://localhost:3000/api/docs](http://localhost:3000/api/docs) once the app starts.

## Stack

| Area | Technology |
| --- | --- |
| API | NestJS, TypeScript, Node.js, ESM |
| Data | MongoDB, Mongoose |
| Authentication | JWT access and refresh tokens, bcrypt password hashing |
| Files and email | S3-compatible storage with MinIO locally, SMTP with Mailpit locally |
| Validation and docs | class-validator, class-transformer, Swagger |
| Language | nestjs-i18n with English and Arabic messages |
| Checks | Vitest, Oxlint, TypeScript, GitHub Actions |

## Run locally

Install Node.js 24.14.0, pnpm 12.16.1 and Docker with Compose. The Node version is also in [`.nvmrc`](.nvmrc).

```powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env
```

Edit `.env` and replace the placeholder secrets and credentials. The example points to the local services. Keep `.env` out of Git.

```powershell
pnpm docker:up
docker compose ps -a
pnpm start:dev
```

Wait for MongoDB to be healthy and `minio-init` to finish successfully before starting the app. The Compose setup initializes a single-node replica set for transactions.

| Service | Local address |
| --- | --- |
| API documentation | [localhost:3000/api/docs](http://localhost:3000/api/docs) |
| Mailpit inbox | [localhost:8025](http://localhost:8025) |
| MinIO console | [localhost:9001](http://localhost:9001) |
| MongoDB | `localhost:27017` |

On startup, the app creates the configured system administrator if that email does not already exist. Changing the password in `.env` does not reset an existing administrator's password.

See the [local setup guide](docs/local-setup.md) for environment variables and service details. Stop the containers with `pnpm docker:down`. The named volumes remain available for the next run.

## Entry point and application setup

[`src/main.ts`](src/main.ts) starts the Nest application from `AppModule`, installs the global validation pipe and HTTP response headers, sets up Swagger and listens on `PORT`.

[`src/app.module.ts`](src/app.module.ts) brings the feature modules together. It registers the request-limit, JWT and role guards and the response interceptor. [`src/core.module.ts`](src/core.module.ts) configures environment loading, MongoDB, translation, the exception filter and request logging.

```mermaid
flowchart TD
    Main["main.ts · bootstrap()"] --> App["AppModule"]
    App --> Core["CoreModule"]
    App --> Features["Feature modules"]
    Core --> Config["ConfigModule"]
    Core --> Mongo["MongooseModule"]
    Core --> I18n["I18nModule"]
    Main --> Pipes["Global validation pipe"]
    Main --> Swagger["Swagger · /api/docs"]
    Main --> Listen["HTTP listener"]
```

## Request architecture

Most feature modules follow the same path through the application. Guards decide whether a request may proceed. The controller handles HTTP details, the service delegates the operation and a use case applies its rules. Repositories handle persistence through Mongoose.

```mermaid
flowchart LR
    Client["API client"] --> Guards["Rate limit / JWT / role guards"]
    Guards --> Pipe["Validation pipe"]
    Pipe --> Controller["Controller"]
    Controller --> Service["Feature service"]
    Service --> UseCase["Use case"]
    UseCase --> Repo["Feature repository"]
    Repo --> Model["Mongoose model"]
    Model --> DB[("MongoDB")]
    Controller -. "response" .-> Interceptor["Response interceptor"]
    Interceptor -.-> Client
```

Some use cases also call another feature's service. Booking, for example, reads unit details and application settings to calculate the price.

### Use cases and single responsibility

An operation has its own use case when it needs business rules. `CreateCountryUsecase` checks for a duplicate country, saves it through `CountryRepository` and maps the result to a response DTO. The controller handles the route and the service calls `execute`.

```mermaid
sequenceDiagram
    participant C as Client
    participant H as CountriesController
    participant S as CountriesService
    participant U as CreateCountryUsecase
    participant R as CountryRepository
    participant D as MongoDB
    C->>H: POST /countries
    H->>S: create(body)
    S->>U: execute(body)
    U->>R: findOne(name)
    R->>D: Query
    D-->>R: Existing country or null
    R-->>U: Result
    U->>R: create(body)
    R->>D: Save
    D-->>R: Saved document
    R-->>U: Document
    U-->>S: CountryResponseDto
    S-->>H: Response DTO
    H-->>C: HTTP response
```

This example assumes the country does not already exist. The use case rejects duplicates before the write. See [use cases](docs/use-cases.md) for the walkthrough and [the implementation](src/countries/use-cases/create-country.usecase.ts) for the exact query.

### Repository pattern and the abstract layer

`BaseRepository<T>` holds the shared data-access operations. Feature repositories extend it with their schema's model and can add queries specific to the feature. It is a shared base class in this project.

```mermaid
classDiagram
    class BaseRepository~T~ {
        +create(body)
        +findOne(filter)
        +findById(id)
        +findPaginated(filter, options)
        +paginatedAggregation(pipeline, options)
    }
    class CountryRepository
    class BookingRepository {
        +withUnitLock(unitId, action)
    }
    BaseRepository <|-- CountryRepository
    BaseRepository <|-- BookingRepository
    CountryRepository --> CountryModel
    BookingRepository --> BookingModel
    CountryModel --> MongoDB
    BookingModel --> MongoDB
```

`findOne` requests a lean result, which is a plain object. `create` returns a hydrated Mongoose document and supports `toObject()`. Pagination returns data, total count and page information. See [repositories](docs/repositories.md) and [BaseRepository](src/common/data-access/base-repository.ts).

## Authentication and access

The stored roles are `admin` and `user`. A user acts as a host when managing their own unit and as a guest when requesting a stay. Ownership checks live in the relevant use cases.

Registration requires an email code. Mailpit captures it during local development.

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant M as Mailpit / SMTP
    participant D as MongoDB
    C->>A: POST /otp/send
    A->>D: Store code and expiry
    A->>M: Send code
    C->>A: POST /otp/verify
    A->>D: Verify code
    C->>A: POST /auth/register with otpCode
    A->>D: Consume verified code and create user
    A->>D: Store refresh token digest
    A-->>C: Access and refresh tokens
```

Send the access token as `Authorization: Bearer <accessToken>` on protected requests. The refresh endpoint verifies the refresh JWT and replaces the stored digest atomically. A refresh token can be used once. Password recovery uses a separate send, verify and reset flow.

```mermaid
sequenceDiagram
    participant C as Client
    participant A as Auth API
    participant D as MongoDB
    C->>A: POST /auth/refresh-token
    A->>A: Verify JWT and token type
    A->>D: Replace matching token digest
    alt Digest matches
        D-->>A: Updated
        A-->>C: New access and refresh tokens
    else Token was replaced or is missing
        D-->>A: No match
        A-->>C: 403
    end
```

## Booking flow

An administrator first creates the country, city and unit category and sets the VAT rate and minimum price. A user can then create a unit with photos. Another user checks availability and submits a booking request.

```mermaid
sequenceDiagram
    participant G as Guest
    participant A as Booking API
    participant U as Booking use cases
    participant R as BookingRepository
    participant D as MongoDB
    G->>A: GET /bookings/check-availability
    A->>U: Validate dates and capacity
    U->>D: Check overlapping bookings
    U-->>G: Availability and calculated amount
    G->>A: POST /bookings
    A->>R: withUnitLock(unitId)
    R->>D: Start transaction and update unit revision
    R->>U: Validate availability and calculate price
    U->>D: Check overlap in transaction
    U-->>R: Booking data
    R->>D: Save booking and commit
    R-->>G: Booking response
```

The availability check is a snapshot. Booking creation and date changes take a unit lock inside a MongoDB transaction and check availability again. The calculation uses the daily price, number of days and configured VAT. Transactions require a replica set.

The host can change a booking's status. The guest can update or cancel an eligible booking and submit a review after completion. Favorites and reviews are available through their own routes.

## Routes by feature

Swagger has the full DTOs, query parameters and response schemas. The table is a starting point for exploring the API.

| Feature | Main routes | Access |
| --- | --- | --- |
| Authentication | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh-token`, `GET /auth/me` | Register, login and refresh are public |
| Email verification | `POST /otp/send`, `POST /otp/verify` | Public |
| Password recovery | `POST /forget-password/send`, `/verify`, `/reset` | Public |
| Reference data | `/countries`, `/cities`, `/currencies`, `/unit-categories` | Admin writes; authenticated reads |
| Settings | `GET /app-settings`, `PUT /app-settings` | Authenticated read, system admin write |
| Units | `GET /units`, `GET /units/:id`, `POST /units`, `GET /units/me` | Public browsing, user-owned writes |
| Unit photos | `PATCH /units/:id/photos`, `DELETE /units/:id/photos` | Unit owner |
| Bookings | `GET /bookings/check-availability`, `POST /bookings`, `GET /bookings/me`, `GET /bookings/:id` | Availability is public; booking access is checked |
| Booking actions | `PATCH /bookings/:id`, `/:id/cancel`, `/:id/status`, `/:id/submit-review` | Guest or host, depending on the action |
| Favorites | `POST /unit-favorites/:unitId`, `DELETE /unit-favorites/:unitId`, `GET /unit-favorites` | User |
| Reviews | `GET /units/:id/reviews` | Public |
| Mail | `POST /mail/send` | Admin |

For example, sign in with `POST /auth/login` and a body like this. Use `admin` for the configured administrator.

```json
{
  "email": "user@example.com",
  "password": "your-password",
  "role": "user"
}
```

Successful responses are wrapped in `data`. Paginated responses also include `meta` with the count, page, limit and page count. Errors contain an `error` array.

After creating a unit, a guest can send a booking request to `POST /bookings` with the unit's MongoDB ID and the requested dates.

```json
{
  "unit": "60d21b4967d0d8992e610c85",
  "checkIn": "2027-01-10T00:00:00.000Z",
  "checkOut": "2027-01-13T00:00:00.000Z",
  "adultsCount": 2,
  "kidsCount": 1,
  "notes": "Late check-in"
}
```

Use the guest's access token for this request. The booking response includes the calculated amounts and status.

## Other shared pieces

- **Validation and errors** use a global validation pipe and exception filter. Unknown input fields are rejected. Select Arabic or English with `?lang=ar`, `x-lang` or `Accept-Language`, in that order. `FULLBACK_LANGUAGE` controls the fallback.
- **Rate limiting** applies to authentication, OTP and password recovery routes. Counters are stored in MongoDB. A limited request returns 429 with a `Retry-After` header. The [policy file](src/common/rate-limit/rate-limit.policy.ts) lists the limits.
- **File storage** validates uploaded photos and sends them through the S3-compatible storage service. MinIO provides the local bucket.
- **Logging** records request method, URL, status, duration and request ID. Swagger decorators describe the routes and their DTOs.

## Project map

| Directory | Responsibility |
| --- | --- |
| [auth](src/auth) | Login, registration, refresh tokens, guards and authorization decorators |
| [users](src/users), [system-admins](src/system-admins) | Account data and system administrator initialization |
| [otp](src/otp), [forget-password](src/forget-password), [mail](src/mail) | Verification, recovery and email delivery |
| [countries](src/countries), [cities](src/cities), [currencies](src/currencies), [unit-categories](src/unit-categories) | Reference data |
| [app-settings](src/app-settings) | VAT and minimum listing price |
| [units](src/units), [files-upload](src/files-upload) | Listings, ownership and photo storage |
| [bookings](src/bookings), [unit-reviews](src/unit-reviews), [unit-favorites](src/unit-favorites) | Booking lifecycle, reviews and saved units |
| [common](src/common), [i18n](src/i18n) | Shared data access, configuration, filters, interceptors, rate limits and translations |

## Tests and checks

```powershell
pnpm test
pnpm exec tsc --noEmit --incremental false -p tsconfig.json
pnpm lint
pnpm build
pnpm test:e2e
```

The integration check requires the local services and a completed build. It starts a separate app instance, creates a temporary database and bucket, exercises the API and removes its test data. It covers the account flows, role checks, token rotation, translations, bookings and uploads.

To see the individual checks, run `node test/full-flow.mjs` after building. For a small read-only load check against a running local API, run `node test/load-check.mjs http://localhost:3000/units`. Set `LOAD_P95_MS` if you want to enforce a local latency threshold.

[GitHub Actions](.github/workflows/ci.yml) runs the type check, dependency audit, lint, unit tests, build and integration checks on pushes and pull requests.
