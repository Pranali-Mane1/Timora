const { validateWorkload } = require("./workloadValidator");

const validLoad = [
  {
    facultyId: "F101",
    theoryHours: 3,
    practicalSessions: 1,
    practicalDuration: 2
  },
  {
    facultyId: "F101",
    theoryHours: 2,
    practicalSessions: 0,
    practicalDuration: 2
  },
  {
    facultyId: "F102",
    theoryHours: 4,
    practicalSessions: 1,
    practicalDuration: 2
  }
];

const overloadedLoad = [
  {
    facultyId: "F101",
    theoryHours: 15,
    practicalSessions: 3,
    practicalDuration: 2
  },
  {
    facultyId: "F102",
    theoryHours: 4,
    practicalSessions: 1,
    practicalDuration: 2
  }
];

console.log("VALID WORKLOAD TEST:");
console.log(validateWorkload(validLoad));

console.log("\nOVERLOADED WORKLOAD TEST:");
console.log(validateWorkload(overloadedLoad));