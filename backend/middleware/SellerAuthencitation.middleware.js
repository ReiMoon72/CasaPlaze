import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function sellerAuthentication(req, res, next) {
  try {
    const authorHeader = req.headers.authorization;

    if (!authorHeader || !authorHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ msg: "Unatorize. Invalid or Token is Required" });
    }

    const webToken = authorHeader.split(" ")[1];

    const decodedToken = jwt.verify(webToken, process.env.JWT_Secret);

    req.seller = decodedToken;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid Token or Expired Token" });
  }
}
