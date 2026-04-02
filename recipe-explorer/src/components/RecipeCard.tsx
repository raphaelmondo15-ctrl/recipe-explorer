import React from "react";
import type { Recipe } from "../types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  toggleFavorite: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, isFavorite, toggleFavorite }) => {
  return (
    <div className="recipe-card" style={{ border: "1px solid #ccc", padding: "8px", margin: "8px" }}>
      <h3>{recipe.name}</h3>
      {recipe.description && <p>{recipe.description}</p>}
      <button onClick={() => toggleFavorite(recipe)}>
        {isFavorite ? "Remove Favorite ❤️" : "Add Favorite 🤍"}
      </button>
    </div>
  );
};

export default RecipeCard;