import Joi from 'joi';

export const envSchema = Joi.object({
  PORT: Joi.number().integer().default(3000),
  NODE_ENV: Joi.string().required(),
  FULLBACK_LANGUAGE: Joi.string().default('ar'),
  MONGO_URI:Joi.string().required(),
  JWT_SECRET:Joi.string().required(),
  ACCESS_TOKEN_EXPIRE_IN:Joi.string().required().default('7h'),
  REFRESH_TOKEN_EXPIRE_IN:Joi.string().required().default('15d')
});
