export type DataPoint = { date: string; value: number; secondary?: number }

function fmt(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export function generateSeries(
  points: number,
  base: number,
  variance: number,
  trend = 1,
): DataPoint[] {
  const now = new Date()
  return Array.from({ length: points }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (points - 1 - i))
    const noise = (Math.random() - 0.5) * 2 * variance
    const trendEffect = (i / points) * trend * base * 0.3
    return {
      date: fmt(d),
      value: Math.max(0, Math.round(base + noise + trendEffect)),
    }
  })
}

export function generateDualSeries(
  points: number,
  base1: number,
  base2: number,
  v1: number,
  v2: number,
): DataPoint[] {
  const now = new Date()
  return Array.from({ length: points }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (points - 1 - i))
    const trend = (i / points) * 0.3
    return {
      date: fmt(d),
      value: Math.max(0, Math.round(base1 * (1 + trend) + (Math.random() - 0.5) * 2 * v1)),
      secondary: Math.max(0, Math.round(base2 * (1 + trend * 0.7) + (Math.random() - 0.5) * 2 * v2)),
    }
  })
}

// Overview
export const overviewMetrics = {
  revenue: 2_413_820,
  users: 48_392,
  orders: 1_247,
  conversion: 3.84,
}

export const overviewSeries = generateDualSeries(30, 78_000, 1_400, 12_000, 200)

// E-commerce
export const ecommerceMetrics = {
  revenue: 847_230,
  orders: 12_847,
  aov: 65.9,
  returnRate: 2.3,
}

export const revenueSeries = generateSeries(30, 27_000, 5_000, 1)
export const topProducts = [
  { name: "Pro Headphones X1", sales: 1_284, revenue: 154_080, change: 12.4 },
  { name: "Wireless Keyboard", sales: 987, revenue: 88_830, change: 8.1 },
  { name: "USB-C Hub 7-in-1", sales: 2_341, revenue: 70_230, change: 23.5 },
  { name: "Desk Mat Premium", sales: 1_102, revenue: 44_080, change: -3.2 },
  { name: "Webcam 4K Ultra", sales: 564, revenue: 67_680, change: 6.8 },
]
export const orderStatus = [
  { name: "Delivered", value: 8_420, fill: "#0d7377" },
  { name: "Processing", value: 2_914, fill: "#c9973e" },
  { name: "Pending", value: 1_047, fill: "#a78bfa" },
  { name: "Returned", value: 466, fill: "#c2526b" },
]

// SaaS
export const saasMetrics = {
  mrr: 124_500,
  arr: 1_494_000,
  users: 8_423,
  churn: 2.1,
}
export const mrrSeries = generateSeries(30, 4_000, 600, 1)
export const userGrowthSeries = generateDualSeries(30, 280, 95, 40, 20)
export const subscriptionTiers = [
  { name: "Enterprise", value: 142, fill: "#0a0a0a" },
  { name: "Pro", value: 1_238, fill: "#0d7377" },
  { name: "Starter", value: 3_421, fill: "#c9973e" },
  { name: "Free", value: 3_622, fill: "#e8e4de" },
]

// Finance
export const financeMetrics = {
  portfolio: 1_243_800,
  pnl: 12_450,
  pnlPct: 1.02,
  sharpe: 1.87,
}
export const portfolioSeries = generateDualSeries(30, 41_000, 39_500, 2_500, 2_000)
export const assetAllocation = [
  { name: "US Equities", value: 42, fill: "#0a0a0a" },
  { name: "Intl Equities", value: 18, fill: "#0d7377" },
  { name: "Fixed Income", value: 22, fill: "#c9973e" },
  { name: "Cash", value: 8, fill: "#c2526b" },
  { name: "Crypto", value: 10, fill: "#a78bfa" },
]
export const recentTransactions = [
  { asset: "NVDA", type: "BUY", qty: 50, price: 138.42, total: 6_921, date: "Today 09:31" },
  { asset: "BTC", type: "SELL", qty: 0.25, price: 97_400, total: 24_350, date: "Today 08:12" },
  { asset: "AAPL", type: "BUY", qty: 100, price: 228.7, total: 22_870, date: "Yesterday" },
  { asset: "SPY", type: "BUY", qty: 30, price: 582.3, total: 17_469, date: "Yesterday" },
  { asset: "ETH", type: "SELL", qty: 2, price: 3_820, total: 7_640, date: "Jun 24" },
]

// Marketing
export const marketingMetrics = {
  traffic: 284_520,
  conversions: 10_812,
  ctr: 4.72,
  roas: 4.8,
}
export const trafficSeries = generateDualSeries(30, 8_800, 1_100, 1_500, 200)
export const trafficSources = [
  { source: "Organic Search", sessions: 112_840, pct: 39.7 },
  { source: "Paid Search", sessions: 71_130, pct: 25.0 },
  { source: "Social Media", sessions: 56_904, pct: 20.0 },
  { source: "Email", sessions: 28_452, pct: 10.0 },
  { source: "Direct", sessions: 15_194, pct: 5.3 },
]
export const campaigns = [
  { name: "Summer Sale 2025", spend: 12_400, revenue: 74_400, roas: 6.0, conversions: 2_840 },
  { name: "Brand Awareness Q2", spend: 8_200, revenue: 26_240, roas: 3.2, conversions: 987 },
  { name: "Retargeting - Cart", spend: 3_100, revenue: 21_700, roas: 7.0, conversions: 1_240 },
  { name: "New User Acquisition", spend: 9_800, revenue: 34_300, roas: 3.5, conversions: 1_820 },
]
export const funnelSteps = [
  { label: "Impressions", value: 1_840_000 },
  { label: "Clicks", value: 284_520 },
  { label: "Product Views", value: 94_840 },
  { label: "Add to Cart", value: 32_120 },
  { label: "Checkout", value: 14_280 },
  { label: "Purchase", value: 10_812 },
]
