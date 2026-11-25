import { changeStatus } from "../model/ChangeStatus.model.js";

const ALLOWEDSTATUS = ["Accepted", "Rejected"];

export async function changeControllerStatusApplicant(req, res) {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isInteger(id)) {
      return res.status(404).json({ msg: "Applicant ID invalid" });
    }

    if (!ALLOWEDSTATUS.includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const updatedStatus = await changeStatus(id, status);

    if (updatedStatus === 0 ) {
      return res.status(404).json({ msg: "Applicant not Found" });
    }

    res.status(201).json(updatedStatus);
  } catch (error) {
    res.status(500).json({
      msg: "Problem in Changing the Status of Applicant Controller",
      error,
    });
  }
}
