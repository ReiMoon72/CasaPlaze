import bcrypt from "bcrypt";
import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function createSeller({
  sellerName,
  sellerPassword,
  businessName,
  sellerCategory,
  sellerEmail,
  sellerPhoneNumber,
}) {
  const pooldb = await promisePool;

  //Check if the seller is already have an account inside
  const accountChecking = await pooldb
    .request()
    .input("sellerEmail", sql.VarChar, sellerEmail)
    .query(`SELECT * FROM sellers WHERE seller_email = @sellerEmail`);

  if (accountChecking.recordset.length > 0) {
    console.log("Account Is Already Created");
    return;
  }

  //Hashing The Password
  const passwordSellerHashing = await bcrypt.genSalt(10);
  const hashPasswordseller = await bcrypt.hash(
    sellerPassword,
    passwordSellerHashing,
  );

  const sellerAccountInserting = await pooldb
    .request()
    .input("sellerName", sql.VarChar, sellerName)
    .input("sellerPassword", sql.VarChar, hashPasswordseller)
    .input("businessName", sql.VarChar, businessName)
    .input("sellerCategory", sql.VarChar, sellerCategory)
    .input("sellerEmail", sql.VarChar, sellerEmail)
    .input("sellerPhoneNumber", sql.VarChar, String(sellerPhoneNumber))
    .query(
      `INSERT INTO sellers (seller_name, business, seller_email, seller_number, seller_password, store_category)
      VALUES 
      (@sellerName, @businessName, @sellerEmail, @sellerPhoneNumber, @sellerPassword, @sellerCategory)
      `,
    );
    return sellerAccountInserting.recordset[0]
}
