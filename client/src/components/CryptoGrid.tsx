import { useState, useMemo } from "react";
import SearchBar from "./SearchBar";
import CryptoCard from "./CryptoCard";

const mockCryptos = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    price: 67234.52,
    change24h: 2.34,
    image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
    marketCap: 1316789123456,
    volume24h: 28934567890,
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    price: 3456.78,
    change24h: -1.23,
    image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
    marketCap: 415678912345,
    volume24h: 15234567890,
  },
  {
    id: "binancecoin",
    name: "BNB",
    symbol: "BNB",
    price: 589.45,
    change24h: 3.67,
    image: "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png",
    marketCap: 88456789123,
    volume24h: 1234567890,
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    price: 142.89,
    change24h: 5.12,
    image: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
    marketCap: 63456789123,
    volume24h: 2345678901,
  },
  {
    id: "cardano",
    name: "Cardano",
    symbol: "ADA",
    price: 0.5234,
    change24h: -2.45,
    image: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
    marketCap: 18456789123,
    volume24h: 456789012,
  },
  {
    id: "ripple",
    name: "XRP",
    symbol: "XRP",
    price: 0.6789,
    change24h: 1.89,
    image: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
    marketCap: 36456789123,
    volume24h: 1567890123,
  },
  {
    id: "polkadot",
    name: "Polkadot",
    symbol: "DOT",
    price: 7.234,
    change24h: -3.21,
    image: "https://assets.coingecko.com/coins/images/12171/large/polkadot.png",
    marketCap: 9456789123,
    volume24h: 234567890,
  },
  {
    id: "dogecoin",
    name: "Dogecoin",
    symbol: "DOGE",
    price: 0.1234,
    change24h: 8.45,
    image: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
    marketCap: 17456789123,
    volume24h: 1234567890,
  },
];

export default function CryptoGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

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
    let filtered = [...mockCryptos];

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
  }, [searchQuery, selectedFilter, favorites]);

  return (
    <div className="min-h-screen bg-background">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {filteredCryptos.length === 0 ? (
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
