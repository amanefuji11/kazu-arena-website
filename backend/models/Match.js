const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  game: {
    type: String,
    default: "Free Fire"
  },
  map: String,
  matchType: String,
  date: Date,
  time: String,
  entryFee: {
    type: Number,
    default: 0
  },
  prizePool: {
    type: Number,
    default: 0
  },
  roomId: String,
  roomPassword: String,
  status: {
    type: String,
    default: "upcoming"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Match", matchSchema);
