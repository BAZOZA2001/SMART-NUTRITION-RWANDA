import Joi from "joi";

export const createProvinceSchema = Joi.object({
  name: Joi.string().required(),
});
