import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";

// Import routes (ESM style)
import authRoutes from "./auth.js";
import footprintRoutes from "./footprintRoutes.js";
import sensorRoutes from "./sensorRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors({
    origin: 'http://localhost:3000', 
    credentials: true
}));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/footprints", footprintRoutes);
app.use("/api/sensors", sensorRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/api/dashboard/summary", (req, res) => {
    // 1. Define the mock data structure that the React frontend expects.
    const mockDashboardData = {
        kpis: {
            activeSensors: 18,
            totalSensors: 25,
            avgAirQuality: 52.3, // AQI value
            criticalAlerts: 1,
            uploadCount: 1245 // Data uploads per hour
        },
       // Data for the AqiChart (8 data points over 24 hours)
        timeSeriesData: [
            { hour: '00:00', aqi: 50, temp: 15 },
            { hour: '03:00', aqi: 45, temp: 14 },
            { hour: '06:00', aqi: 60, temp: 17 },
            { hour: '09:00', aqi: 85, temp: 22 }, 
            { hour: '12:00', aqi: 75, temp: 25 },
            { hour: '15:00', aqi: 55, temp: 23 },
            { hour: '18:00', aqi: 40, temp: 20 }, 
            { hour: '21:00', aqi: 35, temp: 18 },
        ],
        // Placeholder for map data (will use later)
        sensorLocations: [
            { id: 1, lat: 34.0522, lng: -118.2437, status: 'ok' },
            { id: 2, lat: 34.0622, lng: -118.2537, status: 'critical' },
        ]
    };

    // 2. Respond with a 200 OK status and the JSON data
    console.log("Serving mock data for /api/dashboard/summary");
    res.json(mockDashboardData);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
