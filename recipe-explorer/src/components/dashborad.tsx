import Router from "../Router/router";
import { FavoritesProvider } from "../context/FavoritesContext";
import Navbar from "./navbar";
import { BrowserRouter } from "react-router-dom";

export default function Dashboard() {
    return (
        <BrowserRouter>
            <FavoritesProvider>
                <Navbar />
                <Router />
            </FavoritesProvider>
        </BrowserRouter>
    )
}
