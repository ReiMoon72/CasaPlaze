import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function fetchToysText() {
  const pooldb = await promisePool;

  const fetchTextProductToyss = await pooldb
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'Toys & Games' ORDER BY product_id DESC`,
    );

  return fetchTextProductToyss.recordset;
}

export async function fetchToysImage(product_id) {
  const pool = await promisePool;

  const fetchImageProductToyss = await pool
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

  return fetchImageProductToyss.recordset;
}
