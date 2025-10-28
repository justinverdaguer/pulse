import type { Express } from "express";
import { createServer, type Server } from "http";
import axios from "axios";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/crypto/prices", async (req, res) => {
    try {
      const response = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: {
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: 50,
            page: 1,
            sparkline: false,
            price_change_percentage: "24h",
          },
        }
      );

      const formattedData = response.data.map((coin: any) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol.toUpperCase(),
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h || 0,
        image: coin.image,
        marketCap: coin.market_cap,
        volume24h: coin.total_volume,
      }));

      res.json(formattedData);
    } catch (error) {
      console.error("Error fetching crypto prices:", error);
      res.status(500).json({ error: "Failed to fetch cryptocurrency prices" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
