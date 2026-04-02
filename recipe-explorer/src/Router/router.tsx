import Home from "../pages/Home";
// import Favorites from "../pages/Favorites";
import RecipeDetails from "../pages/RecipeDetail";
import { Route, Routes } from "react-router-dom";
import Profile from "../components/profile";

 const router = [
    {path: '/', label: 'Home', element: <Home />},
    // {path: '/favorites', label: 'Favorites', element: <Favorites />},
    {path: '/recipe/:id', label: 'RecipeDetails', element: <RecipeDetails />},
    {path: '/user', label: 'Profile', element: <Profile />},
 ]

 export default function Router() {
    return (
        <Routes>
            {router.map((route) => (
                <Route key={route.path} path={route.path} element={route.element} />
            ))}
        </Routes>
    )
 }
