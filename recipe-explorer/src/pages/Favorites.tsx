import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFeedback("");
    }, 2200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [feedback]);

  const handleFavoriteToggle = (recipe: (typeof favorites)[number]) => {
    const wasFavorite = isFavorite(recipe.idMeal);
    toggleFavorite(recipe);

    if (wasFavorite) {
      setFeedback(`${recipe.strMeal} removed from favorites.`);
    } else {
      setFeedback(`${recipe.strMeal} added to favorites.`);
    }
  };

  return (
    <main className="min-h-screen bg-[#fbf7f2] px-4 pb-16 pt-6 text-stone-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-[2rem] bg-gradient-to-br from-[#fffdf8] via-[#f8f4ed] to-[#efe5d7] px-6 py-10 shadow-[0_18px_40px_rgba(175,145,94,0.12)] sm:px-8 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Saved Recipes
          </p>
          <h1 className="mt-4 text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl">
            Your favorites,
            <span className="block font-semibold italic text-[#b58a2f]">
              all in one place.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600">
            Tap the heart on any recipe card and it will appear here instantly.
          </p>
          <p className="mt-3 text-sm font-medium text-stone-500">
            {favorites.length} saved recipe{favorites.length === 1 ? "" : "s"}
          </p>
        </section>

        <section className="mt-12">
          {feedback ? (
            <div className="mb-6 rounded-2xl bg-white px-5 py-4 text-sm font-medium text-stone-700 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
              {feedback}
            </div>
          ) : null}

          {favorites.length === 0 ? (
            <div className="rounded-[2rem] bg-white px-6 py-12 text-center text-stone-600 shadow-[0_18px_35px_rgba(15,23,42,0.08)]">
              <p>You have no favorite recipes yet.</p>
              <Link
                to="/"
                className="mt-4 inline-flex rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
              >
                Browse recipes
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {favorites.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  isFavorite={isFavorite(recipe.idMeal)}
                  toggleFavorite={handleFavoriteToggle}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
