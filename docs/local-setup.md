# Local setup

Copy `.env.example` to `.env` and replace the placeholder credentials. The example uses the services in the Compose files.

```powershell
Copy-Item .env.example .env
pnpm install --frozen-lockfile
pnpm docker:up
docker compose ps -a
```

Wait for MongoDB to be healthy and for `minio-init` to exit successfully. The MongoDB container initializes a single-node replica set because booking and password-reset operations use transactions.

| Variables | Local use |
| --- | --- |
| `NODE_ENV`, `PORT` | App environment and HTTP port |
| `FULLBACK_LANGUAGE` | Fallback language, `ar` or `en` |
| `MONGO_URI` | MongoDB connection string with `replicaSet=rs0` |
| `JWT_SECRET`, `ACCESS_TOKEN_EXPIRE_IN`, `REFRESH_TOKEN_EXPIRE_IN` | JWT signing secret and token lifetimes |
| `SYSTEM_ADMIN_NAME`, `SYSTEM_ADMIN_EMAIL`, `SYSTEM_ADMIN_PASSWORD` | Initial system administrator |
| `AWS_S3_BUCKET_NAME`, `AWS_S3_REGION`, `AWS_S3_ACCESS_KEY_ID`, `AWS_S3_SECRET_ACCESS_KEY` | Storage bucket and credentials |
| `MINIO_S3_ENDPOINT` | Local MinIO endpoint |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_FROM` | Mailpit connection and sender |
| `SMTP_AUTH_EMAIL`, `SMTP_AUTH_PASS` | Leave empty for local Mailpit |

The Compose override uses the storage credentials for the local MinIO instance and creates the configured bucket. Keep `.env` out of Git.

```powershell
pnpm start:dev
```

Open [Swagger](http://localhost:3000/api/docs), [Mailpit](http://localhost:8025) or the [MinIO console](http://localhost:9001).

For registration, send and verify a code through `/otp/send` and `/otp/verify`, then call `/auth/register` with `otpCode`. Password recovery uses `/forget-password/send`, `/verify` and `/reset`.

After building, `pnpm test:e2e` starts an isolated app instance against these local services. It creates and removes a temporary database and storage bucket. `pnpm docker:down` stops the services while keeping their volumes.
