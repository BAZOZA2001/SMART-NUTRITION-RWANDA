import Joi from "joi";

export const cellSchema = Joi.object({
  cellName: Joi.string().min(2).required(),
  sectorId: Joi.number().required(),
});
