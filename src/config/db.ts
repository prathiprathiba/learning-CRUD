import { Dialect, Sequelize } from "sequelize";

//import { envVars } from "./index";

const sequelize = new Sequelize(
    "moviesdb",
    "root",
    "root",
    {
        host: "127.0.0.1",
        port: 3360,
        dialect: "mysql" as Dialect,
        timezone: "+05:30",
        logging: false,
        pool: {
            max: 5,
            min: 2,
            acquire: 30000,
            idle: 10000,
        },
    }
);

export default sequelize;