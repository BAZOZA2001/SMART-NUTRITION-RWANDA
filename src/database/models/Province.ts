import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";

interface ProvinceAttributes {
  id: number;
  provinceName: string;
}

interface ProvinceCreation extends Optional<ProvinceAttributes, "id"> {}

export class Province extends Model<ProvinceAttributes, ProvinceCreation> implements ProvinceAttributes {
  public id!: number;
  public provinceName!: string;
}

Province.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    provinceName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "provinces",
  }
);

export default Province;
