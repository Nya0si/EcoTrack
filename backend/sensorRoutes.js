import express from "express";
import Sensor from "../models/Sensor.js";

const router = express.Router();

// GET all sensor readings
router.get("/", async (req, res) => {
  try {
    const sensors = await Sensor.find().sort({ createdAt: -1 });
    res.json(sensors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new sensor reading (optional)
router.post("/", async (req, res) => {
  try {
    const sensor = new Sensor(req.body);
    await sensor.save();
    res.json({ message: "Sensor reading saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
