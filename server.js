const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Path to recipes.json
const recipesFile = path.join(__dirname, "data", "recipes.json");

// Ensure data folder and recipes.json exist
if (!fs.existsSync("data")) {
  fs.mkdirSync("data");
}
if (!fs.existsSync(recipesFile)) {
  fs.writeFileSync(recipesFile, "[]", "utf-8");
}

// ---------- Task 1: Add a new recipe ----------
app.post("/api/recipes", (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  // Validate required fields
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "Title, ingredients, and instructions are required." });
  }

  // Read existing recipes
  let recipes = JSON.parse(fs.readFileSync(recipesFile, "utf-8"));

  // Create new recipe
  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || "N/A",
    difficulty: difficulty || "medium"
  };

  recipes.push(newRecipe);

  // Save to file
  fs.writeFileSync(recipesFile, JSON.stringify(recipes, null, 2));

  res.status(201).json(newRecipe);
});

// ---------- Task 2: Get all recipes ----------
app.get("/api/recipes", (req, res) => {
  try {
    const data = fs.readFileSync(recipesFile, "utf-8");
    const recipes = JSON.parse(data);
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: "Could not read recipes." });
  }
});

// ---------- Start server ----------
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});