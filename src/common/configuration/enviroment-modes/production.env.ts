import { EnvironmentInterface } from "../enviroment.interface.js";
import { defaultEnv } from "./default.env.js";

export const productionEnv = (): EnvironmentInterface => ({
  ...defaultEnv(),
  refreshTokenExpireIn: '7d',

  // PORT:6000
});