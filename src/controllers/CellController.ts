import { Request, Response } from "express";
import { Cell } from "../database/models";

export class CellController {
  
  static async getAll(req: Request, res: Response) {
    try {
      const cells = await Cell.findAll();
      return res.json(cells);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  static async getOne(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const cell = await Cell.findByPk(id);

      if (!cell) return res.status(404).json({ message: "Cell not found" });

      return res.json(cell);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const cell = await Cell.create(req.body);
      return res.status(201).json(cell);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Cell.update(req.body, { where: { id } });

      if (!updated) return res.status(404).json({ message: "Cell not found" });

      const cell = await Cell.findByPk(id);
      return res.json(cell);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Cell.destroy({ where: { id } });

      if (!deleted) return res.status(404).json({ message: "Cell not found" });

      return res.json({ message: "Cell deleted" });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }
}
