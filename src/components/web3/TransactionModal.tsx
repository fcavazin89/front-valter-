"use client";

import type { TransactionState } from "@/types";
import { Loader2, CheckCircle, XCircle, ExternalLink } from "lucide-react";

interface Props {
  state: TransactionState;
  onClose: () => void;
}

export function TransactionModal({ state, onClose }: Props) {
  if (state.status === "idle") return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="card w-full max-w-md mx-4 p-8 text-center space-y-6">
        {state.status === "signing" && (
          <>
            <Loader2 className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
            <div>
              <h3 className="text-lg font-semibold">Aguardando Assinatura</h3>
              <p className="text-surface-400 text-sm mt-1">
                Confirme a transação na sua carteira
              </p>
            </div>
          </>
        )}

        {state.status === "confirming" && (
          <>
            <Loader2 className="w-12 h-12 animate-spin text-yellow-400 mx-auto" />
            <div>
              <h3 className="text-lg font-semibold">Confirmando Transação</h3>
              <p className="text-surface-400 text-sm mt-1">
                Aguarde a confirmação na blockchain
              </p>
            </div>
          </>
        )}

        {state.status === "success" && (
          <>
            <CheckCircle className="w-12 h-12 text-accent-400 mx-auto" />
            <div>
              <h3 className="text-lg font-semibold text-accent-400">Transação Confirmada!</h3>
              {state.hash && (
                <a
                  href={`https://etherscan.io/tx/${state.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 mt-2"
                >
                  <ExternalLink className="w-3 h-3" />
                  Ver no Explorer
                </a>
              )}
            </div>
          </>
        )}

        {state.status === "error" && (
          <>
            <XCircle className="w-12 h-12 text-red-400 mx-auto" />
            <div>
              <h3 className="text-lg font-semibold text-red-400">Erro na Transação</h3>
              <p className="text-surface-400 text-sm mt-1">{state.error}</p>
            </div>
          </>
        )}

        {(state.status === "success" || state.status === "error") && (
          <button onClick={onClose} className="btn-primary w-full">
            Fechar
          </button>
        )}
      </div>
    </div>
  );
}
