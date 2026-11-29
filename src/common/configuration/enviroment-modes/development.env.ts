import { EnvironmentInterface } from "../enviroment.interface.js";
import { defaultEnv } from "./default.env.js";

export const developmentEnv = (): EnvironmentInterface => ({
    ...defaultEnv(),
  refreshTokenExpireIn:'15d',

    // PORT:4000
});