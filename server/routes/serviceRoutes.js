const express = require("express");
const router = express.Router();
const Service = require("../models/Service");

// Create service
router.post("/", async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get services by organisation
router.get("/:organisationId", async (req, res) => {
  try {
    const services = await Service.find({
      organisation: req.params.organisationId,
      isActive: true,
    });

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
