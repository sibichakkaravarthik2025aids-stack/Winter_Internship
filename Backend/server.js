import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

async function startServer() {
  const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

  if (!mongoUri) {
    throw new Error("Set MONGO_URI or MONGO_URL in Backend/.env before starting the server.");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected successfully.");

  app.listen(port, () => {
    console.log(`Backend server listening on port ${port}.`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start backend:", error.message);
  process.exit(1);
});
import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully!");

    } catch (error) {
        console.log("MongoDB Connection Failed:", error);
    }
}

connectDB();