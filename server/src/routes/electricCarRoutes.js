const express = require("express");
const { searchElectricCars, filterElectricCars } = require("../services/electricCarServices");
const ElectricCar = require("../models/electricCarModels");
const router = express.Router();

/**
 * Fetch all data API
 * Example: GET /api/electric-cars
 */
router.get("/", async (req, res) => {
  try {
    const cars = await ElectricCar.find();
    res.json(cars);
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to fetch all data" });
  }
});

/**
 * Fetch car details by ID API
 * Example: GET /api/electric-cars/1
 */
router.get("/:id", async (req, res) => {
  try {
    const car = await ElectricCar.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }
    res.json(car);
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to fetch car details" });
  }
});

/**
 * Search API
 */
router.get("/search", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: "Search query is required" });
    const results = await searchElectricCars(q);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to search electric cars" });
  }
});

/**
 * Filter API
 */
router.post("/filter", async (req, res) => {
  try {
    const { column, criteria, value } = req.body;
    if (!column || !criteria) {
      return res.status(400).json({
        error: "Column and criteria are required",
      });
    }

    const results = await filterElectricCars(column, criteria, value);

    res.json(results);
  } catch (error) {
    console.error("Filter API Error:", error.message);
    res.status(500).json({
      error: error.message || "Failed to filter electric cars",
    });
  }
});

module.exports = router;
