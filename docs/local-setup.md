# Local setup

Install dependencies with `pnpm install --frozen-lockfile` and start MongoDB with `pnpm docker:up`.
Compose initializes a single-node MongoDB replica set, MinIO bucket, and Mailpit. Wait for MongoDB to become healthy and minio-init to exit with code 0.

Create a `.env` file locally. The values below are examples and must be replaced with your own credentials.
Keep `.env` out of Git.

```dotenv
NODE_ENV=development
PORT=3000
FULLBACK_LANGUAGE=ar
MONGO_URI=mongodb://localhost:27017/airbnb?replicaSet=rs0
JWT_SECRET=replace-with-a-long-random-secret
ACCESS_TOKEN_EXPIRE_IN=15m
REFRESH_TOKEN_EXPIRE_IN=15d
SYSTEM_ADMIN_NAME=Local Admin
SYSTEM_ADMIN_EMAIL=admin@example.com
SYSTEM_ADMIN_PASSWORD=replace-with-a-strong-password
AWS_S3_BUCKET_NAME=your-bucket
AWS_S3_REGION=us-east-1
AWS_S3_ACCESS_KEY_ID=your-access-key
AWS_S3_SECRET_ACCESS_KEY=your-secret-key
MINIO_S3_ENDPOINT=
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_SECURE=false
SMTP_FROM=your-verified-sender@example.com
SMTP_AUTH_EMAIL=your-smtp-user
SMTP_AUTH_PASS=your-smtp-password
```

The Compose override uses the AWS_S3_* values as local MinIO credentials and creates the bucket. Open the MinIO console at http://localhost:9001 and Mailpit at http://localhost:8025. The MinIO image is a pinned community build from coollabsio. For external services, remove the override and configure your own S3 and SMTP credentials.
For local SMTP without authentication, leave the two `SMTP_AUTH_*` values empty.

Run `pnpm start:dev` and open `http://localhost:3000/api/docs`.
Registration uses `/otp/send`, `/otp/verify`, then `/auth/register` with `otpCode`.
Password reset uses `/forget-password/send`, `/forget-password/verify`, then `/forget-password/reset` with `code` and `newPassword`.

Transactions require a replica set. Before public deployment, add request rate limiting to the public email and OTP endpoints and configure monitoring and secret management.
