import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function fetchTextAccessories() {
  const pool = await promisePool;

  const fetchText = await pool
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'Accessories' ORDER BY product_id DESC`,
    );

  return fetchText.recordset;
}

export async function fetchImageProduct(product_id) {
  const pooldb = await promisePool;

  const fetchImage = await pooldb
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

    return fetchImage.recordset[0]?.product_image
}
