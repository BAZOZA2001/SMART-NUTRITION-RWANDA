import { Request, Response } from "express";
import { District, Province } from "../database/models";

export class DistrictController {
  static async getAll(req: Request, res: Response) {
    try {
      const districts = await District.findAll({
        include: [{ model: Province, as: "province" }],
      });

      return res.json(districts);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async getOne(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const district = await District.findByPk(id, {
        include: [{ model: Province, as: "province" }],
      });

      if (!district) {
        return res.status(404).json({ message: "District not found" });
      }

      return res.json(district);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const created = await District.create(req.body);
      return res.status(201).json(created);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await District.update(req.body, { where: { id } });
      const updated = await District.findByPk(id);

      if (!updated) {
        return res.status(404).json({ message: "District not found" });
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

      const deleted = await District.destroy({ where: { id } });

      if (!deleted) {
        return res.status(404).json({ message: "District not found" });
      }

      return res.json({ message: "District deleted successfully" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  }
}
