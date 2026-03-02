export async function generateDiet(data) {
  const res = await fetch("http://localhost:5000/api/diet/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Failed to generate diet");
  }

  return res.json();
}
