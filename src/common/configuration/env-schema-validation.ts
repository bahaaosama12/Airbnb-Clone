import Joi from 'joi';

export const envSchema = Joi.object({
  PORT: Joi.number().integer().default(3000),
  NODE_ENV: Joi.string().required(),
  FULLBACK_LANGUAGE: Joi.string().default('ar'),
  MONGO_URI: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  ACCESS_TOKEN_EXPIRE_IN: Joi.string().default('7d'),
  REFRESH_TOKEN_EXPIRE_IN: Joi.string().default('15d'),
  SYSTEM_ADMIN_NAME: Joi.string().required(),
  SYSTEM_ADMIN_EMAIL: Joi.string().email().required(),
  SYSTEM_ADMIN_PASSWORD: Joi.string().required(),
});
