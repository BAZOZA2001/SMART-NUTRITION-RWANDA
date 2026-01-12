import Joi from "joi";

export const createVillageSchema = Joi.object({
  name: Joi.string().required(),
  cellId: Joi.number().required()
});
