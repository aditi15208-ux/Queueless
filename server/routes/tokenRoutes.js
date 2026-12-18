const express = require("express");
const router = express.Router();
const Token = require("../models/Token");

// Generate a token
router.post("/", async (req, res) => {
  try {
    const { customerName, organisation, service } = req.body;

    if (!customerName || !organisation || !service) {
      return res.status(400).json({
        message: "Customer name, organisation and service are required.",
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tokenCount = await Token.countDocuments({
      service,
      organisation,
      createdAt: { $gte: today },
    });

    const token = await Token.create({
      tokenNumber: `Q-${String(tokenCount + 1).padStart(3, "0")}`,
      customerName,
      organisation,
      service,
    });

    res.status(201).json(token);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get tokens for a service
router.get("/:serviceId", async (req, res) => {
  try {
    const tokens = await Token.find({
      service: req.params.serviceId,
      status: { $in: ["Waiting", "Serving"] },
    }).sort({ createdAt: 1 });

    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Call next token
router.post("/next/:serviceId", async (req, res) => {
  try {
    const servingToken = await Token.findOne({
      service: req.params.serviceId,
      status: "Serving",
    });

    if (servingToken) {
      return res.status(400).json({
        message: "Complete or skip the current token first.",
      });
    }

    const token = await Token.findOneAndUpdate(
      {
        service: req.params.serviceId,
        status: "Waiting",
      },
      { status: "Serving" },
      { new: true, sort: { createdAt: 1 } }
    );

    if (!token) {
      return res.status(404).json({
        message: "No waiting tokens.",
      });
    }

    res.json(token);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Complete token
router.patch("/:tokenId/complete", async (req, res) => {
  try {
    const token = await Token.findByIdAndUpdate(
      req.params.tokenId,
      { status: "Completed" },
      { new: true }
    );

    if (!token) {
      return res.status(404).json({ message: "Token not found." });
    }

    res.json(token);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Skip token
router.patch("/:tokenId/skip", async (req, res) => {
  try {
    const token = await Token.findByIdAndUpdate(
      req.params.tokenId,
      { status: "Skipped" },
      { new: true }
    );

    if (!token) {
      return res.status(404).json({ message: "Token not found." });
    }

    res.json(token);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get queue position and estimated waiting time
router.get("/:tokenId/position", async (req, res) => {
  try {
    const token = await Token.findById(req.params.tokenId).populate("service");

    if (!token) {
      return res.status(404).json({ message: "Token not found." });
    }

    const servingToken = await Token.findOne({
      service: token.service._id,
      status: "Serving",
    });

    let peopleAhead = 0;

    if (token.status === "Waiting") {
      const earlierWaitingTokens = await Token.countDocuments({
        service: token.service._id,
        status: "Waiting",
        createdAt: { $lt: token.createdAt },
      });

      peopleAhead = earlierWaitingTokens + (servingToken ? 1 : 0);
    }

    const averageServiceTime = token.service.averageServiceTime || 5;
    const estimatedWaitMinutes = peopleAhead * averageServiceTime;

    res.json({
      tokenNumber: token.tokenNumber,
      status: token.status,
      currentToken: servingToken ? servingToken.tokenNumber : null,
      peopleAhead,
      estimatedWaitMinutes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
