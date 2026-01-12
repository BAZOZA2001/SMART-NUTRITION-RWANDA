import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";
import Sector from "./Sector";

interface CellAttributes {
  id: number;
  cellName: string;
  sectorId: number;
}

interface CellCreation extends Optional<CellAttributes, "id"> {}

export class Cell extends Model<CellAttributes, CellCreation> implements CellAttributes {
  public id!: number;
  public cellName!: string;
  public sectorId!: number;
}

Cell.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    cellName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sectorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "sectors",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "cells",
  }
);

export default Cell;
