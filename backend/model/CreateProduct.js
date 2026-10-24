import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function postProducts(
  productPrice,
  productStock,
  productCategory,
  productsName,
  productsDescription,
) {
  const pool = await promisePool;

  const postingProducts = pool
    .request()
    .input("productPrice", sql.VarChar, productPrice)
    .input("productStock", sql.VarChar, productStock)
    .input("productCategory", sql.VarChar, productCategory)
    .input("productsName", sql.VarChar, productsName)
    .input("productsDescription", sql.VarChar, productsDescription)
    .query(`INSERT INTO products ()`)
}
