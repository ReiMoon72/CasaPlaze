import { useModel } from "vue";
import { forgetPasswordAccount } from "../model/ForgetPassword.model.js";
import bcrypt from "bcrypt";

export async function passwordForget(req, res) {
  const { email, newPassword } = req.body;

  try {
    if (!email || !newPassword) {
      return res.status(400).json({ msg: "Email and Password are required" });
    }
    if (newPassword.length < 8) {
      return res
        .status(400)
        .json({ msg: "Password must be atleast 8 characters" });
    }
    const passwordHashing = await bcrypt.hash(newPassword, 12);
    const updatedPassword = await useModel.forgetPasswordAccount(
      email,
      passwordHashing,
    );

    if (updatedPassword === 0) {
      return res.status(404).json({ msg: "Account Not Found" });
    }
    return res
      .status(201)
      .json({ message: "Password has been reset successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Something went wrong" });
    console.log("Error in the controller", error);
  }
}
