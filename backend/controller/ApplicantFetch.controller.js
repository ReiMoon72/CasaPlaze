import { fetchApplicantForms } from "../model/ApplicantFetch.model.js";

export async function fetchApplicantController(req, res) {
  try {
    const freshApplicant = await fetchApplicantForms();
    res.json(freshApplicant);
    
  } catch (error) {
    console.log("Fetching Seller Account Has A Problem", error);
    res.status(500).json({ msg: "There Was A Error" });
  }
}
