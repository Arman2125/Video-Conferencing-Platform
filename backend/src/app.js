import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.set("port", process.env.PORT || 8000);

async function main() {
  await mongoose.connect("mongodb://localhost:27017/videocon");
  console.log("Database connected successfully");
}

main();

app.get("/hello", (req, res) => {
  res.send("This route working fine...");
});

server.listen(app.get("port"), (req, res) => {
  console.log("Server is listening on port:- 8000");
});
