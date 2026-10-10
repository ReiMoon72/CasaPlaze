import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectedDB } from "./db/Database.js";
import createUser from "./routes/createUser.js";
import userloginroute from "./routes/LoginRoutes.js";
import { rateLimiter } from "./middleware/ratelimiter.js";

dotenv.config();
const PORT = process.env.PORT || 5001;

const app = express();
app.use(cors());
app.use(express.json());
//rate limiter
app.use(rateLimiter);

app.use("/api", createUser);
app.use("/api/auth", userloginroute);

connectedDB();

app.listen(PORT, () => {
  console.log("Server Has Been Start");
});
