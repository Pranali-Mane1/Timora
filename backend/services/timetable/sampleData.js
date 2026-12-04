
const loadDistribution = [
  // TE-A Division
  {
    facultyId: "F101",
    facultyName: "Rahul Patil",
    subjectId: "CN",
    divisionId: "TE-A",
    theoryHours: 3,
    practicalSessions: 1,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  },
  {
    facultyId: "F102",
    facultyName: "Sneha Joshi",
    subjectId: "DBMS",
    divisionId: "TE-A",
    theoryHours: 2,
    practicalSessions: 1,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  },
  {
    facultyId: "F103",
    facultyName: "Amit Sharma",
    subjectId: "SE",
    divisionId: "TE-A",
    theoryHours: 3,
    practicalSessions: 0,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  },

  // TE-B Division
  {
    facultyId: "F101",
    facultyName: "Rahul Patil",
    subjectId: "CN",
    divisionId: "TE-B",
    theoryHours: 2,
    practicalSessions: 1,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  },
  {
    facultyId: "F104",
    facultyName: "Neha Kulkarni",
    subjectId: "DBMS",
    divisionId: "TE-B",
    theoryHours: 3,
    practicalSessions: 1,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  },
  {
    facultyId: "F105",
    facultyName: "Kunal Shah",
    subjectId: "SE",
    divisionId: "TE-B",
    theoryHours: 2,
    practicalSessions: 0,
    practicalDuration: 2,
    theoryRoomType: "classroom",
    practicalRoomType: "lab"
  }
];

const config = {
  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
  ],

  periods: [
    { id: 1, startTime: "09:00", endTime: "10:00" },
    { id: 2, startTime: "10:00", endTime: "11:00" },
    { id: 3, startTime: "11:15", endTime: "12:15" },
    { id: 4, startTime: "12:15", endTime: "13:15" },
    { id: 5, startTime: "14:00", endTime: "15:00" },
    { id: 6, startTime: "15:00", endTime: "16:00" }
  ],

  rooms: [
    { id: "R101", type: "classroom" },
    { id: "R102", type: "classroom" },
    { id: "LAB1", type: "lab" },
    { id: "LAB2", type: "lab" }
  ]
};

module.exports = {
  loadDistribution,
  config
};
