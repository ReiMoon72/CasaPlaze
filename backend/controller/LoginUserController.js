import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { userLoggingIn } from "../model/LoggingIn.js";

dotenv.config();

export async function userLogin(req, res) {
  const { emailUser, password } = req.body;

  try {
    const userAcc = await userLoggingIn(emailUser);

    //Checking if the user is database
    if (!userAcc) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    //Veryfying the password
    const passwordValidating = await bcrypt.compare(password, userAcc.Password);

    if (!passwordValidating) {
      return res.status(401).json({ msg: "Invalid Password" });
    }

    const SECRET = process.env.JWT_Secret;

    const tokenJWT = jwt.sign(
      {
        UserID: userAcc.UserID,
        Email: userAcc.Email,
        Username: userAcc.Username,
        roles: userAcc.roles,
      },
      SECRET,
      {
        expiresIn: "24h",
      },
    );

    res.json({
      message: "Login successful",
      tokenJWT: tokenJWT,
      userAcc: {
        id: userAcc.UserID,
        name: userAcc.Username,
        email: userAcc.Email,
        roles: userAcc.roles,
      },
    });
  } catch (error) {
    console.error("Login Error" + error);
    res.status(500).json({ message: "There was a error" + error });
  }
}
