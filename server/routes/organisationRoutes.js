const express = require("express");
const router = express.Router();
const Organisation = require("../models/Organisation");

// Create organisation
router.post("/", async (req, res) => {
  try {
    const organisation = await Organisation.create(req.body);
    res.status(201).json(organisation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all organisations
router.get("/", async (req, res) => {
  try {
    const organisations = await Organisation.find({ isActive: true });
    res.json(organisations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
