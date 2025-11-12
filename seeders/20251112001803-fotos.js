'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    for (let i = 0; i < 10; i++) {
      await queryInterface.bulkInsert('fotos', [{
        titulo: 'foto' + i,
        descripcion: 'lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        calificacion: Number((Math.random() * 10).toFixed(2)),
        ruta: `public/images/fotos-${i}.jpg`,
        createdAt: new Date(),
        updatedAt: new Date()
      }], {});
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('fotos', null, {});
  }
};
