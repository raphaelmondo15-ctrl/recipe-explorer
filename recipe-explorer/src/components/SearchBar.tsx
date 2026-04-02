import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");
    return (
        <div className="flex p-3 bg-amber-100 items-center max-w-70 rounded-3xl">
            <Search size={18} className="text-gray-500 mr-2 cursor-pointer" color="gray" />
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search recipes..."
                className="bg-transparent text-sm w-full outline-none border-none"
            />
        </div>
    );
}   