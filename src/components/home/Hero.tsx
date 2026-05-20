import Link from "next/link";
import { Rocket, Search, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-950/50 via-transparent to-surface-950" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-8">
          <Rocket className="w-4 h-4" />
          Protocolo de Crowdfunding Web3
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
          <span className="gradient-text">Financie Seu Projeto</span>
          <br />
          <span className="text-surface-50">com Transparência</span>
          <br />
          <span className="gradient-text">On-Chain</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-surface-400 max-w-2xl mx-auto leading-relaxed">
          Crie e apoie campanhas com segurança de contratos inteligentes,
          recompensas em NFTs, governança DAO e proteção ao apoiador via escrow.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Link href="/explorar" className="btn-primary text-lg px-8 py-4">
            <Search className="w-5 h-5" />
            Explorar Campanhas
          </Link>
          <Link href="/wizard" className="btn-secondary text-lg px-8 py-4">
            Criar Campanha
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 mt-8 text-sm text-surface-500">
          <span className="flex items-center gap-1">🔒 Escrow Seguro</span>
          <span className="flex items-center gap-1">🏛️ Governança DAO</span>
          <span className="flex items-center gap-1">🎨 NFTs ERC-1155</span>
        </div>
      </div>
    </section>
  );
}
