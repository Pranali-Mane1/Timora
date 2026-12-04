
function checkConflicts(timetable) {
  const conflicts = [];

  for (let i = 0; i < timetable.length; i++) {
    for (let j = i + 1; j < timetable.length; j++) {
      const a = timetable[i];
      const b = timetable[j];

      // Check same day
      if (a.day !== b.day) {
        continue;
      }

      // Check overlapping periods
      const aEnd = a.startPeriod + a.duration;
      const bEnd = b.startPeriod + b.duration;

      const overlap =
        a.startPeriod < bEnd &&
        b.startPeriod < aEnd;

      if (!overlap) {
        continue;
      }

      // Faculty conflict
      if (a.facultyId === b.facultyId) {
        conflicts.push(
          `Faculty clash: ${a.facultyId}`
        );
      }

      // Division conflict
      if (a.divisionId === b.divisionId) {
        conflicts.push(
          `Division clash: ${a.divisionId}`
        );
      }

      // Classroom conflict
      if (a.roomId === b.roomId) {
        conflicts.push(
          `Room clash: ${a.roomId}`
        );
      }
    }
  }

  return {
    hasConflicts: conflicts.length > 0,
    conflicts
  };
}

module.exports = { checkConflicts };
