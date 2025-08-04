const mongoose = require("mongoose");
const { dbUrl } = require("./envConfig");

async function connectToDB() {
  try {
    await mongoose.connect(dbUrl);
    console.log("Database connected Successfully...");
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error connecting to Database",
      error: err.message,
    });
  }
}

module.exports = connectToDB;
