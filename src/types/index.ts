export interface GameItem {
  id: string;
  name: string;
  category: "Survival" | "Sandbox" | "Automation" | "Shooter" | "RPG";
  tagline: string;
  description: string;
  defaultPort: number;
  minRamGb: number;
  recommendedRamGb: number;
  tickRate: number | string;
  protocol: "UDP/eBPF" | "TCP+UDP" | "RakNet" | "SteamSockets";
  containerEngine: "gVisor microVM" | "eBPF Cgroups v2" | "Raw Process Core";
  coverImage: string;
  previewVideo?: string;
  previewCanvasType: "minecraft" | "palworld" | "dayz" | "satisfactory" | "valheim" | "rust";
  bannerAccent: string;
  playerCap: number;
  modLoaders: string[];
  steamAppId?: number;
  status: "OPTIMIZED" | "VERIFIED" | "BETA_SUPPORT";
}

export interface Contributor {
  id: string;
  name: string;
  github: string;
  avatar: string;
  role: string;
  commits: number;
  specialty: string;
  nodeLocation: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Architecture" | "Networking" | "Performance" | "Mods & Config";
  codeSnippet?: string;
}

export interface DownloadOption {
  os: "Windows" | "Linux" | "macOS" | "Docker";
  arch: "x86_64" | "ARM64" | "Universal";
  filename: string;
  size: string;
  sha256: string;
  commandSnippet?: string;
  recommended?: boolean;
}

export interface ServerMetric {
  id: string;
  game: string;
  port: number;
  status: "ONLINE" | "BOOTING" | "IDLE" | "SYNCING";
  cpuUsage: number;
  ramUsageGb: number;
  ramAllocatedGb: number;
  tps: number;
  playersOnline: number;
  maxPlayers: number;
  latencyMs: number;
}
