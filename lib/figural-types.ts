export type FiguralCategory = "mixed" | "analogi" | "serial" | "matriks";
export type FiguralConcreteCategory = "analogi" | "serial" | "matriks";

export type FiguralLevel = "mixed" | "mudah" | "sedang" | "hots";
export type FiguralConcreteLevel = "mudah" | "sedang" | "hots";

export type FiguralGameMode = "fixed" | "survival";
export type FiguralOptionKey = "A" | "B" | "C" | "D" | "E";

export type FiguralTone = "white" | "gray" | "black";
export type FiguralShapeCode =
  | "C"
  | "S"
  | "T"
  | "D"
  | "P"
  | "H"
  | "L"
  | "F"
  | "arrow"
  | "flag"
  | "plus"
  | "crescent";

export type CardinalDir = "T" | "R" | "B" | "L";
export type CornerDir = "TL" | "TR" | "BR" | "BL";
export type LineCode = "V" | "H" | "D1" | "D2" | "T" | "R" | "B" | "L";

export type FiguralHighlight = "blue" | "emerald" | "rose" | "amber";

export type FiguralTileSpec =
  | {
      kind: "basic-shape";
      shape: FiguralShapeCode;
      rot: number;
      tone: FiguralTone;
      scale?: number;
      dotCorner?: number; // -1 or 0..3
      highlight?: FiguralHighlight;
    }
  | {
      kind: "mirror-shape";
      shape: "L" | "F" | "flag" | "arrow" | "T" | "stair";
      sx: 1 | -1;
      sy: 1 | -1;
      rot?: number;
      tone?: FiguralTone;
      dots?: number; // 0..4
      highlight?: FiguralHighlight;
    }
  | {
      kind: "nested-swap";
      outer: "C" | "S" | "T" | "D" | "P" | "H";
      inner: "C" | "S" | "T" | "D" | "P" | "H";
      outerTone: FiguralTone;
      innerTone: FiguralTone;
      cornerDots?: number; // 0..4
      highlight?: FiguralHighlight;
    }
  | {
      kind: "poly-elements";
      sides: number;
      outerTone?: FiguralTone;
      gapDir?: CardinalDir | null;
      innerSides?: number;
      innerTone?: FiguralTone;
      dotDir?: CardinalDir | null;
      elemShape?: "dot" | "C" | "S" | "T" | "D";
      elemCount?: number;
      elemTone?: FiguralTone;
      lines?: number;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "clock-arrow";
      deg: number;
      handColor?: "black" | "red" | "blue";
      centerTone?: FiguralTone;
      dotCorner?: number; // -1 or 0..3
      highlight?: FiguralHighlight;
    }
  | {
      kind: "corner-dot";
      corners: number[]; // indices in 0..3 (TL,TR,BR,BL)
      centerShape?: "C" | "S" | "T" | "D" | "none";
      centerTone?: FiguralTone;
      centerRot?: number;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "pie";
      denom: number;
      shaded: number[];
      rotDeg?: number;
      showSplits?: number;
      shadedBlue?: number[];
      shadedEmerald?: number[];
      highlight?: FiguralHighlight;
    }
  | {
      kind: "grid-3x3";
      cells: number[][]; // 0 white, 1 black, 2 blue, 3 emerald, 4 rose, 5 gray
      cellBorders?: (FiguralHighlight | null)[][];
      highlight?: FiguralHighlight;
    }
  | {
      kind: "line-combo";
      lines: LineCode[];
      frame: "square" | "circle" | "hex" | "none";
      lineColors?: Partial<Record<LineCode, FiguralHighlight>>;
      dots?: ("T" | "R" | "B" | "L" | "TL" | "TR" | "BR" | "BL")[];
      highlight?: FiguralHighlight;
    }
  | {
      kind: "split-flip";
      shape: "circle" | "diamond" | "square" | "tri";
      mode: "joined" | "sep" | "flipH" | "flipV";
      tone: FiguralTone;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "dual-hands";
      blackDeg: number;
      redDeg: number;
      centerTone?: FiguralTone;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "perim-dot";
      pos: number; // 0..7 perimeter of 3x3
      centerTone: FiguralTone;
      secondPos?: number;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "corner-arrow";
      corner: number; // 0..3
      deg: number;
      dotTone?: FiguralTone;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "notch-dots";
      notch: CardinalDir;
      dots: number; // 1..6
      highlight?: FiguralHighlight;
    }
  | {
      kind: "struct-swap";
      outerSides: number;
      outerBlack: boolean;
      innerSides: number;
      innerBlack: boolean;
      dot: { pos: CornerDir; inside: boolean };
      lines: { pos: CornerDir; inside: boolean };
      highlight?: FiguralHighlight;
    }
  | {
      kind: "graph-5";
      edges: [number, number][];
      dashedEdges?: [number, number][];
      fadeEdges?: [number, number][];
      nodeBlack?: boolean[];
      highlight?: FiguralHighlight;
    }
  | {
      kind: "dual-histogram";
      rows: [number, number, number];
      cols: [number, number, number];
      showRows?: boolean;
      showCols?: boolean;
      highlightPart?: "rows" | "cols" | "none";
      highlight?: FiguralHighlight;
    }
  | {
      kind: "orbital-2";
      grid: number[][]; // 2x2
      sats: { s: "C" | "S" | "T" | "D"; b: boolean }[]; // 4 cardinal [T,R,B,L]
      rays: [number, number, number, number]; // [TL,TR,BR,BL]
      rotGridDeg?: number;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "odometer";
      c: 0 | 1;
      r: 0 | 1; // 0 up, 1 down
      b: 0 | 1 | 2 | 3; // TL,TR,BR,BL
      highlight?: FiguralHighlight;
    }
  | {
      kind: "ring-7";
      bits: number[]; // length 7
      highlightIdx?: number[];
      showNums?: boolean;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "billiard";
      cols: number;
      rows: number;
      r: number;
      c: number;
      shape: "circle" | "square" | "triangle";
      trail?: [number, number][];
      bounceWall?: CardinalDir | null;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "toroidal-3x3";
      circle: [number, number];
      tri: [number, number];
      sq: [number, number];
      highlight?: FiguralHighlight;
    }
  | {
      kind: "clockwork";
      c1: number; // 0..7
      t1: number; // 0..7
      s1: number; // 0..3
      q: number; // 0..3
      bars: number; // 1..4
      highlight?: FiguralHighlight;
    }
  | {
      kind: "vector-2d";
      dx: number;
      dy: number;
      vec2?: [number, number];
      vec1Shift?: [number, number];
      showResult?: boolean;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "braid-s3";
      perm: [number, number, number];
      chainPerm?: [number, number, number];
      highlightWire?: number; // -1..2
      highlight?: FiguralHighlight;
    }
  | {
      kind: "xor-cell";
      shape: "circle" | "square" | "hex";
      lines: ("V" | "H" | "D1" | "D2")[];
      dots: {
        pos: "T" | "R" | "B" | "L" | "TL" | "TR" | "BR" | "BL";
        black: boolean;
        highlight?: FiguralHighlight;
      }[];
      highlightLines?: Partial<Record<"V" | "H" | "D1" | "D2", FiguralHighlight>>;
      highlight?: FiguralHighlight;
    }
  | {
      kind: "hex-flower";
      bits: number[]; // length 7: 0=white, 1=black, 2=emerald, 3=rose
      highlight?: FiguralHighlight;
    }
  | {
      kind: "mod3-grid";
      grid: number[][]; // 3x3 values 0,1,2
      notches: number[]; // length 4: 0=none, 1=black, 2=emerald, 3=rose
      highlight?: FiguralHighlight;
    };

