
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const cookiesParser=require('cookies')

// Middleware
app.use(cookiesParser());
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Routes
app.use("/auth", authRoutes);

// Default route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "INTERNSHIP Backend API is running!"
    });
});
app.use('/ai', require('./routes/aiRoutes'))


// MongoDB Connection and Server Start
async function startServer() {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

        if (!mongoUri) {
            throw new Error("MongoDB URI is missing in .env file");
        }

        await mongoose.connect(mongoUri);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Backend startup error:", error.message);
        process.exit(1);
    }
}

startServer();
