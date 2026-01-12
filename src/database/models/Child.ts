import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";
import Village from "./Village";

interface ChildAttributes {
  id: number;
  fullName: string;
  birthDate: Date;
  sex: string;
  villageId: number;
}

interface ChildCreation extends Optional<ChildAttributes, "id"> {}

export class Child extends Model<ChildAttributes, ChildCreation> implements ChildAttributes {
  public id!: number;
  public fullName!: string;
  public birthDate!: Date;
  public sex!: string;
  public villageId!: number;
}

Child.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    birthDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    sex: {
      type: DataTypes.ENUM("M", "F"),
      allowNull: false,
    },
    villageId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "villages",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "children",
  }
);

export default Child;
