const { validateConfig } = require("./configValidator");
const { config } = require("./sampleData");

const result = validateConfig(config);

console.log("Configuration Validation:", result.isValid);
console.log("Errors:", result.errors);