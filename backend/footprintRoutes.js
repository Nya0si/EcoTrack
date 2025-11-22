import express from "express";
const router = express.Router();

// test
router.get("/", (req, res) => {
  res.send("Footprint routes working");
});

export default router;
