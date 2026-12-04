
function checkConflicts(timetable) {
  const conflicts = [];

  for (let i = 0; i < timetable.length; i++) {
    for (let j = i + 1; j < timetable.length; j++) {
      const a = timetable[i];
      const b = timetable[j];

      if (a.day !== b.day) {
        continue;
      }

      const aEnd = a.startPeriod + a.duration;
      const bEnd = b.startPeriod + b.duration;

      const overlap =
        a.startPeriod < bEnd &&
        b.startPeriod < aEnd;

      if (!overlap) {
        continue;
      }

      const period = `${a.startPeriod + 1} - ${Math.min(aEnd, bEnd)}`;

      if (a.facultyId === b.facultyId) {
        conflicts.push(
          `Faculty clash: ${a.facultyId} on ${a.day}, periods ${period}`
        );
      }

      if (a.divisionId === b.divisionId) {
        conflicts.push(
          `Division clash: ${a.divisionId} on ${a.day}, periods ${period}`
        );
      }

      if (a.roomId === b.roomId) {
        conflicts.push(
          `Room clash: ${a.roomId} on ${a.day}, periods ${period}`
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
