# Airbnb Clone API

A NestJS backend for an Airbnb-style booking platform. It includes account verification, listing management, availability checks, bookings, favorites, reviews, and administration.

## Stack

TypeScript, NestJS, MongoDB with Mongoose, JWT, Swagger, Docker Compose, S3-compatible storage, and SMTP.

## Run locally

1. Install the Node.js version in `.nvmrc` and pnpm.
2. Run `pnpm install --frozen-lockfile`.
3. Copy `.env.example` to `.env`, replace the placeholder credentials, and review the [local setup guide](docs/local-setup.md).
4. Run `pnpm docker:up`, then `pnpm start:dev`.
5. Open [Swagger](http://localhost:3000/api/docs). Mailpit is available at [localhost:8025](http://localhost:8025).

## API flows

- Register with `POST /otp/send`, `POST /otp/verify`, then `POST /auth/register` using the verified `otpCode`.
- Sign in with `POST /auth/login`. Use the returned access token for protected routes.
- Administrators manage countries, cities, currencies, unit categories, and application settings.
- Users can publish units with photos, request bookings, manage favorites, and review completed bookings.
- Password recovery uses the `POST /forget-password/send`, `/verify`, and `/reset` endpoints.

## Code navigation

- [Use cases](docs/use-cases.md) show where request-specific business rules live.
- [Repositories](docs/repositories.md) show how modules access MongoDB and shared data operations.
- [Local setup](docs/local-setup.md) lists environment variables and service requirements.

## Integration checks

With the local services running, run `pnpm build` and `node test/full-flow.mjs`.
The check creates a uniquely named temporary database and bucket, exercises the API, and removes its test data afterward. It exits nonzero when a check fails.

Run `pnpm test` for unit tests and `pnpm test:e2e` for the integration flow after building. The integration flow requires the local MongoDB replica set, MinIO, and Mailpit configuration.

Errors and validation messages support Arabic and English. Select a language with `?lang=ar`, the `x-lang` header, or `Accept-Language`, in that order. The configured fallback is `FULLBACK_LANGUAGE`.

Refresh tokens issued before the change to SHA-256 storage require a new login. Booking writes use MongoDB transactions and require a replica set.
