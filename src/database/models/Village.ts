import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";
import Cell from "./Cell";

interface VillageAttributes {
  id: number;
  villageName: string;
  cellId: number;
}

interface VillageCreation extends Optional<VillageAttributes, "id"> {}

export class Village extends Model<VillageAttributes, VillageCreation> implements VillageAttributes {
  public id!: number;
  public villageName!: string;
  public cellId!: number;
}

Village.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    villageName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cellId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "cells",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "villages",
  }
);

export default Village;
