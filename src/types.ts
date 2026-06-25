export type SymmetryType = "vertical" | "horizontal" | "quad" | "radial6" | "radial8";

export type ToolType = "brush" | "cutter" | "stamp" | "eraser";

export interface Point {
  x: number;
  y: number;
}

export interface Stroke {
  id: string;
  points: Point[];
  type: "positive" | "negative"; // positive: red brush (Yang / 阳), negative: cutter holes (Yin / 阴)
  width: number;
  isStamp?: boolean;
  stampId?: string;
  stampX?: number;
  stampY?: number;
  angle?: number;
  size?: number;
}

export interface PapercutPath {
  d: string;
  label?: string;
  fillRule?: "evenodd" | "nonzero";
}

export interface FloraFaunaEntry {
  id: string;
  name: string;           // 中文名
  nameEn: string;         // English name
  category: "animal" | "plant" | "bird" | "fish" | "insect";
  keywords: string[];     // 搜索关键词
  symbolism: string;      // 文化寓意
  halfPaths: PapercutPath[];  // 左半边 SVG 路径
  symmetry: SymmetryType;     // 推荐对称方式
}

export interface StampPreset {
  id: string;
  name: string;
  category: "classic" | "flower" | "animal" | "geometry";
  d: string; // Left-half relative SVG path
  iconSvg: string; // Mini viewport preview path for button
}
