
const { validateLoadDistribution } = require("./loadValidator");

const invalidData = [
  {
    facultyId: "F101",
    facultyName: "Rahul Patil",
    subjectId: "CN",
    divisionId: "TE-A",
    theoryHours: -3,
    practicalSessions: 1,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  }
];

const result = validateLoadDistribution(invalidData);

console.log("Validation Result:", result.isValid);
console.log("Errors:", result.errors);
