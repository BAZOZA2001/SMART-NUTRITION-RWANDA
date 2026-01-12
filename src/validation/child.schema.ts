import Joi from "joi";

export const childSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  dateOfBirth: Joi.date().required(),
  gender: Joi.string().valid("M", "F").required(),
  parentNames: Joi.string().optional(),
  villageId: Joi.number().required(),
});
