
function validateWorkload(loadDistribution, maxWeeklyHours = 20) {
  const errors = [];
  const facultyHours = {};

  loadDistribution.forEach((item) => {
    if (!item.facultyId) return;

    const totalHours =
      (item.theoryHours || 0) +
      ((item.practicalSessions || 0) *
        (item.practicalDuration || 0));

    facultyHours[item.facultyId] =
      (facultyHours[item.facultyId] || 0) + totalHours;
  });

  for (const facultyId in facultyHours) {
    if (facultyHours[facultyId] > maxWeeklyHours) {
      errors.push(
        `${facultyId}: Weekly workload exceeds ${maxWeeklyHours} hours.`
      );
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    facultyHours
  };
}

module.exports = { validateWorkload };
