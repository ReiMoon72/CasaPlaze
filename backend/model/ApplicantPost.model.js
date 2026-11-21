import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function postSellerApplicant({
  applicantName,
  emailApplicant,
  storeName,
  businessTypeApplicant,
  applicantAdress,
  contactPerson,
  applicantNumber,
  applicantRegistration,
  applicantProductCategory,
  applicantProductType,
}) {
  const pooldb = await promisePool;

  const postSellerAccounts = await pooldb
    .request()
    .input("emailApplicant", sql.VarChar, emailApplicant)
    .query(
      `SELECT * FROM applicationseller WHERE applicant_email = @emailApplicant `,
    );

  if (postSellerAccounts.recordset.length >= 3) {
    return res.status(409).json({ msg: "Too much applicant Request" });
  }

  const applicantPostRequest = await pooldb
    .request("applicantName", sql.VarChar, applicantName)
    .request("emailApplicant", sql.VarChar, emailApplicant)
    .request("storeName", sql.VarChar, storeName)
    .request("businessTypeApplicant", sql.VarChar, businessTypeApplicant)
    .request("applicantAdress", sql.VarChar, applicantAdress)
    .request("contactPerson", sql.VarChar, contactPerson)
    .request("applicantNumber", sql.VarChar, applicantNumber)
    .request("applicantRegistration", sql.VarChar, applicantRegistration)
    .request("applicantProductCategory", sql.VarChar, applicantProductCategory)
    .request("applicantProductType", sql.VarChar, applicantProductType)
    .query(`INSERT INTO ()`);
}
