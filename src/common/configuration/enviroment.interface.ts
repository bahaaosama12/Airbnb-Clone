export interface EnvironmentInterface {
  PORT: number;
  fullbackLanguage: string;
  mongodbUri: string;
  jwtSecret: string;
  accessTokenExpireIn: string;
  refreshTokenExpireIn: string;
}
