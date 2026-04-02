import { Search, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from "../components/Loader";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";
import { fetchMealCategories, searchMealsByName } from "../services/api";
import type { Recipe } from "../types/recipe";

const fallbackCategories = [
  "All",
  "Seafood",
  "Dessert",
  "Vegetarian",
  "Beef",
  "Chicken",
  "Pasta",
];

const defaultRecipes: Recipe[] = [
  {
    idMeal: "1",
    strMeal: "Miso Glazed Salmon & Spring Greens",
    strCategory: "Seafood",
    strMealThumb:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    author: "Chef Elena Rossi",
    tag: "Healthy",
    accent: "bg-emerald-500",
    time: "8 mins",
    origin: "Seafood",
  },
  {
    idMeal: "2",
    strMeal: "Hand-Tossed Margherita with Basil Oil",
    strCategory: "Pasta",
    strMealThumb:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    author: "Luigi's Kitchen",
    tag: "Trending",
    accent: "bg-amber-500",
    time: "45 mins",
    origin: "Italian",
  },
  {
    idMeal: "3",
    strMeal: "Molten Dark Chocolate & Sea Salt Dome",
    strCategory: "Dessert",
    strMealThumb:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
    author: "Pastry Master",
    tag: "Chef's Pick",
    accent: "bg-rose-500",
    time: "55 mins",
    origin: "Dessert",
  },
];

const cardAccents = ["bg-emerald-500", "bg-amber-500", "bg-rose-500"];

function toCardRecipe(recipe: Recipe, index: number): Recipe {
  return {
    ...recipe,
    idMeal: recipe.idMeal,
    strMeal: recipe.strMeal,
    strCategory: recipe.strCategory || "Chef's Choice",
    strMealThumb: recipe.strMealThumb,
    tag: recipe.strCategory || "Trending",
    accent: cardAccents[index % cardAccents.length],
    author: recipe.strArea ? `${recipe.strArea} Kitchen` : "TheMealDB",
    time: recipe.strTags ? `${recipe.strTags.split(",").length * 10} mins` : "30 mins",
    origin: recipe.strArea || recipe.strCategory || "Global",
  };
}

export default function Home() {
  const location = useLocation();
  const [categories, setCategories] = useState(fallbackCategories);
  const [activeCategory, setActiveCategory] = useState("All");
  const [recipes, setRecipes] = useState<Recipe[]>(defaultRecipes);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { toggleFavorite, isFavorite } = useFavorites();

  const params = new URLSearchParams(location.search);
  const searchTerm = params.get("search")?.trim() ?? "";

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        const categoryData = await fetchMealCategories();

        if (!ignore && categoryData.length > 0) {
          setCategories([
            "All",
            ...categoryData.map((category) => category.strCategory),
          ]);
        }
      } catch {
        if (!ignore) {
          setCategories(fallbackCategories);
        }
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!searchTerm) {
      setRecipes(defaultRecipes);
      setLoading(false);
      setError("");
      return;
    }

    let ignore = false;

    async function loadMeals() {
      try {
        setLoading(true);
        setError("");
        const meals = await searchMealsByName(searchTerm);

        if (!ignore) {
          setRecipes(meals.length > 0 ? meals.map(toCardRecipe) : []);
        }
      } catch (fetchError) {
        if (!ignore) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "Something went wrong while loading meals.",
          );
          setRecipes([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadMeals();

    return () => {
      ignore = true;
    };
  }, [searchTerm]);

  const categoryFilteredRecipes =
    activeCategory === "All"
      ? recipes
      : recipes.filter(
          (recipe) =>
            recipe.strCategory === activeCategory || recipe.origin === activeCategory,
        );

  const recipesToRender =
    categoryFilteredRecipes.length > 0 ? categoryFilteredRecipes : recipes;

  return (
    <main className="min-h-screen bg-[#fbf7f2] px-4 pb-16 pt-6 text-stone-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-[2rem] bg-gradient-to-br from-[#fffdf8] via-[#f8f4ed] to-[#efe5d7] px-6 py-10 shadow-[0_18px_40px_rgba(175,145,94,0.12)] sm:px-8 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Curated Flavors
          </p>

          <div className="mt-4 max-w-3xl">
            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              What are we
              <span className="block font-semibold italic text-[#b58a2f]">
                crafting
              </span>
              today?
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600">
              Search TheMealDB from the navbar and this page will fetch matching meals
              with the endpoint you sent: search by meal name.
            </p>
          </div>

          <div className="mt-8 flex max-w-2xl flex-col gap-3 rounded-full bg-white p-2 shadow-[0_12px_30px_rgba(0,0,0,0.08)] sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-full px-4 py-3 text-stone-500">
              <Search size={18} />
              <span className="text-sm sm:text-base">
                Current search: {searchTerm || "Browse all featured recipes"}
              </span>
            </div>
            <div className="rounded-full bg-[#b58a2f] px-7 py-3 text-sm font-semibold text-white">
              Live API Search
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-[-0.03em]">Categories</h2>
            <button className="text-sm font-semibold text-[#b58a2f]">View All</button>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const isActive = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-lime-300 text-stone-900 shadow-[0_10px_24px_rgba(132,204,22,0.28)]"
                      : "bg-white text-stone-500 hover:bg-stone-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.04em]">Trending Recipes</h2>
              <p className="mt-2 text-sm text-stone-500">
                Showing results for meal name search from TheMealDB.
              </p>
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-600 shadow-sm md:flex">
              <Sparkles size={16} className="text-[#b58a2f]" />
              API Powered Results
            </div>
          </div>

          {loading ? <Loader /> : null}

          {!loading && error ? (
            <div className="rounded-[2rem] bg-white px-6 py-8 text-stone-600 shadow-[0_18px_35px_rgba(15,23,42,0.08)]">
              {error}
            </div>
          ) : null}

          {!loading && !error && recipesToRender.length === 0 ? (
            <div className="rounded-[2rem] bg-white px-6 py-8 text-stone-600 shadow-[0_18px_35px_rgba(15,23,42,0.08)]">
              No meals found for "{searchTerm}".
            </div>
          ) : null}

          {!loading && !error && recipesToRender.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {recipesToRender.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  isFavorite={isFavorite(recipe.idMeal)}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : null}
        </section>

        <section className="mt-16 overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_left,_rgba(212,235,221,0.7),_transparent_28%),radial-gradient(circle_at_right,_rgba(243,227,193,0.75),_transparent_32%),linear-gradient(135deg,#f3efe7_0%,#f8f3ec_100%)] px-6 py-8 shadow-[0_22px_45px_rgba(143,115,71,0.14)] sm:px-8 lg:px-14 lg:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black leading-none tracking-[-0.05em] text-stone-900 sm:text-5xl">
                Join our culinary inner
                <span className="block">circle.</span>
              </h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-stone-500">
                Get exclusive recipes, seasonal guides, and chef interviews
                delivered weekly.
              </p>

              <form className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="email@address.com"
                  className="h-14 flex-1 rounded-full border border-white/70 bg-white px-6 text-sm text-stone-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none placeholder:text-stone-400"
                />
                <button
                  type="submit"
                  className="h-14 rounded-full bg-stone-900 px-8 text-sm font-semibold text-white transition hover:bg-stone-700"
                >
                  Sign Me Up
                </button>
              </form>
            </div>

            <div className="justify-self-center lg:justify-self-end">
              <div className="rotate-[3deg] rounded-[2rem] bg-white p-4 shadow-[0_24px_35px_rgba(0,0,0,0.12)]">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
                  alt="Chef preparing food in a bright kitchen"
                  className="h-[260px] w-full max-w-[320px] rounded-[1.5rem] object-cover sm:h-[300px] sm:max-w-[360px]"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
