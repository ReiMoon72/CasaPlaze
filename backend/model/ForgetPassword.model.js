import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function forgetPasswordAccount(Email, Password) {
  const pool = await promisePool;

  const resetPassword = await pool
    .request()
    .input("email", sql.VarChar, Email)
    .input("newPassword", sql.VarChar, Password)
    .query(`UPDATE users SET Password = @newPassword WHERE Email = @email`);

  return resetPassword.rowsAffected;
}
