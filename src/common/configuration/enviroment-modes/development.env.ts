import { EnvironmentInterface } from "../enviroment.interface.js";
import { defaultEnv } from "./default.env.js";

export const developmentEnv = (): EnvironmentInterface => ({
    ...defaultEnv(),
    // PORT:4000
});