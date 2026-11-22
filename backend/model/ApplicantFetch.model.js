import { promisePool } from "../db/Database.js";

export async function fetchApplicantForms(params) {
  const pooldb = await promisePool;

  const fetchApplicant = await pooldb
    .request()
    .query(
      `SELECT applicant_id, applicant_name, applicant_businesstype, applicant_category, applicant_address, applicant_email, status FROM applicationseller ORDER BY applicant_id DESC`,
    );

  return fetchApplicant.recordset;
}
