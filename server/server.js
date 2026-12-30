
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import Reading from "./reading.js";
import { GoogleGenAI } from "@google/genai";

const app = express();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

// Home API
app.get("/", (req, res) => {
  res.send("EnergySaver Backend is Running!");
});

// Test API
app.get("/test", (req, res) => {
  res.send("Backend Test Working!");
});

// Save Classroom Reading API
app.post("/api/readings", async (req, res) => {
  try {
    const reading = new Reading(req.body);
    await reading.save();

    res.status(201).json({
      message: "Reading saved successfully!",
      data: reading
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving reading",
      error: error.message
    });
  }
});

// Get Latest Reading for Each Classroom
app.get("/api/readings", async (req, res) => {
  try {
    const readings = await Reading.aggregate([
      { $sort: { day: -1, hour: -1 } },
      {
        $group: {
          _id: "$classroom",
          reading: { $first: "$$ROOT" }
        }
      },
      { $replaceRoot: { newRoot: "$reading" } },
      { $sort: { classroom: 1 } }
    ]);

    res.json({
      message: "Readings fetched successfully!",
      data: readings
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching readings",
      error: error.message
    });
  }
});

// Get 21 Days Historical Energy Data
app.get("/api/history", async (req, res) => {
  try {
    const history = await Reading.aggregate([
      {
        $group: {
          _id: "$day",
          averagePower: { $avg: "$power" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      message: "Historical data fetched successfully!",
      data: history
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching history",
      error: error.message
    });
  }
});

// Prediction Test API
app.get("/check-prediction", (req, res) => {
  res.send("Prediction route file loaded!");
});

// Next Day Electricity Prediction API
app.get("/api/prediction", async (req, res) => {
  try {
    const prediction = await Reading.aggregate([
      {
        $group: {
          _id: "$hour",
          predictedPower: { $avg: "$power" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      message: "Next day prediction generated successfully!",
      data: prediction
    });
  } catch (error) {
    res.status(500).json({
      message: "Prediction error",
      error: error.message
    });
  }
});

// Gemini AI Test API
app.get("/test-ai", (req, res) => {
  res.send("Gemini route is loaded!");
});

// Gemini AI Recommendations API
app.get("/api/recommendations", async (req, res) => {
  try {
    const readings = await Reading.find()
      .sort({ day: -1, hour: -1 })
      .limit(100);

    const prompt = `
      Analyze this classroom electricity data:
      ${JSON.stringify(readings)}

      Give 5 simple recommendations to save electricity.
      Identify classrooms wasting electricity.
      Suggest suitable power-off times.
      Return the answer in simple English.
    `;

    const response = await ai.models.generateContent({
       model: "gemini-3.5-flash",
      contents: prompt
    });

    res.json({
      message: "AI recommendations generated successfully!",
      data: response.text
    });
  } catch (error) {
    res.status(500).json({
      message: "AI recommendation error",
      error: error.message
    });
  }
});

// Electricity Waste Alerts API
app.get("/api/waste-alerts", async (req, res) => {
  try {
    const readings = await Reading.find({
      students: 0,
      power: { $gt: 180 },
      day: 21
    }).sort({ hour: 1 });

    res.json({
      message: "Waste alerts fetched successfully!",
      data: readings
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching waste alerts",
      error: error.message
    });
  }
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
