import { changeStatus } from "../model/ChangeStatus.model.js";

const ALLOWED = ["Accepted", "Rejected"];

export async function changeControllerStatusApplicant(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!ALLOWED.includes(status)) {
      return res.status(404).json({ msg: "Status Not Found" });
    }

    const updatedStatus = await changeStatus(id, status);

    if (updatedStatus === 0) {
      return res.status(404).json({ msg: "Applicant not Found" });
    }

    res
      .status(201)
      .json({ msg: `Applicant Status Change SuccessFully ${status}` });
  } catch (error) {
    res.status(500).json({
      msg: "Problem in Changing the Status of Applicant Controller",
      error,
    });
  }
}
