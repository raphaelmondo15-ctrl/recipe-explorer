import { ArrowLeft, Clock3, Globe2, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchMealById } from "../services/api";

function getIngredients(recipe: any) {
  return Array.from({ length: 20 }, (_, index) => {
    const ingredient = recipe[`strIngredient${index + 1}`]?.trim();
    const measure = recipe[`strMeasure${index + 1}`]?.trim();

    if (!ingredient) return null;

    return measure ? `${measure} ${ingredient}`.trim() : ingredient;
  }).filter(Boolean);
}


export default function RecipeDetails() {
  const { id } = useParams();
  const location = useLocation();

  const stateRecipe = location.state?.recipe || null;

  const [recipe, setRecipe] = useState(stateRecipe);
  const [loading, setLoading] = useState(!stateRecipe);
  const [error, setError] = useState("");



  useEffect(() => {
    if (!id) return;

    // If recipe already passed, don't fetch
    if (stateRecipe && stateRecipe.idMeal === id) {
      setRecipe(stateRecipe);
      setLoading(false);
      return;
    }

    async function loadRecipe() {
      try {
        setLoading(true);
        const meal = await fetchMealById(id!);

        if (!meal) {
          setError("Recipe not found");
          return;
        }

        setRecipe(meal);
      } catch (err) {
        setError("Failed to load recipe");
      } finally {
        setLoading(false);
      }
    }

    loadRecipe();
  }, [id, stateRecipe]);

  if (!id) {
    return <Navigate to="/" replace />;
  }

  const ingredients = recipe ? getIngredients(recipe) : [];

  return (
    <main className="min-h-screen bg-[#fbf7f2] p-4 animate-fadeIn">
      <div className="mx-auto max-w-5xl">

        {/* Back */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow hover:text-[#b58a2f]"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        {/* Loading */}
        {loading && <Loader />}

        {/* Error */}
        {!loading && error && (
          <p className="bg-white p-6 rounded-xl shadow">{error}</p>
        )}

        {/* Empty fallback */}
        {!loading && !recipe && !error && (
          <p className="bg-white p-6 rounded-xl shadow">
            No recipe found.
          </p>
        )}

        {/* CONTENT */}
        {!loading && recipe && (
          <section className="bg-white rounded-2xl shadow overflow-hidden">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-64 object-cover"
            />

            <div className="p-6 space-y-6">
              <h1 className="text-3xl font-bold">{recipe.strMeal}</h1>

              {/* Tags */}
              <div className="flex gap-3 flex-wrap text-sm">
                <span className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <Tag size={14} /> {recipe.strCategory}
                </span>
                <span className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <Globe2 size={14} /> {recipe.strArea}
                </span>
                <span className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <Clock3 size={14} /> Ready
                </span>
              </div>

              {/* Ingredients */}
              <div>
                <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
                <ul className="list-disc list-inside">
                  {ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div>
                <h2 className="text-xl font-semibold mb-2">Instructions</h2>
                <p className="whitespace-pre-line text-gray-600">
                  {recipe.strInstructions}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}