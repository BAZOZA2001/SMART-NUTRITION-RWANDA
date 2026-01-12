"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("roles", [
      {
        id: 1,
        name: "ADMIN",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        name: "NUTRITION_OFFICER",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        name: "USER",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("roles", null, {});
  },
};
