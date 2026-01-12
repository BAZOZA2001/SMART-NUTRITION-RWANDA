"use strict";

const bcrypt = require("bcrypt");

module.exports = {
  async up(queryInterface) {
    const password = await bcrypt.hash("Admin@123", 10);

    await queryInterface.bulkInsert("users", [
      {
        id: "11111111-1111-1111-1111-111111111111",
        fullName: "System Administrator",
        email: "admin@smartnutrition.rw",
        password: password,
        roleId: 1, // ADMIN
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      "users",
      { email: "admin@smartnutrition.rw" },
      {}
    );
  },
};
