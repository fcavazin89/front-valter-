export function shortenAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatCurrency(value: bigint, decimals = 18): string {
  const divisor = 10n ** BigInt(decimals);
  const whole = value / divisor;
  const fraction = value % divisor;
  const fractionStr = fraction.toString().padStart(decimals, "0").slice(0, 2);
  return `${whole.toLocaleString()}.${fractionStr}`;
}

export function formatUSD(value: bigint, decimals = 18): string {
  return `$${formatCurrency(value, decimals)}`;
}

export function formatBRL(value: bigint, decimals = 18): string {
  return `R$ ${formatCurrency(value, decimals)}`;
}

export function timeRemaining(deadline: bigint): string {
  const now = BigInt(Math.floor(Date.now() / 1000));
  if (deadline <= now) return "Encerrada";

  const diff = Number(deadline - now);
  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);

  if (days > 0) return `${days}d ${hours}h restantes`;
  const minutes = Math.floor((diff % 3600) / 60);
  return `${hours}h ${minutes}m restantes`;
}

export function percentage(part: bigint, total: bigint): number {
  if (total === 0n) return 0;
  return Number((part * 10000n) / total) / 100;
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    fundraising: "Captação",
    voting: "Em Votação",
    approved: "Aprovada",
    refunded: "Reembolsada",
    expired: "Expirada",
    active: "Ativa",
    passed: "Aprovada",
    rejected: "Rejeitada",
    pending: "Pendente",
  };
  return map[status] || status;
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    fundraising: "badge-green",
    voting: "badge-yellow",
    approved: "badge-green",
    refunded: "badge-gray",
    expired: "badge-red",
    active: "badge-green",
    passed: "badge-green",
    rejected: "badge-red",
    pending: "badge-yellow",
  };
  return map[status] || "badge-gray";
}
