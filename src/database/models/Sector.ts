import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";
import District from "./District";

interface SectorAttributes {
  id: number;
  sectorName: string;
  districtId: number;
}

interface SectorCreation extends Optional<SectorAttributes, "id"> {}

export class Sector extends Model<SectorAttributes, SectorCreation> implements SectorAttributes {
  public id!: number;
  public sectorName!: string;
  public districtId!: number;
}

Sector.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    sectorName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    districtId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "districts",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "sectors",
  }
);

export default Sector;
