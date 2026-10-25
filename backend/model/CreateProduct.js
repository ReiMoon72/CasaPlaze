import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function postProducts(
  productPrice,
  productStock,
  productCategory,
  productsName,
  productDescription,
  image,
) {
  const pool = await promisePool;

  const postingProducts = pool
    .request()
    .input("productPrice", sql.Decimal(10, 2), productPrice)
    .input("productStock", sql.VarChar, productStock)
    .input("productCategory", sql.VarChar, productCategory)
    .input("productsName", sql.VarChar, productsName)
    .input("productDescription", sql.VarChar, productDescription)
    .input("image", sql.VarBinary(sql.MAX), image)
    .query(
      `INSERT INTO products (@product_name, @product_category, @product_description, @product_price, @product_stock, @product_image)`,
    );

  return postingProducts.recordset[0];
}
