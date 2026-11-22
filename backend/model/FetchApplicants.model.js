import { promisePool } from "../db/Database.js";

export async function fetchAllData() {
  const pool = await promisePool;

  const fetchingAllDataApplicant = await pool.request()
    .query(`SELECT applicant_id, applicant_name, applicant_email, applicant_store, applicant_businesstype,
       applicant_address, applicant_person, applicant_person_contact,
       applicant_business_reg, applicant_category, applicant_why, status FROM applicationseller ORDER BY applicant_id DESC`);
  return fetchingAllDataApplicant.recordset;
}
