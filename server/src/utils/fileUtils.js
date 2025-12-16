const fs = require("fs");

const fileExists = (filePath) => fs.existsSync(filePath);

module.exports = { fileExists };
