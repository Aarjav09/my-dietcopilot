import ImageUpload from "./components/ImageUpload.jsx";
import { useState } from "react";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";
import UserForm from "./components/UserForm.jsx";
import DietPlan from "./components/DietPlan.jsx";
import { generateDiet } from "./api.js";
import "./App.css";

function App() {
  const [bodyType, setBodyType] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [diet, setDiet] = useState(null);
  const [calories, setCalories] = useState(null);
  const [error, setError] = useState(null);

  async function handleUserSubmit(formData) {
    setLoading(true);
    setError(null);

    try {
      const response = await generateDiet({
        ...formData,
        bodyType
      });

      console.log("✅ Backend response:", response);

      setCalories(response.calories);
      setDiet(response.dietPlan);
    } catch (err) {
      console.error("❌ FRONTEND ERROR:", err);
      setError(err.message || "Backend error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1 className="app-title">mydietco-pilot</h1>
      <p className="subtitle">
        Personalized diet planning based on your body & Oval mess menu
      </p>

      {!bodyType && (
  <ImageUpload
    onDetected={(detectedType) => {
      setBodyType(detectedType);
    }}
  />
)}

      {bodyType && !showForm && (
        <Result bodyType={bodyType} onNext={() => setShowForm(true)} />
      )}

      {showForm && !diet && (
        <UserForm onSubmit={handleUserSubmit} />
      )}

      {loading && <p className="loading">Generating your diet plan…</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {diet && (
        <>
          <h2>Your Daily Calories: {calories} kcal</h2>
          <DietPlan diet={diet} />
        </>
      )}
    </div>
  );
}

export default App;
