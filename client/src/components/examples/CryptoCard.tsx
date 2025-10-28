import CryptoCard from "../CryptoCard";

export default function CryptoCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        <CryptoCard
          id="bitcoin"
          name="Bitcoin"
          symbol="BTC"
          price={67234.52}
          change24h={2.34}
          image="https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
          marketCap={1316789123456}
          volume24h={28934567890}
          isFavorite={false}
          onToggleFavorite={(id) => console.log("Toggle favorite:", id)}
        />
        <CryptoCard
          id="ethereum"
          name="Ethereum"
          symbol="ETH"
          price={3456.78}
          change24h={-1.23}
          image="https://assets.coingecko.com/coins/images/279/large/ethereum.png"
          marketCap={415678912345}
          volume24h={15234567890}
          isFavorite={true}
          onToggleFavorite={(id) => console.log("Toggle favorite:", id)}
        />
        <CryptoCard
          id="solana"
          name="Solana"
          symbol="SOL"
          price={142.89}
          change24h={5.12}
          image="https://assets.coingecko.com/coins/images/4128/large/solana.png"
          marketCap={63456789123}
          volume24h={2345678901}
          isFavorite={false}
          onToggleFavorite={(id) => console.log("Toggle favorite:", id)}
        />
      </div>
    </div>
  );
}
