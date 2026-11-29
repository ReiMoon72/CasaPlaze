import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export async function userAuth(req, res, next) {
  try {
    const userHeader = req.headers.authorization;

    if (!userHeader || !authorHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ msg: "Unatorize. Invalid or Token is Required" });
    }

    const userJWT = userHeader.split(" ")[1];

    const userDecoded = jwt.verify(userJWT, process.env.JWT_Secret);

    req.user = userDecoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid Token or Expired Token"})
  }
}
