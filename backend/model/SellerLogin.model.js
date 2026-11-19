import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function sellerLogin(sellerEmail) {
  const pooldb = await promisePool;

  const loginSeller = await pooldb
    .request()
    .input("seller_email", sql.VarChar, sellerEmail)
    .query(`SELECT * FROM sellers WHERE seller_email = @seller_email`);

  return loginSeller.recordset[0];
}
