import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function postProducts({
  seller_id,
  productPrice,
  productStock,
  productCategory,
  productsName,
  productDescription,
  image,
}) {
  console.log("SELLER ID RECEIVED:", seller_id);

  const pool = await promisePool;

  const postingProducts = await pool
    .request()
    .input("seller_id", sql.Int, seller_id)
    .input("productPrice", sql.Decimal(10, 2), productPrice)
    .input("productStock", sql.Int, productStock)
    .input("productCategory", sql.VarChar, productCategory)
    .input("productsName", sql.VarChar, productsName)
    .input("productDescription", sql.VarChar, productDescription)
    .input("image", sql.VarBinary(sql.MAX), image)
    .query(
      `INSERT INTO products (seller_id, product_name, product_category, product_description, product_price, product_stock, product_image) 
      VALUES
      (@seller_id, @productsName, @productCategory, @productDescription, @productPrice, @productStock, @image)
      `,
    );

  return postingProducts.recordset;
}
