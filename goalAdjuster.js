export function adjustCaloriesForGoal(tdee, goal) {
  if (goal === "cut") return Math.round(tdee * 0.85);
  if (goal === "bulk") return Math.round(tdee * 1.15);
  return tdee;
}
