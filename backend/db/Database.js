import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const dbConfiguration = {
    server: process.env.DB_server,
    database: process.env.DB_DATABASE,
    user: process.env.DB_user,
    password: process.env.DB_password,
    port: Number(process.env.DB_port),
    options: {
        encrypt: true,
        trustServerCertificate: false
    }
};

export default dbConfig