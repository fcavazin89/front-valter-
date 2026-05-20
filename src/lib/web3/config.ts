"use client";

import { http, createConfig, defineChain } from "wagmi";
import { mainnet, polygon, base } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "";

export const wagmiConfig = createConfig({
  chains: [mainnet, polygon, base],
  connectors: [
    injected({ target: "metaMask" }),
    injected({ target: "rabby" }),
    walletConnect({ projectId }),
  ],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [base.id]: http(),
  },
});

export const SUPPORTED_CHAINS = [
  { id: mainnet.id, name: "Ethereum", icon: "⟠" },
  { id: polygon.id, name: "Polygon", icon: "⬡" },
  { id: base.id, name: "Base", icon: "🔷" },
] as const;
