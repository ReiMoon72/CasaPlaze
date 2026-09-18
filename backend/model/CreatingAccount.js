import bcrypt from "bcrypt";
import sql, { VarChar } from "mssql";
import { promisePool } from "../db/Database.js";

export async function createUser(fullName, phoneNumber, email, password) {
  
  const pool = await promisePool;

  //First Findng the if the user is already in the database
  const checkingUser = pool
    .request()
    .input("email", sql.VarChar, Email)
    .query(`SELECT * FROM user WHERE Email = @email`);

  if (checkingUser.recordset.length > 0) {
    console.log("User is already created");
    return res.status(409).json({ msg: "The User is alreay created" });
  }

  //Hashing the password for safety of the users information
  const passwordHashhing = await bcrypt.genSalt(12);
  const hashPassword = await bcrypt.bash(password, passwordHashhing);

  //Inserting the users
  const creatingUser = await pool
    .request("fullName", VarChar, Username)
    .request("email", VarChar, Email)
    .request("phoneNumber", VarChar, String(Phonenumber))
    .request("password", VarChar, Password)
    .query(
      `INSERT INTO users (Username, Email, Phonenumber, Password) VALUES (@fullName, @email, @phoneNumber, @password)`,
    );

  return creatingUser.recordset[0];
}
