/** @format */

import { Link } from "react-router-dom";
import { UserCircle, Heart, User } from "lucide-react";
import SearchBar from "./SearchBar";

export default function Navbar() {
	return (
		<nav className="p-2 bg-white flex justify-between items-center">
			<div className="flex gap-4 items-center">
				<Link to="/" className="bold text-2xl mr-4">Saffron & Sage</Link>
				<Link to="/" className="text-gray-500 hover:text-orange-400 hover:underline">Home</Link>
				<Link to="/favorites" className="text-gray-500 hover:text-orange-400 hover:underline">Favorites</Link>
			</div>

			<div className="flex gap-2 items-center">
				<SearchBar />
                <Heart size={24} fill="#ffc0cb" />
				<Link to="/user">
					<UserCircle />
				</Link>
			</div>
		</nav>
	);
}
