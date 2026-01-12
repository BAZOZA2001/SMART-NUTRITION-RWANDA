import { Request, Response } from "express";
import { Province } from "../database/models";

export class ProvinceController {
  static async getAll(req: Request, res: Response) {
    const provinces = await Province.findAll();
    return res.json(provinces);
  }

  static async getOne(req: Request, res: Response) {
    const { id } = req.params;
    const province = await Province.findByPk(id);
    if (!province) return res.status(404).json({ message: "Not found" });
    return res.json(province);
  }

  static async create(req: Request, res: Response) {
    const province = await Province.create(req.body);
    return res.status(201).json(province);
  }

  static async update(req: Request, res: Response) {
    const { id } = req.params;
    await Province.update(req.body, { where: { id } });
    const updated = await Province.findByPk(id);
    return res.json(updated);
  }

  static async delete(req: Request, res: Response) {
    const { id } = req.params;
    await Province.destroy({ where: { id } });
    return res.json({ message: "Deleted" });
  }
}
