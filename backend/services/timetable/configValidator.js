
function validateConfig(config) {
  const errors = [];

  if (!config || typeof config !== "object") {
    return {
      isValid: false,
      errors: ["Timetable configuration is missing."]
    };
  }

  if (!Array.isArray(config.days) || config.days.length === 0) {
    errors.push("At least one working day is required.");
  }

  if (!Array.isArray(config.periods) || config.periods.length === 0) {
    errors.push("At least one period is required.");
  }

  if (!Array.isArray(config.rooms) || config.rooms.length === 0) {
    errors.push("At least one room is required.");
  }

  if (Array.isArray(config.days)) {
    if (new Set(config.days).size !== config.days.length) {
      errors.push("Duplicate working days found.");
    }
  }

  if (Array.isArray(config.periods)) {
    config.periods.forEach((period, index) => {
      if (
        !period ||
        !period.startTime ||
        !period.endTime ||
        period.startTime >= period.endTime
      ) {
        errors.push(`Period ${index + 1} has invalid timing.`);
      }
    });
  }

  if (Array.isArray(config.rooms)) {
    const roomIds = new Set();

    config.rooms.forEach((room, index) => {
      if (!room || !room.id || !room.type) {
        errors.push(`Room ${index + 1} has missing details.`);
        return;
      }

      if (roomIds.has(room.id)) {
        errors.push(`Duplicate room ID: ${room.id}`);
      }

      roomIds.add(room.id);

      if (!["classroom", "lab"].includes(room.type)) {
        errors.push(`Invalid room type for ${room.id}.`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

module.exports = { validateConfig };
