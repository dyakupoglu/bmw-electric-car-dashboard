const fs = require("fs");
const csv = require("fast-csv");
const logger = require("../utils/logger");
const ElectricCar = require("../models/electricCarModels");

/**
 * Load CSV data into MongoDB.
 * @param {string} filePath - Path to the CSV file.
 */
const loadCsvToDB = async (filePath) => {
  try {
    const cars = [];
    return new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv.parse({ headers: true }))
        .on("data", (row) => {
          // Convert numeric fields and handle invalid values
          row.AccelSec = isNaN(parseFloat(row.AccelSec)) ? null : parseFloat(row.AccelSec);
          row.TopSpeed_KmH = isNaN(parseInt(row.TopSpeed_KmH)) ? null : parseInt(row.TopSpeed_KmH);
          row.Range_Km = isNaN(parseInt(row.Range_Km)) ? null : parseInt(row.Range_Km);
          row.Efficiency_WhKm = isNaN(parseInt(row.Efficiency_WhKm))
            ? null
            : parseInt(row.Efficiency_WhKm);
          row.FastCharge_KmH = isNaN(parseInt(row.FastCharge_KmH))
            ? null
            : parseInt(row.FastCharge_KmH);
          row.Seats = isNaN(parseInt(row.Seats)) ? null : parseInt(row.Seats);
          row.PriceEuro = isNaN(parseFloat(row.PriceEuro)) ? null : parseFloat(row.PriceEuro);
          row.Date = new Date(row.Date);

          cars.push(row);
        })
        .on("end", async () => {
          try {
            await ElectricCar.insertMany(cars);
            logger.info("CSV data successfully loaded into MongoDB.");
            resolve();
          } catch (err) {
            logger.error(`Error inserting data into MongoDB: ${err.message}`);
            reject(err);
          }
        })
        .on("error", (err) => {
          logger.error(`Error reading the CSV file: ${err.message}`);
          reject(err);
        });
    });
  } catch (err) {
    logger.error(`Error loading CSV data into MongoDB: ${err.message}`);
    throw err;
  }
};

/**
 * Search electric cars across multiple fields.
 * @param {string} query - The search query.
 */
const searchElectricCars = async (query) => {
  try {
    const regex = new RegExp(query, "i");
    const searchQuery = {
      $or: [
        { Brand: regex },
        { Model: regex },
        { PowerTrain: regex },
        { PlugType: regex },
        { BodyStyle: regex },
        { Segment: regex },
      ],
    };
    return ElectricCar.find(searchQuery);
  } catch (err) {
    logger.error(`Error searching electric cars: ${err.message}`);
    throw err;
  }
};

/**
 * Filter electric cars by specific criteria.
 * @param {string} column - Column to filter by.
 * @param {string} criteria - Filtering criteria.
 * @param {string} value - Value to filter against.
 */
const filterElectricCars = async (column, criteria, value) => {
  try {
    if (value === "" || value === null) {
      return ElectricCar.find();
    }

    const filterQuery = {};

    if (
      [
        "contains",
        "equals",
        "not equals",
        "is empty",
        "starts with",
        "ends with",
        "greater than",
        "less than",
        "greater than or equal",
        "less than or equal",
      ].includes(criteria.toLowerCase()) &&
      (value === undefined || value === null || value === "")
    ) {
      throw new Error(`'value' is required for criteria '${criteria}'`);
    }

    const isNumericColumn = [
      "AccelSec",
      "TopSpeed_KmH",
      "Range_Km",
      "Efficiency_WhKm",
      "FastCharge_KmH",
      "Seats",
      "PriceEuro",
    ].includes(column);

    if (isNumericColumn) {
      if (isNaN(value)) {
        throw new Error(`Invalid number value for column '${column}': ${value}`);
      }
      value = Number(value);
    }

    const textCriteriaHandlers = {
      contains: { $regex: value.toString(), $options: "i" },
      "starts with": { $regex: `^${value}`, $options: "i" },
      "ends with": { $regex: `${value}$`, $options: "i" },
      "is empty": { $in: [null, ""] },
    };

    const numericCriteriaHandlers = {
      equals: value,
      "not equals": { $ne: value },
      "greater than": { $gt: value },
      "less than": { $lt: value },
      "greater than or equal": { $gte: value },
      "less than or equal": { $lte: value },
      "is empty": { $in: [null, ""] },
    };

    if (textCriteriaHandlers[criteria.toLowerCase()]) {
      filterQuery[column] = textCriteriaHandlers[criteria.toLowerCase()];
    } else if (numericCriteriaHandlers[criteria.toLowerCase()]) {
      if (!isNumericColumn) {
        throw new Error(`Invalid numeric filter criteria for text-based column: ${column}`);
      }
      filterQuery[column] = numericCriteriaHandlers[criteria.toLowerCase()];
    } else {
      throw new Error(`Invalid filter criteria: ${criteria}`);
    }

    return ElectricCar.find(filterQuery);
  } catch (err) {
    logger.error(`Error filtering electric cars: ${err.message}`);
    throw err;
  }
};

module.exports = { loadCsvToDB, searchElectricCars, filterElectricCars };
