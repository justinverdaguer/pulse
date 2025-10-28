import CryptoGrid from "../CryptoGrid";
import { ThemeProvider } from "../ThemeProvider";
import Header from "../Header";

export default function CryptoGridExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <CryptoGrid />
      </div>
    </ThemeProvider>
  );
}
