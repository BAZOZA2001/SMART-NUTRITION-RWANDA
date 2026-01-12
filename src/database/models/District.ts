import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";
import Province from "./Province";

interface DistrictAttributes {
  id: number;
  districtName: string;
  provinceId: number;
}

interface DistrictCreation extends Optional<DistrictAttributes, "id"> {}

export class District extends Model<DistrictAttributes, DistrictCreation> implements DistrictAttributes {
  public id!: number;
  public districtName!: string;
  public provinceId!: number;
}

District.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    districtName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    provinceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "provinces",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "districts",
  }
);

export default District;
