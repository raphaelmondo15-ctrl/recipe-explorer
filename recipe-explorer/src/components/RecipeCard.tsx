import { ArrowRight, Clock3, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import type { Recipe } from "../types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  toggleFavorite: (recipe: Recipe) => void;
}

export default function RecipeCard({
  recipe,
  isFavorite,
  toggleFavorite,
}: RecipeCardProps) {
  const accentClass = recipe.accent ?? "bg-amber-500";

  return (
    <article className="overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_35px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(15,23,42,0.12)]">
      <div className="relative">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="h-72 w-full object-cover"
        />
        <button
          type="button"
          onClick={() => toggleFavorite(recipe)}
          className="absolute right-4 top-4 rounded-full bg-white p-2 text-stone-600 shadow-md transition hover:scale-105"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            size={18}
            className={isFavorite ? "fill-rose-500 text-rose-500" : "text-stone-500"}
          />
        </button>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-5 pb-5 pt-12">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white ${accentClass}`}
          >
            {recipe.tag ?? recipe.strCategory}
          </span>
        </div>
      </div>

      <div className="space-y-4 px-5 py-5">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
          <span>{recipe.origin ?? recipe.strCategory}</span>
          <span>&bull;</span>
          <span className="inline-flex items-center gap-1">
            <Clock3 size={12} />
            {recipe.time ?? "20 mins"}
          </span>
        </div>

        <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-stone-900">
          {recipe.strMeal}
        </h3>

        <div className="flex items-center justify-between border-t border-stone-100 pt-4">
          <p className="text-sm font-medium text-stone-500">
            {recipe.author ?? "Kitchen Studio"}
          </p>
          <Link
            to={`/recipe/${recipe.idMeal}`}
            state={{ recipe }}
            className="rounded-full bg-stone-100 p-2 text-stone-700 transition hover:bg-[#b58a2f] hover:text-white"
            aria-label={`View details for ${recipe.strMeal}`}
          >
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
