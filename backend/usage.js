import mongoose from "mongoose";

const SensorSchema = new mongoose.Schema({
  type: String,
  value: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Sensor", SensorSchema);
