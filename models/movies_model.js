"use strict";
import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
    class Movie extends Model {
        static associate(models) {
            // define association here (if needed later)
        }
    }

    Movie.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },

            title: {
                type: DataTypes.STRING,
                allowNull: false,
            },

            description: {
                type: DataTypes.TEXT,
                allowNull: true,
            },

            releaseDate: {
                type: DataTypes.DATE,
                allowNull: false,
            },

            duration: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },

            genre: {
                type: DataTypes.STRING,
                allowNull: false,
            },

            language: {
                type: DataTypes.STRING,
                allowNull: false,
            },

            certificate: {
                type: DataTypes.ENUM("U", "UA", "A"),
                allowNull: false,
            },

            posterUrl: {
                type: DataTypes.TEXT,
                allowNull: true,
            },

            trailerUrl: {
                type: DataTypes.TEXT,
                allowNull: true,
            },

            rating: {
                type: DataTypes.FLOAT,
                defaultValue: 0,
            },

            reviewCount: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },

            isActive: {
                type: DataTypes.BOOLEAN,
                defaultValue: true,
            },
        },
        {
            sequelize,
            modelName: "Movie",
            tableName: "Movies",
            timestamps: true,
        }
    );

    return Movie;
};