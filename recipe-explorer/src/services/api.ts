import type { Recipe } from "../types/recipe";

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

interface MealDbResponse {
  meals: Recipe[] | null;
}

interface MealCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

interface MealCategoryResponse {
  categories: MealCategory[] | null;
}

export async function searchMealsByName(searchTerm: string) {
  const query = searchTerm.trim() || "Arrabiata";
  const response = await fetch(
    `${API_BASE_URL}/search.php?s=${encodeURIComponent(query)}`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch meals right now.");
  }

  const data: MealDbResponse = await response.json();
  return data.meals ?? [];
}

export async function fetchMealCategories() {
  const response = await fetch(`${API_BASE_URL}/categories.php`);

  if (!response.ok) {
    throw new Error("Unable to fetch meal categories right now.");
  }

  const data: MealCategoryResponse = await response.json();
  return data.categories ?? [];
}

export async function fetchRandomMeal() {
  const response = await fetch(`${API_BASE_URL}/random.php`);

  if (!response.ok) {
    throw new Error("Unable to fetch random meal right now.");
  }

  const data: MealDbResponse = await response.json();
  return data.meals?.[0] ?? null;
}

export async function fetchMealById(mealId: string) {
  const response = await fetch(
    `${API_BASE_URL}/lookup.php?i=${encodeURIComponent(mealId)}`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch recipe details right now.");
  }

  const data: MealDbResponse = await response.json();
  return data.meals?.[0] ?? null;
}
