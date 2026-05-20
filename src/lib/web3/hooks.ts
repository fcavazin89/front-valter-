"use client";

import { useAccount, useBalance, useConnect, useDisconnect } from "wagmi";
import { useQuery } from "@tanstack/react-query";

export function useWallet() {
  const { address, isConnected, chain } = useAccount();
  const { connectors, connectAsync } = useConnect();
  const { disconnectAsync } = useDisconnect();

  const { data: balance } = useBalance({ address });

  const connect = async (connectorIndex = 0) => {
    const connector = connectors[connectorIndex];
    if (!connector) return;
    await connectAsync({ connector });
  };

  const disconnect = async () => {
    await disconnectAsync();
  };

  return {
    address,
    isConnected,
    chain,
    balance,
    connect,
    disconnect,
  };
}

export function useGlobalStats() {
  return useQuery({
    queryKey: ["globalStats"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 800));
      return {
        tvl: 2450000n * 10n ** 18n,
        activeCampaigns: 12,
        treasuryBalance: 890000n * 10n ** 18n,
        agtHolders: 3420,
        volume30d: 520000n * 10n ** 18n,
      };
    },
    refetchInterval: 30_000,
  });
}

export function useCampaigns() {
  return useQuery({
    queryKey: ["campaigns"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 600));
      return mockCampaigns;
    },
  });
}

export function useCampaign(id: string) {
  return useQuery({
    queryKey: ["campaign", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      return mockCampaigns.find((c) => c.id === id) ?? null;
    },
    enabled: !!id,
  });
}

export function useUserCampaigns(address?: string) {
  return useQuery({
    queryKey: ["userCampaigns", address],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 600));
      return mockCampaigns.filter((c) => c.owner === address);
    },
    enabled: !!address,
  });
}

export function useProposals() {
  return useQuery({
    queryKey: ["proposals"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 700));
      return mockProposals;
    },
  });
}

export function useTreasuryData() {
  return useQuery({
    queryKey: ["treasury"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      return {
        totalUsdc: 450000n * 10n ** 6n,
        totalDai: 320000n * 10n ** 18n,
        totalEth: 120n * 10n ** 18n,
        totalAgt: 5000000n * 10n ** 18n,
        feeHistory: [
          { month: "Jan", income: 45000, outcome: 12000 },
          { month: "Fev", income: 52000, outcome: 18000 },
          { month: "Mar", income: 61000, outcome: 15000 },
          { month: "Abr", income: 48000, outcome: 22000 },
          { month: "Mai", income: 73000, outcome: 28000 },
        ],
        allocations: [
          { id: "1", destination: "Auditoria Certik", value: "50000 USDC", hash: "0xabc...123", status: "executada" },
          { id: "2", destination: "Grant DevRel", value: "25000 DAI", hash: "0xdef...456", status: "executada" },
          { id: "3", destination: "Fundo de Emergência", value: "100000 USDC", hash: "0xghi...789", status: "pendente" },
        ],
      };
    },
  });
}

