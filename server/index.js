
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const organisationRoutes = require("./routes/organisationRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const tokenRoutes = require("./routes/tokenRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// API routes
app.use("/api/organisations", organisationRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/tokens", tokenRoutes);

app.get("/", (req, res) => {
  res.send("QueueLess Backend is running!");
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`QueueLess server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
const cors = require("cors");
app.use(cors());
