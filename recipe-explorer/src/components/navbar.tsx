/** @format */

import { Link } from "react-router-dom";
import { UserCircle, Heart } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import SearchBar from "./SearchBar";

export default function Navbar() {
	const { favorites } = useFavorites();

	return (
		<nav className="p-2 bg-white flex justify-between items-center">
			<div className="flex gap-4 items-center">
				<Link to="/" className="bold text-2xl mr-4">Saffron & Sage</Link>
				<Link to="/" className="text-gray-500 hover:text-orange-400 hover:underline">Home</Link>
				<Link to="/favorites" className="text-gray-500 hover:text-orange-400 hover:underline">Favorites</Link>
			</div>

			<div className="flex gap-2 items-center">
				<SearchBar />
				<Link to="/favorites" className="relative rounded-full p-1 text-stone-700">
                	<Heart size={24} fill={favorites.length > 0 ? "#fda4af" : "none"} />
					{favorites.length > 0 ? (
						<span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-stone-900 px-1 text-[10px] font-bold text-white">
							{favorites.length}
						</span>
					) : null}
				</Link>
				<Link to="/user">
					<UserCircle />
				</Link>
			</div>
		</nav>
	);
}
