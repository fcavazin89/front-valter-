export interface Campaign {
  id: string;
  owner: string;
  title: string;
  description: string;
  image: string;
  category: Category;
  status: CampaignStatus;
  network: Network;
  softCap: bigint;
  hardCap: bigint;
  raised: bigint;
  deadline: bigint;
  createdAt: bigint;
  tiers: RewardTier[];
  supportersCount: number;
}

export type CampaignStatus =
  | "fundraising"
  | "voting"
  | "approved"
  | "refunded"
  | "expired";

export type Category =
  | "tecnologia"
  | "arte"
  | "musica"
  | "jogos"
  | "educacao"
  | "social"
  | "outro";

export type Network = "ethereum" | "polygon" | "base";

export interface RewardTier {
  id: string;
  name: string;
  description: string;
  minContribution: bigint;
  stock: number;
  image: string;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  proposer: string;
  type: "withdrawal" | "upgrade" | "treasury";
  status: "active" | "passed" | "rejected" | "pending";
  quorum: bigint;
  deadline: bigint;
  forVotes: bigint;
  againstVotes: bigint;
  abstainVotes: bigint;
}

export interface Contribution {
  supporter: string;
  campaignId: string;
  amount: bigint;
  token: string;
  timestamp: bigint;
  nftMinted: boolean;
}

export interface GlobalStats {
  tvl: bigint;
  activeCampaigns: number;
  treasuryBalance: bigint;
  agtHolders: number;
  volume30d: bigint;
}

export interface PortfolioNFT {
  id: string;
  campaignId: string;
  campaignTitle: string;
  tier: string;
  image: string;
  status: "active" | "burned";
}

export interface TransactionState {
  status: "idle" | "signing" | "confirming" | "success" | "error";
  hash?: string;
  error?: string;
}
