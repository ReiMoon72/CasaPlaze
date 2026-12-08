import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function fetchTextProductsAppliances() {
  const pooldb = await promisePool;

  const fetchAppliancesText = await pooldb
    .request()
    .query(
      `SELECT product_id, seller_id, product_name, product_price, product_stock FROM products WHERE product_category = 'Appliances' ORDER BY product_id DESC`,
    );

  return fetchAppliancesText.recordset;
}

export async function imageFunctionProductsAppliances(product_id) {
  const pool = await promisePool;

  const imageAppliancesFetch = await pool
    .request()
    .input("product_id", sql.Int, product_id)
    .query(`SELECT product_image FROM products WHERE product_id = @product_id`);

  return imageAppliancesFetch.recordsets[0]?.product_image;
}
