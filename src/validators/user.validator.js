import Joi from "joi";

export const userLoginSchema = Joi.object({
    email: Joi.string().email().trim().required(),
    password: Joi.string().required(),
});
export const userSignupSchema = Joi.object({
    firstName: Joi.string().min(2).max(50).trim().required(),
    lastName: Joi.string().min(2).max(50).trim().required(),
    email: Joi.string().email().trim().required(),
    password: Joi.string().min(6).max(100).required(),
});
export const userUpdateProfileSchema = Joi.object({
    firstName: Joi.string().min(2).max(50).trim().optional(),
    lastName: Joi.string().min(2).max(50).trim().optional(),
});