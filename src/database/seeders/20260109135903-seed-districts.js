"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const districts = [
      "Gasabo",
      "Kicukiro",
      "Nyarugenge",
      "Bugesera",
      "Gatsibo",
      "Kayonza",
      "Kirehe",
      "Ngoma",
      "Nyagatare",
      "Rwamagana",
      "Burera",
      "Gakenke",
      "Gicumbi",
      "Musanze",
      "Rulindo",
      "Gisagara",
      "Huye",
      "Kamonyi",
      "Muhanga",
      "Nyamagabe",
      "Nyanza",
      "Nyaruguru",
      "Ruhango",
      "Karongi",
      "Ngororero",
      "Nyabihu",
      "Rubavu",
      "Rusizi",
      "Rutsiro",
      "Nyamasheke",
    ];

    await queryInterface.bulkInsert(
      "Districts",
      districts.map((name) => ({
        districtName: name,
        createdAt: new Date(),
        updatedAt: new Date(),
      }))
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Districts", null, {});
  },
};
