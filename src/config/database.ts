import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_DEV_NAME as string,
  process.env.DB_DEV_USERNAME as string,
  process.env.DB_DEV_PASSWORD as string,
  {
    host: "localhost",
    port: Number(process.env.DB_DEV_PORT),
    dialect: "postgres",
    logging: false,
  }
);

export default sequelize;
