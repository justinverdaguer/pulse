import { ArrowDown, ArrowUp, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface CryptoCardProps {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  image: string;
  marketCap: number;
  volume24h: number;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export default function CryptoCard({
  id,
  name,
  symbol,
  price,
  change24h,
  image,
  marketCap,
  volume24h,
  isFavorite = false,
  onToggleFavorite,
}: CryptoCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);
  const isPositive = change24h >= 0;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorite(!favorite);
    onToggleFavorite?.(id);
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: value < 1 ? 6 : 2,
    }).format(value);
  };

  const formatLargeNumber = (value: number) => {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(2)}B`;
    }
    if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(2)}M`;
    }
    return formatPrice(value);
  };

  return (
    <Card
      className="p-6 h-56 flex flex-col border-2 border-card-border hover-elevate active-elevate-2 cursor-pointer transition-all"
      data-testid={`card-crypto-${id}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img src={image} alt={name} className="w-10 h-10 rounded-full" />
          <div>
            <h3 className="font-semibold text-base">{name}</h3>
            <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
              {symbol}
            </p>
          </div>
        </div>

        <Button
          size="icon"
          variant="ghost"
          onClick={handleFavoriteClick}
          className="hover-elevate active-elevate-2 -mt-1 -mr-1"
          data-testid={`button-favorite-${id}`}
        >
          <Star
            className={`w-5 h-5 ${favorite ? "fill-primary text-primary" : ""}`}
          />
        </Button>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="text-4xl font-bold tabular-nums mb-2">
          {formatPrice(price)}
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1 text-lg font-semibold tabular-nums ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? (
              <ArrowUp className="w-5 h-5" />
            ) : (
              <ArrowDown className="w-5 h-5" />
            )}
            {Math.abs(change24h).toFixed(2)}%
          </div>
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            24H
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-border grid grid-cols-2 gap-4 text-xs">
        <div>
          <div className="text-muted-foreground uppercase tracking-wide mb-1">
            Market Cap
          </div>
          <div className="font-semibold tabular-nums">{formatLargeNumber(marketCap)}</div>
        </div>
        <div>
          <div className="text-muted-foreground uppercase tracking-wide mb-1">
            Volume 24H
          </div>
          <div className="font-semibold tabular-nums">{formatLargeNumber(volume24h)}</div>
        </div>
      </div>
    </Card>
  );
}
