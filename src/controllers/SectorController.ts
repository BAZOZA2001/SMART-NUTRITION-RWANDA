import { Request, Response } from "express";
import { Sector } from "../database/models";

export class SectorController {
  static async getAll(req: Request, res: Response) {
    const data = await Sector.findAll({ include: ["district"] });
    return res.json(data);
  }

  static async getOne(req: Request, res: Response) {
    const { id } = req.params;
    const data = await Sector.findByPk(id, { include: ["district"] });
    if (!data) return res.status(404).json({ message: "Not found" });
    return res.json(data);
  }

  static async create(req: Request, res: Response) {
    const created = await Sector.create(req.body);
    return res.status(201).json(created);
  }

  static async update(req: Request, res: Response) {
    const { id } = req.params;
    await Sector.update(req.body, { where: { id } });
    const updated = await Sector.findByPk(id);
    return res.json(updated);
  }

  static async delete(req: Request, res: Response) {
    const { id } = req.params;
    await Sector.destroy({ where: { id } });
    return res.json({ message: "Deleted" });
  }
}
