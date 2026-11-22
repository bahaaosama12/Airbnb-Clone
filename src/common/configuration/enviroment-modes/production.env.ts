import { EnvironmentInterface } from "../enviroment.interface.js";
import { defaultEnv } from "./default.env.js";

export const productionEnv = (): EnvironmentInterface => ({
    ...defaultEnv(),
    // PORT:6000
});