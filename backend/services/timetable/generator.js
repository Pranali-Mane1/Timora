
const { canPlace } = require("./constraints");
const { checkConflicts } = require("./conflictChecker");

function generateTimetable(loadDistribution, config) {
  const sessions = [];

  // Step 1: Convert faculty load into individual sessions
  loadDistribution.forEach((item) => {
    for (let i = 0; i < item.theoryHours; i++) {
      sessions.push({
  ...item,
  type: "Theory",
  duration: 1,
  roomType: item.theoryRoomType
});
    }

    for (let i = 0; i < item.practicalSessions; i++) {
      sessions.push({
  ...item,
  type: "Practical",
  duration: item.practicalDuration,
  roomType: item.practicalRoomType
});
    }
  });

  // Step 2: Schedule longer sessions first
  sessions.sort((a, b) => b.duration - a.duration);

  const timetable = [];

  // Step 3: Backtracking algorithm
  function solve(index) {
    if (index === sessions.length) {
      return true;
    }

    const session = sessions[index];

    for (const day of config.days) {
      for (
        let period = 0;
        period <= config.periods.length - session.duration;
        period++
      ) {
        const availableRooms = config.rooms.filter(
          (room) => room.type === session.roomType
        );

        for (const room of availableRooms) {
          if (
            canPlace(
              session,
              day,
              period,
              room,
              timetable,
              config
            )
          ) {
            timetable.push({
              facultyId: session.facultyId,
              subjectId: session.subjectId,
              divisionId: session.divisionId,
              type: session.type,
              day,
              startPeriod: period,
              startTime: config.periods[period].startTime,
              endTime:
                config.periods[period + session.duration - 1].endTime,
              duration: session.duration,
              roomId: room.id
            });

            if (solve(index + 1)) {
              return true;
            }

            // Backtrack if allocation fails
            timetable.pop();
          }
        }
      }
    }

    return false;
  }

  // Step 4: Generate timetable
  const success = solve(0);

  if (!success) {
    return {
      success: false,
      message: "No valid timetable could be generated.",
      timetable: []
    };
  }

  // Step 5: Validate final timetable
  const validation = checkConflicts(timetable);

  if (validation.hasConflicts) {
    return {
      success: false,
      message: "Timetable contains conflicts.",
      conflicts: validation.conflicts,
      timetable: []
    };
  }

  return {
    success: true,
    message: "Timetable generated successfully!",
    timetable
  };
}

module.exports = { generateTimetable };
