const { loadDistribution, config } = require("./sampleData");
const { generateTimetable } = require("./generator");

const result = generateTimetable(loadDistribution, config);

console.log("Generation Result:", result.success);
console.log(result.message);

if (result.success) {
  console.table(result.timetable);
} else {
  console.log(result.conflicts || "No valid timetable found.");
}