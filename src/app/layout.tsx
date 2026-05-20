import type { Metadata } from "next";
import "@/styles/globals.css";
import { Web3Provider } from "@/components/web3/Web3Provider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Valter - Crowdfunding Web3 com Governança DAO",
  description: "Plataforma de crowdfunding descentralizada com escrow seguro, NFTs de recompensa e governança comunitária via token $AGT.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col">
        <Web3Provider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Web3Provider>
      </body>
    </html>
  );
}
