import Header from "@/components/Header";
import CryptoGrid from "@/components/CryptoGrid";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CryptoGrid />
    </div>
  );
}
