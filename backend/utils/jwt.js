import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const Secret = process.env.JWT_Secret;

export const generateToken = (user) => {
  return jwt.sign(
    {
      user: user.UserID,
      email: user.email,
    },
    Secret,
    { expiresIn: "1d" },
  );
};
