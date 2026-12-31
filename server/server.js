
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import Reading from "./reading.js";
import { GoogleGenAI } from "@google/genai";
import authRoutes from "./routes/auth.js";
import authMiddleware from "./middleware/authmiddleware.js";


const app = express();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/api/auth", authRoutes);
app.get("/api/auth/direct-test", (req, res) => {
  res.send("Direct test working!");
});

console.log("Auth Routes Loaded:", typeof authRoutes);

// Authentication Test
app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Authentication successful!",
    userId: req.userId
  });
});
// Protect Dashboard APIs
app.use('/api/readings', authMiddleware);
app.use('/api/history', authMiddleware);
app.use('/api/prediction', authMiddleware);
app.use('/api/recommendations', authMiddleware);
app.use('/api/waste-alerts', authMiddleware);
app.use('/api/energy-savings', authMiddleware);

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
// Gemini AI Auto-off Recommendations API
app.get("/api/recommendations", async (req, res) => {
  try {
    const readings = await Reading.find({
      day: 21,
      hour: { $gte: 17, $lte: 23 }
    }).sort({ classroom: 1, hour: 1 });

    const classroomData = {};

    readings.forEach((reading) => {
      const name = reading.classroom;

      if (!classroomData[name]) {
        classroomData[name] = {
          emptyHours: 0,
          totalPower: 0,
          readings: []
        };
      }

      if (reading.students === 0) {
        classroomData[name].emptyHours++;
        classroomData[name].totalPower += reading.power;
      }

      classroomData[name].readings.push({
        hour: reading.hour,
        power: reading.power,
        students: reading.students
      });
    });

    const savings = Object.entries(classroomData).map(
      ([classroom, data]) => ({
        classroom,
        emptyHours: data.emptyHours,
        estimatedSavings:
          Number((data.totalPower / 1000).toFixed(3)),
        readings: data.readings
      })
    );

    const prompt = `
You are an electricity saving assistant.

Analyze these simulated classroom readings:

${JSON.stringify(savings)}

Give classroom-wise suggestions in simple English.

For each classroom:
- Suggested auto-off time based on empty readings.
- Explain the reason.
- Show the estimated energy savings exactly as provided in the data.
- Show savings in kWh.

Important:
- Do not calculate or change the savings values.
- Do not invent readings.
- If there are no empty hours, mention that.
- These are simulated estimates.
- Do not claim electricity is automatically switched off.

Also give 5 general electricity saving recommendations.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt
    });

    res.json({
      message: "AI auto-off suggestions generated successfully!",
      data: response.text,
      savings
    });

  } catch (error) {
    console.error("AI recommendation error:", error.message);

    res.status(500).json({
      message: "AI recommendation error",
      error: error.message
    });
  }
});
// Total Estimated Energy Savings API
app.get("/api/energy-savings", async (req, res) => {
  try {
    const readings = await Reading.find({
      day: 21,
      hour: { $gte: 17, $lte: 23 },
      students: 0
    });

    const totalPower = readings.reduce(
      (total, reading) => total + reading.power,
      0
    );

    const savings = Number((totalPower / 1000).toFixed(3));

    res.json({
      message: "Energy savings calculated successfully!",
      totalSavings: savings,
      unit: "kWh"
    });

  } catch (error) {
    res.status(500).json({
      message: "Energy savings calculation error",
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
