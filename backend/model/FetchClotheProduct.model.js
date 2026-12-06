import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function clotchesProducts() {
  const poolDb = await promisePool;

  const fetchClothes = await poolDb
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'Clothes' ORDER BY product_id DESC`,
    );
  return fetchClothes.recordset;
}

export async function imageClotchesModelFetch(product_id) {
  const pool = await promisePool;

  const fetchImageModel = await pool
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

  return fetchImageModel.recordsets[0]?.product_image;
}
