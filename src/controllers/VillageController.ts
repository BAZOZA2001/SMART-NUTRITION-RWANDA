import { Request, Response } from "express";
import { Village, Cell } from "../database/models";

export class VillageController {
  static async getAll(req: Request, res: Response) {
    try {
      const villages = await Village.findAll({
        include: [{ model: Cell, as: "cell" }]
      });
      return res.json(villages);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async getOne(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const village = await Village.findByPk(id, {
        include: [{ model: Cell, as: "cell" }]
      });

      if (!village) {
        return res.status(404).json({ message: "Village not found" });
      }

      return res.json(village);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const created = await Village.create(req.body);
      return res.status(201).json(created);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await Village.update(req.body, { where: { id } });
      const updated = await Village.findByPk(id);

      if (!updated) {
        return res.status(404).json({ message: "Village not found" });
      }

      return res.json(updated);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const deleted = await Village.destroy({ where: { id } });

      if (!deleted) {
        return res.status(404).json({ message: "Village not found" });
      }

      return res.json({ message: "Village deleted successfully" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }
}
