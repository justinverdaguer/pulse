import { useState } from "react";
import SearchBar from "../SearchBar";

export default function SearchBarExample() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  return (
    <SearchBar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      selectedFilter={selectedFilter}
      onFilterChange={setSelectedFilter}
    />
  );
}
