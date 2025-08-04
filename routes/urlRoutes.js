const express = require("express");
const {
  handleGenerateShortUrl,
  redirectToOriginalUrl,
  handleShowAnalytics,
} = require("../controllers/urlControllers");

const urlRouter = express.Router();

urlRouter.post("/shorten", handleGenerateShortUrl);
urlRouter.get("/:shortId", redirectToOriginalUrl);
urlRouter.get("/analytics/:shortId", handleShowAnalytics);

module.exports = urlRouter;
