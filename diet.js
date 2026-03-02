import express from "express";
import User from "../models/User.js";
import { calculateBMR, calculateTDEE } from "../utils/calorieCalc.js";
import { adjustCaloriesForGoal } from "../utils/goalAdjuster.js";
import { generateDiet } from "../utils/dietGenerator.js";
import { ovalMenu } from "../utils/ovalMenu.js";

const router = express.Router();

router.post("/generate", async (req, res) => {
  try {
    // 🔹 1. LOG REQUEST (VERY IMPORTANT FOR DEBUGGING)
    console.log("📩 Incoming request body:", req.body);

    const {
      age,
      height,
      weight,
      gender,
      activity,
      goal,
      bodyType
    } = req.body;

    // 🔹 2. BASIC VALIDATION
    if (
      !age ||
      !height ||
      !weight ||
      !gender ||
      !activity ||
      !goal ||
      !bodyType
    ) {
      return res.status(400).json({
        error: "Missing required fields"
      });
    }

    // 🔹 3. CALORIE CALCULATIONS
    const bmr = calculateBMR({
      age,
      height,
      weight,
      gender
    });

    const tdee = calculateTDEE(bmr, activity);
    const calories = adjustCaloriesForGoal(tdee, goal);

    // 🔹 4. DIET GENERATION
   const dietPlan = await generateDiet(
  ovalMenu,
  bodyType,
  calories,
  goal
);


    // 🔹 5. SAVE TO MONGODB
    await User.create({
      age,
      height,
      weight,
      gender,
      activity,
      goal,
      bodyType,
      calories,
      dietPlan
    });

    console.log("✅ Diet generated & saved successfully");

    // 🔹 6. SEND RESPONSE (THIS PREVENTS FRONTEND STUCK)
    return res.status(200).json({
      success: true,
      calories,
      dietPlan
    });

  } catch (error) {
    // 🔴 7. CATCH ANY ERROR (NO SILENT FAILURES)
    console.error("🔥 ERROR IN /generate:", error);

    return res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error"
    });
  }
});

export default router;
