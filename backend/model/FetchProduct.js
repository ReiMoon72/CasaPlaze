import sql from "mssql";
import { promisePool } from "../db/Database.js";

//For Fetching the product name, category, description, price, and stocks
export async function fetchProduct(seller_id) {
  const pool = await promisePool;

  const productFetch = await pool
    .request()
    .input("seller_id", sql.Int, seller_id)
    .query(
      `SELECT product_id, product_name, product_category, product_description, product_price, product_stock FROM products WHERE seller_id = @seller_id ORDER BY product_id DESC`,
    );

  return productFetch.recordset;
}

//For fetching the images
export async function imageFetchProduct(product_id) {
  const pool = await promisePool;

  const imageFetch = await pool
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

    return imageFetch.recordset[0]?.product_image;
}
