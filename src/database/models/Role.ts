import { DataTypes, Model, Sequelize } from "sequelize";

export class Role extends Model {
  public id!: number;
  public name!: string;

  static initModel(sequelize: Sequelize): typeof Role {
    Role.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
      },
      {
        sequelize,
        tableName: "roles",
      }
    );

    return Role;
  }
}
