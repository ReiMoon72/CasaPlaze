import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function sellerFetchAcc() {
  const pool = await promisePool;

  const selectSeller = await pool
    .request()
    .query(
      `SELECT seller_id, seller_name, seller_email, business, store_category, seller_number FROM sellers ORDER BY seller_id DESC`,
    );

  return selectSeller.recordset;
}
