import { EnvironmentInterface } from "../enviroment.interface.js";
import { defaultEnv } from "./default.env.js";

export const stagingEnv = (): EnvironmentInterface => ({
    ...defaultEnv(),
        // PORT:5000
});