export type FiguralStimulusSpec =
  | {
      layout: "analogy";
      p: FiguralTileSpec;
      q: FiguralTileSpec;
      r: FiguralTileSpec;
      labels?: [string, string, string, string];
    }
  | {
      layout: "analogy-stack";
      op: "+" | "⊕" | "∩";
      g1: FiguralTileSpec;
      g2: FiguralTileSpec;
      g3: FiguralTileSpec;
      h1: FiguralTileSpec;
      h2: FiguralTileSpec;
    }
  | {
      layout: "serial";
      frames: FiguralTileSpec[];
      askLabel?: string;
    }
  | {
      layout: "matrix";
      cells: (FiguralTileSpec | null)[]; // 9 entries, last is null
    };

export interface FiguralAnimFrame {
  caption: string;
  tiles: FiguralTileSpec[];
  operators?: string[];
  labels?: string[];
  badge?: string;
}

export interface FiguralAnimationSpec {
  title: string;
  frames: FiguralAnimFrame[];
}

export interface FiguralOptionItem {
  key: FiguralOptionKey;
  spec: FiguralTileSpec;
}

export interface FiguralQuestion {
  id: string;
  templateId: string;
  category: FiguralConcreteCategory;
  level: FiguralConcreteLevel;
  title: string;
  prompt: string;
  stimulus: FiguralStimulusSpec;
  options: FiguralOptionItem[];
  answer: FiguralOptionKey;
  hint: string;
  explanation: string;
  animation: FiguralAnimationSpec;
}

export type FiguralTemplateFn = () => Omit<FiguralQuestion, "id">;

export interface FiguralTemplateDef {
  id: string;
  category: FiguralConcreteCategory;
  level: FiguralConcreteLevel;
  generate: FiguralTemplateFn;
}
