import bcrypt from "bcrypt";
import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function createUser(fullName, phoneNumber, email, password) {
  const pool = await promisePool;

  //First Findng the if the user is already in the database
  const checkingUser = await pool
    .request()
    .input("email", sql.VarChar, email)
    .query(`SELECT * FROM users WHERE Email = @email`);

  if (checkingUser.recordset.length > 0) {
    console.log("User is already created");
  }

  //Hashing the password for safety of the users information
  const passwordHashhing = await bcrypt.genSalt(12);
  const hashPassword = await bcrypt.hash(password, passwordHashhing);

  //Inserting the users
  const creatingUser = await pool
    .request()
    .input("fullName", sql.VarChar, fullName)
    .input("email", sql.VarChar, email)
    .input("phoneNumber", sql.VarChar, String(phoneNumber))
    .input("password", sql.VarChar, password)
    .query(
      `INSERT INTO users (Username, Email, Phonenumber, Password) VALUES (@fullName, @email, @phoneNumber, @password)`,
    );

  return creatingUser.recordset[0];
}
