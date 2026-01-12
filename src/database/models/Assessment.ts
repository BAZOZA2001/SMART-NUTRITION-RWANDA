import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/database";
import Child from "./Child";

interface AssessmentAttributes {
  id: number;
  childId: number;
  height: number;
  weight: number;
  muac: number;
  assessmentDate: Date;
}

interface AssessmentCreation extends Optional<AssessmentAttributes, "id"> {}

export class Assessment extends Model<AssessmentAttributes, AssessmentCreation> implements AssessmentAttributes {
  public id!: number;
  public childId!: number;
  public height!: number;
  public weight!: number;
  public muac!: number;
  public assessmentDate!: Date;
}

Assessment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    childId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "children",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    height: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    weight: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    muac: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    assessmentDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    }
  },
  {
    sequelize,
    tableName: "assessments",
  }
);

export default Assessment;
