import Joi from "joi";

export const userSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(6).max(100).required(),
});

export const userIdSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),

  password: Joi.string().required(),
});
