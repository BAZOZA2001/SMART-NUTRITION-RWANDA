import { DataTypes, Model, Sequelize } from "sequelize";
import { Role } from "./Role";

export class User extends Model {
  public id!: string;
  public fullName!: string;
  public email!: string;
  public password!: string;
  public roleId!: number;

  static initModel(sequelize: Sequelize): typeof User {
    User.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        fullName: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        password: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        roleId: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
      },
      {
        sequelize,
        tableName: "users",
      }
    );

    return User;
  }

  static associate() {
    User.belongsTo(Role, { foreignKey: "roleId" });
  }
}
