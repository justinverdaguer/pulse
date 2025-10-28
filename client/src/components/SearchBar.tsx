import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = ["all", "favorites", "top gainers", "top losers"];

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedFilter,
  onFilterChange,
}: SearchBarProps) {
  return (
    <div className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="search cryptocurrencies..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-12 h-12 text-base border-2 border-border focus-visible:border-primary rounded-none lowercase"
            data-testid="input-search"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Badge
              key={filter}
              variant={selectedFilter === filter ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm hover-elevate active-elevate-2"
              onClick={() => onFilterChange(filter)}
              data-testid={`badge-filter-${filter.toLowerCase().replace(" ", "-")}`}
            >
              {filter}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
