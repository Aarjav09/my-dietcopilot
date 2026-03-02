export function calculateBMR({ age, height, weight, gender }) {
  return gender === "female"
    ? 10 * weight + 6.25 * height - 5 * age - 161
    : 10 * weight + 6.25 * height - 5 * age + 5;
}

export function calculateTDEE(bmr, activity) {
  return Math.round(bmr * activity);
}
