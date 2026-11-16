import{developmentEnv}from"./enviroment-modes/development.env.js";
import{stagingEnv}from"./enviroment-modes/staging.env.js";
import{productionEnv}from"./enviroment-modes/production.env.js";
import{EnvironmentInterface}from"./enviroment.interface.js";

const enviroments: Record<string, () => EnvironmentInterface> = {
development: developmentEnv,
staging: stagingEnv,
production: productionEnv,
};

export default ():EnvironmentInterface=>{
    const nodeEnv = process.env.Node_ENV || "development";
    const getEnvToLoad = enviroments[nodeEnv] ;
    console.log(`[Configuration] Loading environment: ${nodeEnv}`);
    return getEnvToLoad();
}