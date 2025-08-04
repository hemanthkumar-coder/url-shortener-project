const { nanoid } = require("nanoid");
const Url = require("../model/urlModel");

async function handleGenerateShortUrl(req, res) {
  try {
    const shortID = nanoid(6);
    const { url } = req.body;
    if (!url)
      return res.status(400).json({
        success: false,
        message: "Please Provide Url",
      });
    await Url.create({
      shortId: shortID,
      redirectUrl: url,
      visitHistory: [],
    });
    res.status(201).json({
      success: true,
      message: "Short Url Created",
      shortUrl: shortID,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
}

async function redirectToOriginalUrl(req, res) {
  try {
    const shortId = req.params.shortId;
    const entry = await Url.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: {
            timestamp: Date.now(),
          },
        },
      }
    );
    res.redirect(entry.redirectUrl);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
}

async function handleShowAnalytics(req, res) {
  try {
    const shortId = req.params.shortId;
    const entry = await Url.findOne({ shortId });
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: `No ShortId found with ${shortId}`,
      });
    }
    res.status(200).json({
      success: true,
      message: "Retrieved Analytics",
      totalClicks: entry.visitHistory.length,
      analytics: entry.visitHistory,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
}
module.exports = {
  handleGenerateShortUrl,
  redirectToOriginalUrl,
  handleShowAnalytics,
};
