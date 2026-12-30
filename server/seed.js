
import mongoose from "mongoose";
import "dotenv/config";
import Reading from "./reading.js";
import readings from "../src/generateData.js";

async function saveData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected!");

    await Reading.deleteMany({});
    await Reading.insertMany(readings);

    console.log("Historical data saved successfully!");
    console.log("Total readings:", readings.length);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

saveData();
