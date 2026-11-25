import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function changeStatus(id, status) {
  const pooldb = await promisePool;

  const changeStatus = await pooldb
    .request()
    .input("id", sql.Int, id)
    .input("status", sql.VarChar, status)
    .query(
      `UPDATE applicationseller SET status = @status WHERE applicant_id = @id`,
    );

  return changeStatus.rowsAffected[0];
}
