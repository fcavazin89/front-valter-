export const CONTRACT_ADDRESSES: Record<number, { factory: `0x${string}`; agt: `0x${string}`; treasury: `0x${string}` }> = {
  1: {
    factory: "0x0000000000000000000000000000000000000000",
    agt: "0x0000000000000000000000000000000000000000",
    treasury: "0x0000000000000000000000000000000000000000",
  },
  137: {
    factory: "0x0000000000000000000000000000000000000000",
    agt: "0x0000000000000000000000000000000000000000",
    treasury: "0x0000000000000000000000000000000000000000",
  },
  8453: {
    factory: "0x0000000000000000000000000000000000000000",
    agt: "0x0000000000000000000000000000000000000000",
    treasury: "0x0000000000000000000000000000000000000000",
  },
};

export const CAMPAIGN_ABI = [
  {
    inputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    name: "supporters",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "softCap",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "hardCap",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "deadline",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalRaised",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "contributions",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;
