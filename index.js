const express = require("express");
const { port } = require("./config/envConfig");
const connectToDB = require("./config/dbConfig");
const urlRouter = require("./routes/urlRoutes");
const app = express();
app.use(express.json())




app.use("/url",urlRouter)


app.listen(port, async () => {
  try {
    console.log(`Server Running at http://localhost:${port}/`);
    connectToDB();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error connecting to Server...",
      error: err.message,
    });
  }
});
