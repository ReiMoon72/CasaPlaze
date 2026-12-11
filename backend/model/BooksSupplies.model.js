import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function booksSuppliesText() {
  const pooldb = await promisePool;

  const productTextBooks = await pooldb
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'School Supplies' ORDER BY product_id DESC`,
    );

  return productTextBooks.recordset;
}

export async function fetchImageBooksProducts(product_id) {
  const pool = await promisePool;

  const fetchProductImage = await pool
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

    return fetchProductImage.recordset[0]?.product_image
}
