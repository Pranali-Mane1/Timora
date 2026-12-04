
function validateLoadDistribution(loadDistribution) {
  const errors = [];

  // Check whether input is an array
  if (!Array.isArray(loadDistribution)) {
    return {
      isValid: false,
      errors: ["Load distribution must be an array."]
    };
  }

  if (loadDistribution.length === 0) {
    return {
      isValid: false,
      errors: ["Load distribution is empty."]
    };
  }

  const seenRecords = new Set();

  loadDistribution.forEach((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`Record ${index + 1} is invalid.`);
      return;
    }

    if (!item.facultyId) {
      errors.push(`Record ${index + 1}: Faculty ID is missing.`);
    }

    if (!item.subjectId) {
      errors.push(`Record ${index + 1}: Subject ID is missing.`);
    }

    if (!item.divisionId) {
      errors.push(`Record ${index + 1}: Division ID is missing.`);
    }

    // Check duplicate faculty-subject-division record
    if (item.facultyId && item.subjectId && item.divisionId) {
      const key = `${item.facultyId}-${item.subjectId}-${item.divisionId}`;

      if (seenRecords.has(key)) {
        errors.push(`Duplicate load record found for ${key}.`);
      } else {
        seenRecords.add(key);
      }
    }

    if (!Number.isInteger(item.theoryHours) || item.theoryHours < 0) {
      errors.push(
        `${item.facultyId || "Unknown faculty"}: Theory hours must be a non-negative integer.`
      );
    }

    if (
      !Number.isInteger(item.practicalSessions) ||
      item.practicalSessions < 0
    ) {
      errors.push(
        `${item.facultyId || "Unknown faculty"}: Practical sessions must be a non-negative integer.`
      );
    }

    if (
      item.practicalSessions > 0 &&
      (!Number.isInteger(item.practicalDuration) ||
        item.practicalDuration <= 0)
    ) {
      errors.push(
        `${item.facultyId || "Unknown faculty"}: Practical duration must be greater than zero.`
      );
    }

    if (item.theoryHours > 0 && !item.theoryRoomType) {
      errors.push(
        `${item.facultyId || "Unknown faculty"}: Theory room type is missing.`
      );
    }

    if (item.practicalSessions > 0 && !item.practicalRoomType) {
      errors.push(
        `${item.facultyId || "Unknown faculty"}: Practical room type is missing.`
      );
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}

module.exports = { validateLoadDistribution };
