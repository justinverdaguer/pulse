import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import SearchBar from "./SearchBar";
import CryptoCard from "./CryptoCard";

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  image: string;
  marketCap: number;
  volume24h: number;
}

export default function CryptoGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const { data: cryptos = [], isLoading, error } = useQuery<Crypto[]>({
    queryKey: ["/api/crypto/prices"],
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const filteredCryptos = useMemo(() => {
    let filtered = [...cryptos];

    if (searchQuery) {
      filtered = filtered.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedFilter === "favorites") {
      filtered = filtered.filter((crypto) => favorites.has(crypto.id));
    } else if (selectedFilter === "top gainers") {
      filtered = filtered.filter((crypto) => crypto.change24h > 0);
      filtered.sort((a, b) => b.change24h - a.change24h);
    } else if (selectedFilter === "top losers") {
      filtered = filtered.filter((crypto) => crypto.change24h < 0);
      filtered.sort((a, b) => a.change24h - b.change24h);
    }

    return filtered;
  }, [searchQuery, selectedFilter, favorites, cryptos]);

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
        />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center py-16">
            <p className="text-xl text-destructive lowercase">failed to load cryptocurrency data</p>
            <p className="text-sm text-muted-foreground mt-2 lowercase">
              please try again later
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-56 bg-card border-2 border-card-border animate-pulse"
                data-testid={`skeleton-card-${i}`}
              />
            ))}
          </div>
        ) : filteredCryptos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground lowercase">no cryptocurrencies found</p>
            <p className="text-sm text-muted-foreground mt-2 lowercase">
              try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCryptos.map((crypto) => (
              <CryptoCard
                key={crypto.id}
                {...crypto}
                isFavorite={favorites.has(crypto.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
