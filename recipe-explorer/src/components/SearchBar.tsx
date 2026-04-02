import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { FormEvent } from "react";

export default function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearch(params.get("search") ?? "");
  }, [location.search]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();
    const trimmedSearch = search.trim();

    if (trimmedSearch) {
      params.set("search", trimmedSearch);
    }

    navigate({
      pathname: "/",
      search: params.toString(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center rounded-3xl bg-amber-100 p-3 max-w-70"
    >
      <button type="submit" className="mr-2 cursor-pointer text-gray-500" aria-label="Search meals">
        <Search size={18} color="gray" />
      </button>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search recipes..."
        className="w-full border-none bg-transparent text-sm outline-none"
      />
    </form>
  );
}
