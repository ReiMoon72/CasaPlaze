import { postSellerApplicant } from "../model/ApplicantPost.model.js";

export async function postControllerApplicant(req, res) {
  try {
    const {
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
    } = req.body;

    if (
      !applicantNumber ||
      !emailApplicant ||
      !applicantAdress ||
      !applicantName
    ) {
      return res.status(400).json({ msg: "Error, No field text" });
    }

    const formApplicant = await postSellerApplicant({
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
    });

    res.status(201).json({ msg: "Success Insertions" });
  } catch (error) {
    console.log("Error Happened In Controller", error)
    res.status(500).json({ msg: "Problem in the backend" });
  }
}
