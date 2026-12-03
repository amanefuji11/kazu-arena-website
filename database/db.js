const mongoose = require("mongoose");

const connectDB = mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.error("MongoDB Error:", error.message);
    throw error;
  });

module.exports = connectDB;
