export interface EnvironmentInterface {
  PORT: number;
  fullbackLanguage: string;
  mongodbUri: string;
  jwtSecret: string;
  accessTokenExpireIn: string;
  refreshTokenExpireIn: string;
  systemAdmin: ISystemAdmin;
  awsS3: { bucketName: string; region: string; accessKeyId: string; secretAccessKey: string; endpoint: string };
}

export interface ISystemAdmin {
  name: string;
  email: string;
  password: string;
}
