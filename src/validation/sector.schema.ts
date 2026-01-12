import Joi from "joi";

export const createSectorSchema = Joi.object({
  name: Joi.string().required(),
  districtId: Joi.number().required(),
});
