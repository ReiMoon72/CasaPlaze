import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function fetchTextFoods() {
  const pool = await promisePool;

  const fetchTextsFoods = await pool
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'Foods & Fruits' ORDER BY product_id DESC`,
    );

  return fetchTextsFoods.recordset;
}

export async function fetchImageFoodsProduct(product_id) {
  const pooldb = await promisePool;

  const fectchImageProducts = await pooldb
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

    return fectchImageProducts.recordset[0]?.product_image
}
