
const { canPlace } = require("./constraints");
const { checkConflicts } = require("./conflictChecker");
const { validateLoadDistribution } = require("./loadValidator");
const { validateConfig } = require("./configValidator");
const { validateWorkload } = require("./workloadValidator");

function generateTimetable(loadDistribution, config) {

  // Step 1: Validate faculty load
  const loadValidation = validateLoadDistribution(loadDistribution);

  if (!loadValidation.isValid) {
    return {
      success: false,
      message: "Invalid faculty load distribution.",
      errors: loadValidation.errors,
      timetable: []
    };
  }

  // Step 2: Validate timetable configuration
  const configValidation = validateConfig(config);

  if (!configValidation.isValid) {
    return {
      success: false,
      message: "Invalid timetable configuration.",
      errors: configValidation.errors,
      timetable: []
    };
  }

  // Step 3: Validate weekly faculty workload
  const workloadValidation = validateWorkload(loadDistribution, 20);

  if (!workloadValidation.isValid) {
    return {
      success: false,
      message: "Faculty weekly workload limit exceeded.",
      errors: workloadValidation.errors,
      facultyHours: workloadValidation.facultyHours,
      timetable: []
    };
  }

  // Step 4: Create individual sessions
  const sessions = [];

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

  // Step 5: Schedule longer sessions first
  sessions.sort((a, b) => b.duration - a.duration);

  const timetable = [];

  // Step 6: Generate timetable using backtracking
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

            // Backtracking
            timetable.pop();
          }
        }
      }
    }

    return false;
  }

  // Step 7: Generate final timetable
  const success = solve(0);

  if (!success) {
    return {
      success: false,
      message: "No valid timetable could be generated.",
      timetable: []
    };
  }

  // Step 8: Final conflict validation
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
    facultyHours: workloadValidation.facultyHours,
    timetable
  };

}

module.exports = { generateTimetable };
