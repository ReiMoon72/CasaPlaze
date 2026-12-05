import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function clotchesProducts() {
  const poolDb = await promisePool;

  const fetchClothes = await poolDb
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock, product_image FROM products WHERE product_category = 'Clothes' ORDER BY product_id DESC`,
    );
  return fetchClothes.recordset;
}
