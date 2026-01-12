import Joi from "joi";

export const createDistrictSchema = Joi.object({
  name: Joi.string().required(),
  provinceId: Joi.number().required(),
});
