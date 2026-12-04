
function canPlace(session, day, startPeriod, room, timetable, config) {
  const duration = session.duration;

  // Check if session fits within available periods
  if (startPeriod + duration > config.periods.length) {
    return false;
  }

  // Check whether the selected room has the required type
  if (room.type !== session.roomType) {
    return false;
  }

  // Check conflicts with already scheduled sessions
  for (let i = 0; i < duration; i++) {
    const currentPeriod = startPeriod + i;
    const conflict = timetable.some((entry) => {
      if (entry.day !== day) return false;

      const sameTime =
        currentPeriod >= entry.startPeriod &&
        currentPeriod < entry.startPeriod + entry.duration;

      if (!sameTime) return false;

      return (
        entry.facultyId === session.facultyId ||
        entry.divisionId === session.divisionId ||
        entry.roomId === room.id
      );
    });

    if (conflict) {
      return false;
    }
  }

  return true;
}

module.exports = { canPlace };
