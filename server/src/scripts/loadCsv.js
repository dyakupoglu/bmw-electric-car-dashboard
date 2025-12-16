const path = require("path");
const logger = require("../utils/logger");
const connectDatabase = require("../database/connection");
const { loadCsvToDB } = require("../services/electricCarServices");

const main = async () => {
  try {
    await connectDatabase();
    const csvPath = path.join(__dirname, "../../data/BMW_Aptitude_Test_Test_Data_ElectricCarData.csv");
    await loadCsvToDB(csvPath);
    logger.info("CSV data load completed successfully.");
  } catch (error) {
    logger.error(`Data load failed: ${error.message}`);
  } finally {
    process.exit(0);
  }
};

main();
