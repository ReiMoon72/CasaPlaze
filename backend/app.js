import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import createUser from "./routes/createUser.js";
import { connectedDB } from "./db/Database.js";
dotenv.config();
const PORT = process.env.PORT || 5001;

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", createUser);

connectedDB();
app.listen((PORT) => {
  console.log("Server Has Been Start");
});
