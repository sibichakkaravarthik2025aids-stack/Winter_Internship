
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
    "https://winter-internship-cyan.vercel.app",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        message: "INTERNSHIP Backend API is running!"
    });
});

// Connect to MongoDB before protected API routes
app.use(async (req, res, next) => {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

        if (!mongoUri) {
            throw new Error("MONGO_URI is missing in environment variables");
        }

        if (mongoose.connection.readyState !== 1) {
            await mongoose.connect(mongoUri);
        }

        next();
    } catch (error) {
        console.error("MongoDB connection error:", error.message);

        res.status(503).json({
            msg: "Database connection failed",
            error: error.message
        });
    }
});

app.use("/auth", authRoutes);
app.use("/ai", aiRoutes);

// Local development only
if (process.env.NODE_ENV !== "production") {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
