import { fetchAllData } from "../model/FetchApplicants.model.js";

export async function fetchDataController(req, res) {
  try {
    const applicantsDatas = await fetchAllData();
    res.json(applicantsDatas);

  } catch (error) {
    console.log(
      "Error in the Fetching The Data of the applicants in backend",
      error,
    );
    res.status(500).json({ msg: "Cannot Fetch The Applicants Data" });
  }
}
