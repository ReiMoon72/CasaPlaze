import sql from "mssql";
import dotenv, { config } from "dotenv";

dotenv.config();

const dbConfiguration = {
  server: process.env.DB_server,
  database: process.env.DB_DATABASE,
  user: process.env.DB_user,
  password: process.env.DB_password,
  port: Number(process.env.DB_port),
  options: {
    encrypt: true,
    trustServerCertificate: false,
  },
};

const pool = new sql.ConnectionPool(config);

export const promisePool = sql
  .connect(config)
  .then((pool) => {
    return pool;
  })
  .catch((error) => {
    console.error("Database Has a Problem, Fix it right Away" + error);
    throw error;
  });

export const connectedDB = async () => {
  try {
    sql.connect(config);
    console.log("SQL Server Connected!!");
  } catch (error) {
    console.error(error);
  }
};

export default dbConfig;
