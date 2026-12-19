export interface EnvironmentInterface {
  PORT: number;
  fullbackLanguage: string;
  mongodbUri: string;
  jwtSecret: string;
  accessTokenExpireIn: string;
  refreshTokenExpireIn: string;
  systemAdmin: ISystemAdmin;
  smtp: ISmtp;
  awsS3: { bucketName: string; region: string; accessKeyId: string; secretAccessKey: string; endpoint: string };
}

export interface ISystemAdmin {
  name: string;
  email: string;
  password: string;
}

export interface ISmtp {
  from: string;
  host: string;
  port: number;
  secure: boolean;
  auth?: { user: string; pass: string };
}
