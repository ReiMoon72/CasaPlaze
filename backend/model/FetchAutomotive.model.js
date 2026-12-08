import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function fetchTextProducts() {
  const pool = await promisePool;

  const fetchTextProductsAutomotive = await pool
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'Automotive' ORDER BY product_id DESC `,
    );

  return fetchTextProductsAutomotive.recordset;
}

export async function AutomotiveImageFetch(product_id) {
  const pooldb = await promisePool;

  const fetchImage = await pooldb
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

  return fetchImage.recordset[0]?.product_id;
}