const mockCampaigns = [
  {
    id: "1",
    owner: "0x1234...5678",
    title: "Plataforma DeFi para Educação Financeira",
    description: "Uma plataforma descentralizada que ensina finanças pessoais através de gamificação e rewards em stablecoins.",
    image: "/placeholder-campaign.jpg",
    category: "educacao" as const,
    status: "fundraising" as const,
    network: "polygon" as const,
    softCap: 50000n * 10n ** 18n,
    hardCap: 200000n * 10n ** 18n,
    raised: 125000n * 10n ** 18n,
    deadline: BigInt(Math.floor(Date.now() / 1000) + 86400 * 15),
    createdAt: BigInt(Math.floor(Date.now() / 1000) - 86400 * 20),
    tiers: [
      { id: "t1", name: "Apoiador", description: "Acesso ao dashboard + NFT exclusivo", minContribution: 10n * 10n ** 18n, stock: 500, image: "" },
      { id: "t2", name: "Patrocinador", description: "Tudo do tier anterior + nome no site + $AGT bônus", minContribution: 100n * 10n ** 18n, stock: 100, image: "" },
      { id: "t3", name: "Parceiro", description: "Tudo anterior + mentoria com fundadores + $AGT premium", minContribution: 1000n * 10n ** 18n, stock: 10, image: "" },
    ],
    supportersCount: 234,
  },
  {
    id: "2",
    owner: "0x8765...4321",
    title: "Mercado de Arte NFT Curado",
    description: "Marketplace curado para artistas emergentes com royalties on-chain e verificação de autenticidade.",
    image: "/placeholder-campaign.jpg",
    category: "arte" as const,
    status: "voting" as const,
    network: "ethereum" as const,
    softCap: 100000n * 10n ** 18n,
    hardCap: 500000n * 10n ** 18n,
    raised: 320000n * 10n ** 18n,
    deadline: BigInt(Math.floor(Date.now() / 1000) + 86400 * 5),
    createdAt: BigInt(Math.floor(Date.now() / 1000) - 86400 * 35),
    tiers: [
      { id: "t1", name: "Colecionador", description: "NFT da primeira coleção", minContribution: 50n * 10n ** 18n, stock: 200, image: "" },
      { id: "t2", name: "Galeria", description: "NFT raro + exposição virtual", minContribution: 500n * 10n ** 18n, stock: 20, image: "" },
    ],
    supportersCount: 89,
  },
  {
    id: "3",
    owner: "0xabcd...ef01",
    title: "Jogo Web3 Play-to-Earn RPG",
    description: "RPG de mundo aberto com economia tokenizada, NFTs de personagens e governança comunitária.",
    image: "/placeholder-campaign.jpg",
    category: "jogos" as const,
    status: "fundraising" as const,
    network: "base" as const,
    softCap: 200000n * 10n ** 18n,
    hardCap: 1000000n * 10n ** 18n,
    raised: 450000n * 10n ** 18n,
    deadline: BigInt(Math.floor(Date.now() / 1000) + 86400 * 30),
    createdAt: BigInt(Math.floor(Date.now() / 1000) - 86400 * 10),
    tiers: [
      { id: "t1", name: "Aventureiro", description: "Skin exclusiva + acesso beta", minContribution: 20n * 10n ** 18n, stock: 1000, image: "" },
      { id: "t2", name: "Herói", description: "Personagem NFT lendário + $AGT", minContribution: 200n * 10n ** 18n, stock: 50, image: "" },
      { id: "t3", name: "Lenda", description: "Nome no jogo + participação no lore", minContribution: 2000n * 10n ** 18n, stock: 5, image: "" },
    ],
    supportersCount: 567,
  },
];

const mockProposals: import("@/types").Proposal[] = [
  {
    id: "p1",
    title: "Liberação de Saque - Campanha DeFi Educação",
    description: "Aprovação do saque de 125.000 USDC para execução do roadmap do projeto.",
    proposer: "0x1234...5678",
    type: "withdrawal",
    status: "active",
    quorum: 1000000n * 10n ** 18n,
    deadline: BigInt(Math.floor(Date.now() / 1000) + 86400 * 3),
    forVotes: 750000n * 10n ** 18n,
    againstVotes: 120000n * 10n ** 18n,
    abstainVotes: 50000n * 10n ** 18n,
  },
  {
    id: "p2",
    title: "Upgrade do Contrato de Escrow v2",
    description: "Atualização do contrato de escrow para incluir suporte a novas stablecoins e redução de gas.",
    proposer: "0xdao...admin",
    type: "upgrade",
    status: "active",
    quorum: 1500000n * 10n ** 18n,
    deadline: BigInt(Math.floor(Date.now() / 1000) + 86400 * 7),
    forVotes: 900000n * 10n ** 18n,
    againstVotes: 200000n * 10n ** 18n,
    abstainVotes: 100000n * 10n ** 18n,
  },
  {
    id: "p3",
    title: "Alocação para Programa de Grants Q3",
    description: "Destinação de 200.000 USDC do tesouro para grants de desenvolvimento.",
    proposer: "0xtreasury...guard",
    type: "treasury",
    status: "passed",
    quorum: 1200000n * 10n ** 18n,
    deadline: BigInt(Math.floor(Date.now() / 1000) - 86400 * 2),
    forVotes: 1100000n * 10n ** 18n,
    againstVotes: 100000n * 10n ** 18n,
    abstainVotes: 50000n * 10n ** 18n,
  },
];
