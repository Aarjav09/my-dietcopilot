export function generateDiet(menu, bodyType, calories, goal) {
  const plan = {};

  // 🔹 Base portions
  let portions = {
    chapati: 2,
    rice: 1,
    dal: 1,
    curd: 1,
    eggs: 2
  };

  // 🔹 Body type adjustment
  if (bodyType === "ectomorph") {
    portions.chapati += 1;
    portions.rice += 1;
  }

  if (bodyType === "endomorph") {
    portions.chapati = Math.max(1, portions.chapati - 1);
    portions.rice = Math.max(0, portions.rice - 1);
  }

  // 🔹 Goal adjustment
  if (goal === "cut") {
    portions.rice = Math.max(0, portions.rice - 1);
    portions.dal += 1;
  }

  if (goal === "bulk") {
    portions.chapati += 1;
    portions.dal += 1;
    portions.eggs += 2;
  }

  // 🔹 Generate plan
  for (const day of Object.keys(menu)) {
    plan[day] = {};

    for (const meal of Object.keys(menu[day])) {
      const items = menu[day][meal];
      const serving = [];

      if (items.some(i => i.toLowerCase().includes("chapati"))) {
        serving.push(`${portions.chapati} chapatis`);
      }

      if (items.some(i => i.toLowerCase().includes("rice"))) {
        serving.push(
          portions.rice > 0
            ? `${portions.rice} bowl rice`
            : "Avoid rice"
        );
      }

      if (items.some(i => i.toLowerCase().includes("dal"))) {
        serving.push(`${portions.dal} bowl dal`);
      }

      if (items.some(i => i.toLowerCase().includes("curd"))) {
        serving.push(`${portions.curd} bowl curd`);
      }

      if (items.some(i => i.toLowerCase().includes("egg"))) {
        serving.push(`${portions.eggs} eggs`);
      }

      plan[day][meal] = {
        items,
        serving: serving.join(", "),
        goalNote:
          goal === "cut"
            ? "High protein, controlled carbs"
            : goal === "bulk"
            ? "High protein & calorie surplus"
            : "Balanced nutrition"
      };
    }
  }

  return plan;
}
