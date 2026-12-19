import { EnvironmentInterface } from '../enviroment.interface.js';

export const defaultEnv = (): EnvironmentInterface => ({
  PORT: Number(process.env.PORT) || 3000,
  fullbackLanguage: process.env.FULLBACK_LANGUAGE as string,
  mongodbUri: process.env.MONGO_URI as string,
  jwtSecret: process.env.JWT_SECRET as string,
  accessTokenExpireIn: process.env.ACCESS_TOKEN_EXPIRE_IN as string,
  refreshTokenExpireIn: process.env.REFRESH_TOKEN_EXPIRE_IN as string,
  awsS3: {
    bucketName: process.env.AWS_S3_BUCKET_NAME as string,
    region: process.env.AWS_S3_REGION as string,
    accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY as string,
    endpoint: process.env.MINIO_S3_ENDPOINT || '',
  },
  smtp: {
    from: process.env.SMTP_FROM as string,
    host: process.env.SMTP_HOST as string,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_AUTH_EMAIL && process.env.SMTP_AUTH_PASS
      ? { user: process.env.SMTP_AUTH_EMAIL, pass: process.env.SMTP_AUTH_PASS } : undefined,
  },
  systemAdmin: {
    name: process.env.SYSTEM_ADMIN_NAME as string,
    email: process.env.SYSTEM_ADMIN_EMAIL as string,
    password: process.env.SYSTEM_ADMIN_PASSWORD as string,
  },
});
