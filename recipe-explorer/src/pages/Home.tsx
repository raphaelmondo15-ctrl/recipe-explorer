import React, { useState } from "react";
import type { Recipe } from "../types/recipe";
import RecipeCard from "../components/RecipeCard";

// Sample data
const sampleRecipes: Recipe[] = [
  { idMeal: "1", strMeal: "Pasta Carbonara", strCategory: "Pasta", strMealThumb: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg" },
  { idMeal: "2", strMeal: "Chicken Curry", strCategory: "Curry", strMealThumb: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg" },
  { idMeal: "3", strMeal: "Chocolate Cake", strCategory: "Dessert", strMealThumb: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg" },
];

const Home: React.FC = () => {
  const [favorites, setFavorites] = useState<Recipe[]>([]);

  const toggleFavorite = (recipe: Recipe) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.some((fav) => fav.id === recipe.id)) {
        return prevFavorites.filter((fav) => fav.id !== recipe.id);
      } else {
        return [...prevFavorites, recipe];
      }
    });
  };

  return (
    <div>
      <h1>All Recipes</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {sampleRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            toggleFavorite={toggleFavorite}
            isFavorite={favorites.some((fav) => fav.id === recipe.id)}
          />
        ))}
      </div>

      <h2>My Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet!</p>
      ) : (
        <ul>
          {favorites.map((fav) => (
            <li key={fav.id}>{fav.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;