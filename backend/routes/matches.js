
const express = require("express");
const router = express.Router();
const Match = require("../models/Match");

// Get all matches
router.get("/", async (req, res) => {
  try {
    const matches = await Match.find().sort({ createdAt: -1 });
    res.json({ success: true, matches });
  } catch (error) {
    console.error("MATCH FETCH ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch matches"
    });
  }
});

// Add a match
router.post("/", async (req, res) => {
  try {
    const match = await Match.create({
      title: req.body.title,
      game: "Free Fire",
      map: req.body.map,
      matchType: req.body.matchType,
      date: req.body.date,
      time: req.body.time,
      entryFee: req.body.entryFee,
      prizePool: req.body.prizePool,
      status: "upcoming"
    });

    res.status(201).json({ success: true, match });
  } catch (error) {
    console.error("MATCH CREATE ERROR:", error);
    res.status(400).json({
      success: false,
      message: "Invalid match details"
    });
  }
});

module.exports = router;
