export type SchemeId = "default" | "creation" | "goals";

export type SeasonKey = "19/20*" | "20/21" | "21/22" | "22/23" | "23/24" | "24/25" | "25/26";

export type TabId = "overview" | "top10" | "profile" | "methodology";

export interface WeightScheme {
  id: SchemeId;
  shortLabel: string;
  label: string;
  description: string;
  weights: [number, number, number, number, number];
  color: string;
  summary: {
    mean6: number;
    std6: number;
    cv6: number;
    slope6: string;
    top10_6: number;
    top20_6: number;
    top10_7: number;
    top20_7: number;
  };
}

export interface DimensionMeta {
  key: string;
  short: string;
  full: string;
  avg6: number;
}

export interface BrunoSeason {
  season: SeasonKey;
  isPartial: boolean;
  poolN: number;
  apps: number;
  mins: number;
  G: number;
  pen: number;
  npG: number;
  A: number;
  npG90: number;
  A90: number;
  npGA90: number;
  dims: [number, number, number, number, number];
  scores: Record<SchemeId, number>;
  ranks: Record<SchemeId, number>;
  raw: {
    kp90: number;
    bcc90: number;
    dribPct: number;
    posLost90: number;
    sotPct: number;
    xG90: number | null;
    xA90: number | null;
    GminusxG: number | null;
    recov90: number | null;
  };
  poolStats: {
    medScore: Record<SchemeId, number>;
    top10MeanScore: Record<SchemeId, number>;
    top10MeanNpga90: Record<SchemeId, number>;
    medNpga90: number;
    p90Npga90: number;
  };
}

export interface Top10Row {
  rank: number;
  name: string;
  club: string;
  pos: string;
  mins: number;
  npGA90: number;
  dims: [number, number, number, number, number];
  score: number;
  isBruno: boolean;
  anchor: boolean;
}

export interface LeaderboardEntry {
  name: string;
  count: number;
  seasons: string;
  avg: number;
  isBruno?: boolean;
}

export interface EuropeEntry {
  season: string;
  comp: string;
  apps: number;
  mins: number;
  G: number;
  pen: number;
  npG: number;
  A: number;
  npGA90: number;
  kp90: number;
  note?: string;
}

export interface BenchmarkEntry {
  season: SeasonKey;
  poolN: number;
  gaText: string;
  gaHit: boolean;
  poolGA: number;
  dribPct: number;
  dribStatus: "above" | "below";
  poolDrib5565: number;
  poolDrib55Plus: number;
  xA90: number | null;
  xAHit: boolean | null;
  poolXA: number | null;
}

export interface MethodologyDim {
  dim: string;
  weights: string;
  sofascore: string;
  missing: string;
}

export interface AnalysisPoint {
  title: string;
  detail: string;
}
