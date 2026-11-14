import { sellerLogin } from "../model/SellerLogin.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export async function sellerCreationController(req, res) {
  const { sellerPassword, sellerEmail } = req.body;

  try {
    const sellerAuthentication = await sellerLogin(sellerEmail);

    if (!sellerAuthentication) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    //Veryfing the password
    const compareSellerPassword = await bcrypt.compare(
      sellerPassword,
      sellerAuthentication.seller_password,
    );

    if (!compareSellerPassword) {
      return res.status(401).json({ msg: "Wrong Password" });
    }

    const JWTSECRET = process.env.JWT_Secret;

    const sellerLoggingIn = jwt.sign(
      {
        seller_id: sellerAuthentication.seller_id,
        seller_email: sellerAuthentication.seller_email,
        business: sellerAuthentication.business,
        seller_role: sellerAuthentication.seller_role,
      },
      JWTSECRET,
      {
        expiresIn: "24h",
      },
    );
    res.status(201).json({
      message: "Log In Success",
      sellerLoggingIn: sellerLoggingIn,
      sellerAuthentication: {
        id: sellerAuthentication.seller_id,
        name: sellerAuthentication.business,
        email: sellerAuthentication.seller_email,
        roles: sellerAuthentication.seller_role,
      },
    });
  } catch (error) {
    console.log("Error Occured", error);
    res.status(500).json({ msg: "Error Has Occured" });
  }
}
