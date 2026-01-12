import { QueryInterface, DataTypes } from "sequelize";

export = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable("Assessments", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
      childId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "Children",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      assessmentDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      weightKg: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      heightCm: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      muac: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    });
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable("Assessments");
  },
};
