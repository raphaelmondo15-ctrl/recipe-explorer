# Recipe Explorer

Recipe Explorer is a modern recipe browsing app built with React, TypeScript, Vite, and Tailwind CSS. It lets users search meals from TheMealDB API, view recipe details, save favorites, and browse a polished food-inspired interface.

## Features

- Search recipes by name using TheMealDB API
- View detailed recipe pages with ingredients and instructions
- Save and remove favorite recipes
- Persist favorites with `localStorage`
- Browse dynamic meal categories
- Navigate between Home, Favorites, Profile, and Recipe Detail pages
- Responsive editorial-style UI

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Lucide React icons
- TheMealDB API

## Project Structure

```text
src/
  components/
    Loader.tsx
    RecipeCard.tsx
    SearchBar.tsx
    dashborad.tsx
    navbar.tsx
    profile.tsx
  context/
    FavoritesContext.tsx
  pages/
    Favorites.tsx
    Home.tsx
    RecipeDetail.tsx
  services/
    api.ts
  Router/
    router.tsx
  types/
    recipe.ts
```

## Getting Started

### 1. Clone the project

```bash
git clone <your-repo-url>
cd recipe-explorer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Then open the local URL shown in your terminal.

## Available Scripts

```bash
npm run dev
```

Runs the app in development mode.

```bash
npm run build
```

Builds the app for production.

```bash
npm run preview
```

Previews the production build locally.

```bash
npm run lint
```

Runs ESLint.

## Routes

- `/` : Home page with search, categories, trending recipes, and newsletter section
- `/favorites` : Saved favorite recipes
- `/recipe/:id` : Recipe detail page
- `/user` : Profile page placeholder

## API Endpoints Used

The app currently uses TheMealDB:

- `https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata`
  Search meals by name
- `https://www.themealdb.com/api/json/v1/1/categories.php`
  Fetch meal categories
- `https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772`
  Fetch recipe details by id

## Favorites

Favorites are managed through a shared React context:

- stored in `localStorage`
- available across pages
- updated from recipe cards
- displayed on the Favorites page

## UI Notes

The design focuses on:

- warm food-inspired colors
- soft rounded cards
- responsive spacing
- clear call-to-action sections
- a visual layout inspired by recipe editorial landing pages

## Future Improvements

- Fetch meals by selected category
- Add a working newsletter signup backend
- Improve the profile page
- Add loading and error handling to every route
- Add tests
- Add pagination or infinite scrolling

## Author

Built as a recipe exploration project using React and TheMealDB API.
