import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Recipe } from "../types/recipe";

interface FavoritesContextValue {
  favorites: Recipe[];
  toggleFavorite: (recipe: Recipe) => void;
  isFavorite: (recipeId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

const STORAGE_KEY = "favorite-recipes";

function loadStoredFavorites() {
  if (typeof window === "undefined") {
    return [];
  }

  const storedFavorites = window.localStorage.getItem(STORAGE_KEY);

  if (!storedFavorites) {
    return [];
  }

  try {
    const parsedFavorites = JSON.parse(storedFavorites) as Recipe[];

    if (!Array.isArray(parsedFavorites)) {
      return [];
    }

    return parsedFavorites.filter(
      (recipe): recipe is Recipe =>
        Boolean(recipe) &&
        typeof recipe === "object" &&
        typeof recipe.idMeal === "string" &&
        recipe.idMeal.length > 0,
    );
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Recipe[]>(loadStoredFavorites);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (recipe: Recipe) => {
    if (!recipe?.idMeal) {
      return;
    }

    setFavorites((current) => {
      const existingIndex = current.findIndex((item) => item.idMeal === recipe.idMeal);

      if (existingIndex >= 0) {
        return current.filter((item) => item.idMeal !== recipe.idMeal);
      }

      const nextFavorites = [...current, recipe];

      return nextFavorites.filter(
        (item, index, array) =>
          array.findIndex((candidate) => candidate.idMeal === item.idMeal) === index,
      );
    });
  };

  const isFavorite = (recipeId: string) =>
    favorites.some((recipe) => recipe.idMeal === recipeId);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider.");
  }

  return context;
}
