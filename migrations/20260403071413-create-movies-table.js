"use strict";
/** @type {import('sequelize-cli').Migration} */
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("Movies", {
    id: {
      allowNull: false,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      type: Sequelize.UUID,
    },

    title: {
      type: Sequelize.STRING,
      allowNull: false,
    },

    description: {
      type: Sequelize.TEXT,
      allowNull: true,
    },

    releaseDate: {
      type: Sequelize.DATE,
      allowNull: false,
    },

    duration: {
      type: Sequelize.INTEGER, // in minutes
      allowNull: false,
    },

    genre: {
      type: Sequelize.STRING,
      allowNull: false,
    },

    language: {
      type: Sequelize.STRING,
      allowNull: false,
    },

    certificate: {
      type: Sequelize.ENUM("U", "UA", "A"),
      allowNull: false,
    },

    posterUrl: {
      type: Sequelize.TEXT,
      allowNull: true,
    },

    trailerUrl: {
      type: Sequelize.TEXT,
      allowNull: true,
    },

    rating: {
      type: Sequelize.FLOAT,
      defaultValue: 0,
    },

    reviewCount: {
      type: Sequelize.INTEGER,
      defaultValue: 0,
    },

    isActive: {
      type: Sequelize.BOOLEAN,
      defaultValue: true,
    },

    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },

    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
  });
}
export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("Movies");
} 