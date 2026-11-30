const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://amanefuji0458_db_user:zPXRdIc8Tax3J6Bu@kazuarena.alz9nlr.mongodb.net/kazuarena?retryWrites=true&w=majority"
);

mongoose.connection.on("connected", () => {
  console.log("✅ MongoDB Connected");
});

mongoose.connection.on("error", (err) => {
  console.log("❌ MongoDB Error:", err.message);
});