import sql from "mssql";
import { promisePool } from "../db/Database.js";

export async function postSellerApplicant({
  applicantName,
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
  .input("applicantAdress", sql.VarChar, applicantAdress)
  .query(`SELECT * FROM applicationseller WHERE `)
}
