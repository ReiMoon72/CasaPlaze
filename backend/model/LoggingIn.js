import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function userLoggingIn(emailUser) {
  const pool = await promisePool;

  //Fetching the Data From the database
  const fetchUser = await pool
    .request()
    .input("Email", sql.VarChar, emailUser)
    .query(`SELECT * FROM users WHERE Email = @Email`);

  return fetchUser.recordset[0];
}
