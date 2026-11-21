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

  const applicantPostRequest = await pooldb
    .request()
    .input("applicantName", sql.VarChar, applicantName)
    .input("emailApplicant", sql.VarChar, emailApplicant)
    .input("storeName", sql.VarChar, storeName)
    .input("businessTypeApplicant", sql.VarChar, businessTypeApplicant)
    .input("applicantAdress", sql.VarChar, applicantAdress)
    .input("contactPerson", sql.VarChar, contactPerson)
    .input("applicantNumber", sql.VarChar, applicantNumber)
    .input("applicantRegistration", sql.VarChar, applicantRegistration)
    .input("applicantProductCategory", sql.VarChar, applicantProductCategory)
    .input("applicantProductType", sql.VarChar, applicantProductType)
    .query(
      `INSERT INTO applicationseller (applicant_name, applicant_email, applicant_store, applicant_businesstype, applicant_person, applicant_person_contact, applicant_business_reg, applicant_category, applicant_person_contact)
      VALUES (@applicantName, @emailApplicant, @storeName, @businessTypeApplicant, @applicantAdress, @contactPerson, @applicantNumber, @applicantRegistration, @applicantProductCategory, @applicantProductType)
      `,
    );
  return applicantPostRequest.recordset[0];
}
