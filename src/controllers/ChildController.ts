import { Request, Response } from "express";
import { Child } from "../database/models";

export class ChildController {

  static async getAll(req: Request, res: Response) {
    try {
      const children = await Child.findAll();
      return res.json(children);
    } catch (error) {
      return res.status(500).json({ message: "Server error", error });
    }
  }

  static async getOne(req: Request, res: Response) {
    try {
      const child = await Child.findByPk(req.params.id);
      if (!child) return res.status(404).json({ message: "Child not found" });
      return res.json(child);
    } catch (error) {
      return res.status(500).json({ message: "Server error", error });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const child = await Child.create(req.body);
      return res.status(201).json(child);
    } catch (error) {
      return res.status(500).json({ message: "Server error", error });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      await Child.update(req.body, { where: { id: req.params.id } });
      const updated = await Child.findByPk(req.params.id);
      return res.json(updated);
    } catch (error) {
      return res.status(500).json({ message: "Server error", error });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await Child.destroy({ where: { id: req.params.id } });
      return res.json({ message: "Child deleted" });
    } catch (error) {
      return res.status(500).json({ message: "Server error", error });
    }
  }
}
