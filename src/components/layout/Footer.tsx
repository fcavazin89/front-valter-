import Link from "next/link";
import { Rocket, Github, Twitter, FileText, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-surface-800 bg-surface-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold">
              <Rocket className="w-5 h-5 text-primary-400" />
              <span className="gradient-text">Valter</span>
            </Link>
            <p className="text-surface-400 text-sm mt-3">
              Plataforma de crowdfunding Web3 com governança DAO, escrow seguro e transparência on-chain.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-200 mb-3">Plataforma</h4>
            <div className="space-y-2">
              <Link href="/explorar" className="block text-sm text-surface-400 hover:text-surface-100">Explorar</Link>
              <Link href="/wizard" className="block text-sm text-surface-400 hover:text-surface-100">Criar Campanha</Link>
              <Link href="/governanca" className="block text-sm text-surface-400 hover:text-surface-100">Governança</Link>
              <Link href="/tesouro" className="block text-sm text-surface-400 hover:text-surface-100">Tesouro</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-200 mb-3">Recursos</h4>
            <div className="space-y-2">
              <a href="#" className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-100">
                <FileText className="w-3 h-3" /> Documentação
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-100">
                <ShieldCheck className="w-3 h-3" /> Auditorias
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-100">
                <Github className="w-3 h-3" /> GitHub
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-100">
                <Twitter className="w-3 h-3" /> Twitter
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-200 mb-3">Contratos</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-surface-400 hover:text-surface-100 font-mono">
                Factory: 0x00...0000
              </a>
              <a href="#" className="block text-sm text-surface-400 hover:text-surface-100 font-mono">
                $AGT: 0x00...0000
              </a>
              <a href="#" className="block text-sm text-surface-400 hover:text-surface-100 font-mono">
                Treasury: 0x00...0000
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-surface-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-surface-500">
            © 2026 Valter Protocol. Todos os direitos reservados.
          </p>
          <p className="text-sm text-surface-500">
            Feito com ❤️ para a comunidade Web3
          </p>
        </div>
      </div>
    </footer>
  );
}
