import { EnvironmentInterface } from "../enviroment.interface.js";

export const defaultEnv = (): EnvironmentInterface => ({
    PORT: Number(process.env.PORT),
});