import { promisePool } from "../db/Database.js";
import sql from "mssql";

export async function searchProducts(productSearch) {
  const pooldb = await promisePool;

  const productSearching = await pooldb
    .request()
    .input("productSearch", sql.VarChar, `%${productSearch}%`)
    .query(
      `SELECT product_id, product_name, product_category, product_stock, product_price FROM products WHERE product_name LIKE @productSearch`,
    );

  return productSearching.recordset;
}
