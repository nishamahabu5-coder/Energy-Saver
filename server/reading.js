import mongoose from "mongoose";

const readingSchema = new mongoose.Schema({
  classroom: {
    type: String,
    required: true
  },

  power: {
    type: Number,
    required: true
  },

  students: {
    type: Number,
    required: true
  },

  day: {
    type: Number,
    required: true
  },

  hour: {
    type: Number,
    required: true
  }
});

const Reading = mongoose.model("Reading", readingSchema);

export default Reading;