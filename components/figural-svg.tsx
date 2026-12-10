"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type {
  FiguralAnimationSpec,
  FiguralHighlight,
  FiguralShapeCode,
  FiguralStimulusSpec,
  FiguralTileSpec,
  FiguralTone,
} from "@/lib/figural-types";

function toneFill(tone: FiguralTone | undefined): string {
  if (tone === "black") return "#1e293b";
  if (tone === "gray") return "#cbd5e1";
  return "#ffffff";
}

function highlightColor(h?: FiguralHighlight | null): string {
  switch (h) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    case "rose":
      return "#e11d48";
    case "amber":
      return "#d97706";
    default:
      return "#0f172a";
  }
}

function regularPolyCoords(
  cx: number,
  cy: number,
  r: number,
  sides: number,
  startDeg = -90
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const rad = ((startDeg + (360 / sides) * i) * Math.PI) / 180;
    pts.push([
      Number((cx + r * Math.cos(rad)).toFixed(2)),
      Number((cy + r * Math.sin(rad)).toFixed(2)),
    ]);
  }
  return pts;
}

function polyAttr(pts: [number, number][]): string {
  return pts.map(([x, y]) => `${x},${y}`).join(" ");
}

function renderMiniShape(
  x: number,
  y: number,
  shape: "C" | "S" | "T" | "D" | "P" | "H",
  tone: FiguralTone,
  size = 7,
  key?: string
) {
  const fill = toneFill(tone);
  const stroke = "#0f172a";
  if (shape === "C") {
    return <circle key={key} cx={x} cy={y} r={size} fill={fill} stroke={stroke} strokeWidth={1.8} />;
  }
  if (shape === "S") {
    return (
      <rect
        key={key}
        x={x - size}
        y={y - size}
        width={size * 2}
        height={size * 2}
        rx={1.5}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.8}
      />
    );
  }
  if (shape === "T") {
    return (
      <polygon
        key={key}
        points={`${x},${y - size - 1} ${x + size + 1},${y + size} ${x - size - 1},${y + size}`}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    );
  }
  if (shape === "D") {
    return (
      <polygon
        key={key}
        points={`${x},${y - size - 1} ${x + size + 1},${y} ${x},${y + size + 1} ${x - size - 1},${y}`}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    );
  }
  const sides = shape === "P" ? 5 : 6;
  return (
    <polygon
      key={key}
      points={polyAttr(regularPolyCoords(x, y, size + 1, sides, -90))}
      fill={fill}
      stroke={stroke}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  );
}

function renderCenteredShape(shape: FiguralShapeCode, tone: FiguralTone, scale = 1) {
  const fill = toneFill(tone);
  const stroke = "#0f172a";
  const sw = 2.4;

  switch (shape) {
    case "C":
      return <circle cx={0} cy={0} r={32 * scale} fill={fill} stroke={stroke} strokeWidth={sw} />;
    case "S":
      return (
        <rect
          x={-30 * scale}
          y={-30 * scale}
          width={60 * scale}
          height={60 * scale}
          rx={3}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    case "T":
      return (
        <polygon
          points={`0,${-34 * scale} ${32 * scale},${28 * scale} ${-32 * scale},${28 * scale}`}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "D":
      return (
        <polygon
          points={`0,${-36 * scale} ${28 * scale},0 0,${36 * scale} ${-28 * scale},0`}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "P":
      return (
        <polygon
          points={polyAttr(regularPolyCoords(0, 0, 34 * scale, 5, -90))}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "H":
      return (
        <polygon
          points={polyAttr(regularPolyCoords(0, 0, 34 * scale, 6, -90))}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "L":
      return (
        <polygon
          points="-22,-32 -6,-32 -6,16 26,16 26,32 -22,32"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "F":
      return (
        <polygon
          points="-22,-34 24,-34 24,-20 -6,-20 -6,-6 16,-6 16,8 -6,8 -6,34 -22,34"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "flag":
      return (
        <g>
          <line x1={-16} y1={-34} x2={-16} y2={36} stroke={stroke} strokeWidth={4} strokeLinecap="round" />
          <polygon points="-16,-34 28,-16 -16,2" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        </g>
      );
    case "arrow":
      return (
        <polygon
          points="0,-36 26,-6 10,-6 10,34 -10,34 -10,-6 -26,-6"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "crescent":
      return (
        <path
          d="M 14 -30 A 32 32 0 1 0 14 30 A 23 26 0 1 1 14 -30 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "plus":
      return (
        <polygon
          points="-10,-32 10,-32 10,-10 32,-10 32,10 10,10 10,32 -10,32 -10,10 -32,10 -32,-10 -10,-10"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
  }
}

export function FiguralTileSvg({
  spec,
  className = "w-full h-full",
}: {
  spec: FiguralTileSpec;
  className?: string;
}) {
  const frameStroke = spec.highlight ? highlightColor(spec.highlight) : undefined;
  const frameRing = frameStroke ? (
    <rect
      x={2.5}
      y={2.5}
      width={115}
      height={115}
      rx={10}
      fill="none"
      stroke={frameStroke}
      strokeWidth={3.5}
    />
  ) : null;

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {spec.kind === "basic-shape" && (
        <g
          transform={`translate(60,60) rotate(${spec.rot}) scale(${spec.scale ?? 1})`}
          className="transition-transform duration-500"
        >
          {renderCenteredShape(spec.shape, spec.tone)}
        </g>
      )}

      {spec.kind === "mirror-shape" && (
        <>
          <rect x={12} y={12} width={96} height={96} rx={6} fill="#ffffff" stroke="#0f172a" strokeWidth={2} />
          <g
            transform={`translate(60,60) rotate(${spec.rot ?? 0}) scale(${spec.sx * 0.72}, ${spec.sy * 0.72})`}
            className="transition-transform duration-500"
          >
            {spec.shape === "stair" ? (
              <polygon
                points="-30,-30 -10,-30 -10,-10 10,-10 10,10 30,10 30,30 -30,30"
                fill={toneFill(spec.tone ?? "black")}
                stroke="#0f172a"
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
            ) : (
              renderCenteredShape(spec.shape, spec.tone ?? "black")
            )}
          </g>
          {Array.from({ length: spec.dots ?? 0 }).map((_, i) => (
            <circle key={i} cx={98 - i * 11} cy={22} r={3.6} fill="#1e293b" />
          ))}
        </>
      )}

      {spec.kind === "nested-swap" && (
        <>
          {renderMiniShape(60, 60, spec.outer, spec.outerTone, 35, "outer")}
          {renderMiniShape(60, 60, spec.inner, spec.innerTone, 14, "inner")}
          {([[20, 20], [100, 20], [100, 100], [20, 100]] as [number, number][])
            .slice(0, spec.cornerDots ?? 0)
            .map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={4.5} fill="#1e293b" />
            ))}
        </>
      )}

      {spec.kind === "poly-elements" && (() => {
        const startDeg = spec.sides === 4 ? -45 : -90 + (spec.gapDir ? 180 / spec.sides : 0);
        const pts = regularPolyCoords(60, 60, 44, spec.sides, startDeg);

        let gapIdx = -1;
        if (spec.gapDir) {
          const card = { T: [60, 16], R: [104, 60], B: [60, 104], L: [16, 60] }[spec.gapDir];
          let best = Infinity;
          for (let i = 0; i < spec.sides; i++) {
            const p1 = pts[i];
            const p2 = pts[(i + 1) % spec.sides];
            const d = Math.hypot((p1[0] + p2[0]) / 2 - card[0], (p1[1] + p2[1]) / 2 - card[1]);
            if (d < best) {
              best = d;
              gapIdx = i;
            }
          }
        }

        const innerPts = spec.innerSides ? regularPolyCoords(60, 60, 21, spec.innerSides, -90) : null;
        let innerDot: [number, number] | null = null;
        if (innerPts && spec.dotDir) {
          const card = { T: [60, 39], R: [81, 60], B: [60, 81], L: [39, 60] }[spec.dotDir];
          let best = Infinity;
          for (const pt of innerPts) {
            const d = Math.hypot(pt[0] - card[0], pt[1] - card[1]);
            if (d < best) {
              best = d;
              innerDot = pt;
            }
          }
        } else if (!innerPts && spec.dotDir) {
          const card = { T: [60, 16], R: [104, 60], B: [60, 104], L: [16, 60] }[spec.dotDir];
          innerDot = [card[0], card[1]];
        }

        const count = spec.elemCount ?? 0;
        const elemCoords = regularPolyCoords(60, 60, count === 1 ? 0 : 18, Math.max(1, count), -90);
        const lineCount = spec.lines ?? 0;
        const lineStartY = 60 - ((lineCount - 1) * 8) / 2;

        return (
          <>
            {spec.gapDir ? (
              pts.map((pt, i) =>
                i === gapIdx ? null : (
                  <line
                    key={i}
                    x1={pt[0]}
                    y1={pt[1]}
                    x2={pts[(i + 1) % spec.sides][0]}
                    y2={pts[(i + 1) % spec.sides][1]}
                    stroke="#0f172a"
                    strokeWidth={2.6}
                    strokeLinecap="round"
                  />
                )
              )
            ) : (
              <polygon
                points={polyAttr(pts)}
                fill={toneFill(spec.outerTone ?? "white")}
                stroke="#0f172a"
                strokeWidth={2.2}
                strokeLinejoin="round"
              />
            )}

            {innerPts && (
              <polygon
                points={polyAttr(innerPts)}
                fill={toneFill(spec.innerTone ?? "white")}
                stroke="#0f172a"
                strokeWidth={2}
                strokeLinejoin="round"
              />
            )}

            {innerDot && (
              <circle cx={innerDot[0]} cy={innerDot[1]} r={4.6} fill="#ffffff" stroke="#0f172a" strokeWidth={2} />
            )}

            {count > 0 &&
              elemCoords.map(([ex, ey], idx) => {
                const pos = count === 1 ? [60, 60] : [ex, ey];
                if (spec.elemShape === "dot" || !spec.elemShape) {
                  return (
                    <circle
                      key={idx}
                      cx={pos[0]}
                      cy={pos[1]}
                      r={5}
                      fill={toneFill(spec.elemTone ?? "black")}
                      stroke="#0f172a"
                      strokeWidth={1.6}
                    />
                  );
                }
                return renderMiniShape(pos[0], pos[1], spec.elemShape, spec.elemTone ?? "black", 5.5, String(idx));
              })}

            {lineCount > 0 &&
              Array.from({ length: lineCount }).map((_, idx) => (
                <line
                  key={idx}
                  x1={42}
                  y1={lineStartY + idx * 8}
                  x2={78}
                  y2={lineStartY + idx * 8}
                  stroke="#0f172a"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
              ))}
          </>
        );
      })()}

      {spec.kind === "clock-arrow" && (
        <>
          <circle cx={60} cy={60} r={42} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
          {Array.from({ length: 8 }).map((_, i) => {
            const rad = ((-90 + i * 45) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={(60 + 36 * Math.cos(rad)).toFixed(1)}
                y1={(60 + 36 * Math.sin(rad)).toFixed(1)}
                x2={(60 + 42 * Math.cos(rad)).toFixed(1)}
                y2={(60 + 42 * Math.sin(rad)).toFixed(1)}
                stroke="#94a3b8"
                strokeWidth={1.6}
              />
            );
          })}
          <g transform={`translate(60,60) rotate(${spec.deg})`} className="transition-transform duration-500">
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-28}
              stroke={spec.handColor === "red" ? "#dc2626" : spec.handColor === "blue" ? "#2563eb" : "#0f172a"}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
            <polygon
              points="0,-35 -6,-23 6,-23"
              fill={spec.handColor === "red" ? "#dc2626" : spec.handColor === "blue" ? "#2563eb" : "#0f172a"}
            />
          </g>
          <circle cx={60} cy={60} r={6} fill={toneFill(spec.centerTone ?? "black")} stroke="#0f172a" strokeWidth={2} />
        </>
      )}

      {spec.kind === "corner-dot" && (
        <>
          <rect x={14} y={14} width={92} height={92} rx={4} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
          {spec.centerShape && spec.centerShape !== "none" && (
            <g transform={`translate(60,60) rotate(${spec.centerRot ?? 0})`}>
              {renderMiniShape(0, 0, spec.centerShape, spec.centerTone ?? "white", 15, "center")}
            </g>
          )}
          {spec.corners.map((ci) => {
            const [cx, cy] = ([[26, 26], [94, 26], [94, 94], [26, 94]] as [number, number][])[ci] ?? [26, 26];
            return <circle key={ci} cx={cx} cy={cy} r={6.5} fill="#1e293b" />;
          })}
        </>
      )}

      {spec.kind === "pie" && (() => {
        const stepDeg = 360 / spec.denom;
        const shadedSet = new Set(spec.shaded);
        const blueSet = new Set(spec.shadedBlue ?? []);
        const greenSet = new Set(spec.shadedEmerald ?? []);
        return (
          <g transform={`translate(60,60) rotate(${spec.rotDeg ?? 0}) translate(-60,-60)`}>
            {Array.from({ length: spec.denom }).map((_, i) => {
              const a1 = ((-90 + i * stepDeg) * Math.PI) / 180;
              const a2 = ((-90 + (i + 1) * stepDeg) * Math.PI) / 180;
              const x1 = (60 + 44 * Math.cos(a1)).toFixed(2);
              const y1 = (60 + 44 * Math.sin(a1)).toFixed(2);
              const x2 = (60 + 44 * Math.cos(a2)).toFixed(2);
              const y2 = (60 + 44 * Math.sin(a2)).toFixed(2);
              const fill = blueSet.has(i)
                ? "#2563eb"
                : greenSet.has(i)
                ? "#059669"
                : shadedSet.has(i)
                ? "#1e293b"
                : "#ffffff";
              return (
                <path
                  key={i}
                  d={`M 60 60 L ${x1} ${y1} A 44 44 0 ${stepDeg > 180 ? 1 : 0} 1 ${x2} ${y2} Z`}
                  fill={fill}
                  stroke="#0f172a"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
              );
            })}
          </g>
        );
      })()}

      {spec.kind === "grid-3x3" && (
        <>
          {spec.cells.map((row, r) =>
            row.map((val, c) => {
              const fill =
                val === 1
                  ? "#1e293b"
                  : val === 2
                  ? "#2563eb"
                  : val === 3
                  ? "#059669"
                  : val === 4
                  ? "#e11d48"
                  : val === 5
                  ? "#cbd5e1"
                  : "#ffffff";
              const bHl = spec.cellBorders?.[r]?.[c] ?? null;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={15 + c * 30}
                  y={15 + r * 30}
                  width={30}
                  height={30}
                  fill={fill}
                  stroke={bHl ? highlightColor(bHl) : "#0f172a"}
                  strokeWidth={bHl ? 2.8 : 1.8}
                />
              );
            })
          )}
        </>
      )}

      {spec.kind === "line-combo" && (() => {
        const coords: Record<string, [number, number, number, number]> = {
          V: [60, 16, 60, 104],
          H: [16, 60, 104, 60],
          D1: [18, 18, 102, 102],
          D2: [102, 18, 18, 102],
          T: [24, 24, 96, 24],
          R: [96, 24, 96, 96],
          B: [24, 96, 96, 96],
          L: [24, 24, 24, 96],
        };
        return (
          <>
            {spec.frame === "square" && (
              <rect x={16} y={16} width={88} height={88} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
            )}
            {spec.frame === "circle" && (
              <circle cx={60} cy={60} r={44} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
            )}
            {spec.frame === "hex" && (
              <polygon points={polyAttr(regularPolyCoords(60, 60, 45, 6, -90))} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
            )}
            {spec.lines.map((code) => {
              const [x1, y1, x2, y2] = coords[code];
              const col = spec.lineColors?.[code] ? highlightColor(spec.lineColors[code]) : "#0f172a";
              return <line key={code} x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={3} strokeLinecap="round" />;
            })}
          </>
        );
      })()}

      {spec.kind === "split-flip" && (() => {
        const fill = toneFill(spec.tone);
        if (spec.shape === "circle") {
          if (spec.mode === "joined") {
            return (
              <>
                <path d="M 57 22 A 38 38 0 0 0 57 98 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
                <path d="M 63 22 A 38 38 0 0 1 63 98 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
              </>
            );
          }
          if (spec.mode === "sep") {
            return (
              <>
                <path d="M 48 22 A 38 38 0 0 0 48 98 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
                <path d="M 72 22 A 38 38 0 0 1 72 98 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
              </>
            );
          }
          if (spec.mode === "flipV") {
            return (
              <>
                <path d="M 22 57 A 38 38 0 0 0 98 57 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
                <path d="M 22 63 A 38 38 0 0 1 98 63 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
              </>
            );
          }
          return (
            <>
              <path d="M 22 22 A 38 38 0 0 1 22 98 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
              <path d="M 98 22 A 38 38 0 0 0 98 98 Z" fill={fill} stroke="#0f172a" strokeWidth={2} />
            </>
          );
        }
        if (spec.shape === "diamond") {
          if (spec.mode === "joined") {
            return (
              <>
                <polygon points="57,20 18,60 57,100" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
                <polygon points="63,20 102,60 63,100" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              </>
            );
          }
          if (spec.mode === "sep") {
            return (
              <>
                <polygon points="48,20 14,60 48,100" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
                <polygon points="72,20 106,60 72,100" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              </>
            );
          }
          if (spec.mode === "flipV") {
            return (
              <>
                <polygon points="20,56 60,20 100,56" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
                <polygon points="20,64 60,100 100,64" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              </>
            );
          }
          return (
            <>
              <polygon points="18,20 57,60 18,100" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              <polygon points="102,20 63,60 102,100" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
            </>
          );
        }
        if (spec.shape === "square") {
          if (spec.mode === "joined") {
            return (
              <>
                <rect x={22} y={24} width={35} height={72} fill={fill} stroke="#0f172a" strokeWidth={2} />
                <rect x={63} y={24} width={35} height={72} fill={fill} stroke="#0f172a" strokeWidth={2} />
              </>
            );
          }
          if (spec.mode === "sep") {
            return (
              <>
                <rect x={14} y={24} width={34} height={72} fill={fill} stroke="#0f172a" strokeWidth={2} />
                <rect x={72} y={24} width={34} height={72} fill={fill} stroke="#0f172a" strokeWidth={2} />
              </>
            );
          }
          if (spec.mode === "flipV") {
            return (
              <>
                <rect x={24} y={16} width={72} height={36} fill={fill} stroke="#0f172a" strokeWidth={2} />
                <rect x={24} y={68} width={72} height={36} fill={fill} stroke="#0f172a" strokeWidth={2} />
              </>
            );
          }
          return (
            <>
              <polygon points="16,24 54,40 54,80 16,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              <polygon points="104,24 66,40 66,80 104,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
            </>
          );
        }
        // triangle split
        if (spec.mode === "joined") {
          return (
            <>
              <polygon points="57,20 20,96 57,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              <polygon points="63,20 100,96 63,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
            </>
          );
        }
        if (spec.mode === "sep") {
          return (
            <>
              <polygon points="48,20 14,96 48,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              <polygon points="72,20 106,96 72,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
            </>
          );
        }
        if (spec.mode === "flipV") {
          return (
            <>
              <polygon points="57,96 20,22 57,22" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
              <polygon points="63,96 100,22 63,22" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
            </>
          );
        }
        return (
          <>
            <polygon points="16,20 55,96 16,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
            <polygon points="104,20 65,96 104,96" fill={fill} stroke="#0f172a" strokeWidth={2} strokeLinejoin="round" />
          </>
        );
      })()}

      {spec.kind === "dual-hands" && (
        <>
          <circle cx={60} cy={60} r={42} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
          {Array.from({ length: 8 }).map((_, i) => {
            const rad = ((-90 + i * 45) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={(60 + 36 * Math.cos(rad)).toFixed(1)}
                y1={(60 + 36 * Math.sin(rad)).toFixed(1)}
                x2={(60 + 42 * Math.cos(rad)).toFixed(1)}
                y2={(60 + 42 * Math.sin(rad)).toFixed(1)}
                stroke="#94a3b8"
                strokeWidth={1.6}
              />
            );
          })}
          <g transform={`translate(60,60) rotate(${spec.redDeg})`} className="transition-transform duration-500">
            <line x1={0} y1={0} x2={0} y2={-32} stroke="#dc2626" strokeWidth={2.6} strokeLinecap="round" />
            <polygon points="0,-37 -5,-26 5,-26" fill="#dc2626" />
          </g>
          <g transform={`translate(60,60) rotate(${spec.blackDeg})`} className="transition-transform duration-500">
            <line x1={0} y1={0} x2={0} y2={-22} stroke="#0f172a" strokeWidth={4} strokeLinecap="round" />
            <polygon points="0,-28 -6,-17 6,-17" fill="#0f172a" />
          </g>
          <circle cx={60} cy={60} r={4.5} fill="#0f172a" />
        </>
      )}

      {spec.kind === "perim-dot" && (() => {
        const perim: [number, number][] = [[0,0],[0,1],[0,2],[1,2],[2,2],[2,1],[2,0],[1,0]];
        const [pr, pc] = perim[spec.pos];
        return (
          <>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`${r}-${c}`} x={15 + c * 30} y={15 + r * 30} width={30} height={30} fill="#ffffff" stroke="#0f172a" strokeWidth={1.8} />
              ))
            )}
            <circle cx={60} cy={60} r={8.5} fill={toneFill(spec.centerTone)} stroke="#0f172a" strokeWidth={2.2} />
            <circle cx={15 + pc * 30 + 15} cy={15 + pr * 30 + 15} r={7} fill="#1e293b" />
          </>
        );
      })()}

      {spec.kind === "corner-arrow" && (() => {
        const pos = ([[28, 28], [92, 28], [92, 92], [28, 92]] as [number, number][])[spec.corner];
        return (
          <>
            <rect x={14} y={14} width={92} height={92} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
            <circle cx={pos[0]} cy={pos[1]} r={6.5} fill="#1e293b" />
            <g transform={`translate(60,60) rotate(${spec.deg})`} className="transition-transform duration-500">
              <line x1={0} y1={14} x2={0} y2={-14} stroke="#0f172a" strokeWidth={3.4} strokeLinecap="round" />
              <polygon points="0,-22 -7,-10 7,-10" fill="#0f172a" />
            </g>
          </>
        );
      })()}

      {spec.kind === "notch-dots" && (() => {
        const notchPoly = {
          T: "52,18 68,18 60,7",
          R: "102,52 102,68 113,60",
          B: "52,102 68,102 60,113",
          L: "18,52 18,68 7,60",
        }[spec.notch];
        const slots: [number, number][] = [[36, 36], [84, 36], [84, 84], [36, 84], [60, 60], [60, 36]];
        return (
          <>
            <rect x={18} y={18} width={84} height={84} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
            <polygon points={notchPoly} fill="#0f172a" />
            {slots.slice(0, spec.dots).map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={5.8} fill="#1e293b" />
            ))}
          </>
        );
      })()}

      {spec.kind === "struct-swap" && (() => {
        const angleFor = (n: number) => (n === 4 ? -45 : -90);
        const outerPts = regularPolyCoords(60, 60, 44, spec.outerSides, angleFor(spec.outerSides));
        const innerPts = regularPolyCoords(60, 60, 18, spec.innerSides, angleFor(spec.innerSides));
        const outsideMap = { TL: [16, 16], TR: [104, 16], BL: [16, 104], BR: [104, 104] };
        const insideMap =
          spec.outerSides === 3
            ? { TL: [47, 54], TR: [73, 54], BL: [37, 79], BR: [83, 79] }
            : { TL: [39, 41], TR: [81, 41], BL: [39, 79], BR: [81, 79] };
        const [dx, dy] = spec.dot.inside ? insideMap[spec.dot.pos] : outsideMap[spec.dot.pos];
        const [lx, ly] = spec.lines.inside ? insideMap[spec.lines.pos] : outsideMap[spec.lines.pos];
        const lineStroke = spec.lines.inside && spec.outerBlack ? "#ffffff" : "#0f172a";
        return (
          <>
            <polygon points={polyAttr(outerPts)} fill={spec.outerBlack ? "#1e293b" : "#ffffff"} stroke="#0f172a" strokeWidth={2} />
            <polygon points={polyAttr(innerPts)} fill={spec.innerBlack ? "#1e293b" : "#ffffff"} stroke="#0f172a" strokeWidth={1.8} />
            <circle
              cx={dx}
              cy={dy}
              r={4.2}
              fill="#0f172a"
              stroke={spec.dot.inside && spec.outerBlack ? "#ffffff" : "none"}
              strokeWidth={1.8}
            />
            <line x1={lx - 5} y1={ly - 2} x2={lx + 5} y2={ly - 2} stroke={lineStroke} strokeWidth={2} strokeLinecap="round" />
            <line x1={lx - 5} y1={ly + 2} x2={lx + 5} y2={ly + 2} stroke={lineStroke} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      })()}

      {spec.kind === "graph-5" && (() => {
        const verts = regularPolyCoords(60, 60, 42, 5, -90);
        return (
          <>
            {spec.fadeEdges?.map(([a, b], idx) => (
              <line key={`f-${idx}`} x1={verts[a][0]} y1={verts[a][1]} x2={verts[b][0]} y2={verts[b][1]} stroke="#94a3b8" strokeWidth={2} strokeOpacity={0.35} />
            ))}
            {spec.dashedEdges?.map(([a, b], idx) => (
              <line key={`d-${idx}`} x1={verts[a][0]} y1={verts[a][1]} x2={verts[b][0]} y2={verts[b][1]} stroke="#2563eb" strokeWidth={2.4} strokeDasharray="5 4" strokeLinecap="round" />
            ))}
            {spec.edges.map(([a, b], idx) => (
              <line key={`e-${idx}`} x1={verts[a][0]} y1={verts[a][1]} x2={verts[b][0]} y2={verts[b][1]} stroke="#0f172a" strokeWidth={2.4} strokeLinecap="round" />
            ))}
            {verts.map(([vx, vy], idx) => (
              <circle key={idx} cx={vx} cy={vy} r={5.5} fill="#1e293b" stroke="#ffffff" strokeWidth={1.5} />
            ))}
          </>
        );
      })()}

      {spec.kind === "dual-histogram" && (() => {
        const showR = spec.showRows ?? true;
        const showC = spec.showCols ?? true;
        const rowFill = spec.highlightPart === "rows" ? "#2563eb" : "#1e293b";
        const colFill = spec.highlightPart === "cols" ? "#059669" : "#1e293b";
        return (
          <>
            <line x1={16} y1={14} x2={16} y2={58} stroke="#0f172a" strokeWidth={2} />
            <text x={6} y={39} fontSize={9.5} fontWeight="800" fill={spec.highlightPart === "rows" ? "#2563eb" : "#64748b"}>B</text>
            {showR &&
              [18, 32, 46].map((ry, r) =>
                Array.from({ length: spec.rows[r] }).map((_, u) => (
                  <rect key={`r-${r}-${u}`} x={18 + u * 13} y={ry} width={11} height={10} rx={1.5} fill={rowFill} />
                ))
              )}
            <line x1={14} y1={64} x2={106} y2={64} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={60} y1={106} x2={106} y2={106} stroke="#0f172a" strokeWidth={2} />
            <text x={80} y={117} fontSize={9.5} fontWeight="800" fill={spec.highlightPart === "cols" ? "#059669" : "#64748b"}>K</text>
            {showC &&
              [64, 78, 92].map((cx, c) =>
                Array.from({ length: spec.cols[c] }).map((_, u) => (
                  <rect key={`c-${c}-${u}`} x={cx} y={104 - (u + 1) * 12} width={10} height={10} rx={1.5} fill={colFill} />
                ))
              )}
          </>
        );
      })()}

      {spec.kind === "orbital-2" && (() => {
        const rayCoords = [[37, 37, 20, 20], [83, 37, 100, 20], [83, 83, 100, 100], [37, 83, 20, 100]];
        const satCoords: [number, number][] = [[60, 20], [100, 60], [60, 100], [20, 60]];
        return (
          <>
            <circle cx={60} cy={60} r={40} fill="none" stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="3 3" />
            {spec.rays.map((on, i) => {
              if (!on) return null;
              const [x1, y1, x2, y2] = rayCoords[i];
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f172a" strokeWidth={2.4} strokeLinecap="round" />
                  <circle cx={x2} cy={y2} r={3.2} fill="#0f172a" />
                </g>
              );
            })}
            {[0, 1].map((r) =>
              [0, 1].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={42 + c * 18}
                  y={42 + r * 18}
                  width={18}
                  height={18}
                  fill={spec.grid[r][c] ? "#1e293b" : "#ffffff"}
                  stroke="#0f172a"
                  strokeWidth={1.8}
                />
              ))
            )}
            {satCoords.map(([sx, sy], i) => (
              <g key={i}>
                <circle cx={sx} cy={sy} r={9.5} fill="#ffffff" />
                {renderMiniShape(sx, sy, spec.sats[i].s, spec.sats[i].b ? "black" : "white", 6.2)}
              </g>
            ))}
          </>
        );
      })()}

      {spec.kind === "odometer" && (() => {
        const corners: [number, number][] = [[24, 24], [96, 24], [96, 96], [24, 96]];
        const [bx, by] = corners[spec.b];
        return (
          <>
            <rect x={12} y={12} width={96} height={96} rx={8} fill="#ffffff" stroke="#0f172a" strokeWidth={2} />
            <circle cx={60} cy={60} r={28} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.6} strokeDasharray="3 3" />
            <line x1={60} y1={27} x2={60} y2={33} stroke="#64748b" strokeWidth={2} />
            <line x1={60} y1={87} x2={60} y2={93} stroke="#64748b" strokeWidth={2} />
            <g transform={`translate(60,60) rotate(${spec.r ? 180 : 0})`} className="transition-transform duration-500">
              <line x1={0} y1={0} x2={0} y2={-29} stroke="#dc2626" strokeWidth={3.5} strokeLinecap="round" />
              <polygon points="0,-36 -6,-25 6,-25" fill="#dc2626" />
            </g>
            <circle cx={60} cy={60} r={10.5} fill={spec.c ? "#0f172a" : "#ffffff"} stroke="#0f172a" strokeWidth={2.4} />
            {corners.map(([gx, gy], idx) => (
              <circle key={idx} cx={gx} cy={gy} r={4} fill="none" stroke="#cbd5e1" strokeWidth={1.2} />
            ))}
            <circle cx={bx} cy={by} r={7.5} fill="#2563eb" stroke="#1e3a8a" strokeWidth={1.5} />
          </>
        );
      })()}

      {spec.kind === "ring-7" && (() => {
        const stepDeg = 360 / 7;
        return (
          <>
            {spec.bits.map((b, i) => {
              const a1 = ((-90 + i * stepDeg) * Math.PI) / 180;
              const a2 = ((-90 + (i + 1) * stepDeg) * Math.PI) / 180;
              const x1 = (60 + 44 * Math.cos(a1)).toFixed(2);
              const y1 = (60 + 44 * Math.sin(a1)).toFixed(2);
              const x2 = (60 + 44 * Math.cos(a2)).toFixed(2);
              const y2 = (60 + 44 * Math.sin(a2)).toFixed(2);
              return (
                <path
                  key={i}
                  d={`M 60 60 L ${x1} ${y1} A 44 44 0 0 1 ${x2} ${y2} Z`}
                  fill={b ? "#1e293b" : "#ffffff"}
                  stroke="#0f172a"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
              );
            })}
            <line x1={60} y1={12} x2={60} y2={22} stroke="#dc2626" strokeWidth={2.6} strokeLinecap="round" />
            {spec.showNums &&
              spec.bits.map((_, i) => {
                const am = ((-90 + (i + 0.5) * stepDeg) * Math.PI) / 180;
                return (
                  <text
                    key={i}
                    x={(60 + 52 * Math.cos(am)).toFixed(1)}
                    y={(60 + 52 * Math.sin(am) + 3).toFixed(1)}
                    textAnchor="middle"
                    fontSize={8.5}
                    fontWeight="700"
                    fill="#64748b"
                  >
                    {i + 1}
                  </text>
                );
              })}
          </>
        );
      })()}

      {spec.kind === "billiard" && (() => {
        const cell = 20;
        const startX = 10;
        const startY = 20;
        const cx = startX + spec.c * cell + cell / 2;
        const cy = startY + spec.r * cell + cell / 2;
        return (
          <>
            {Array.from({ length: spec.rows }).map((_, r) =>
              Array.from({ length: spec.cols }).map((__, c) => (
                <rect key={`${r}-${c}`} x={startX + c * cell} y={startY + r * cell} width={cell} height={cell} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />
              ))
            )}
            <rect x={startX} y={startY} width={spec.cols * cell} height={spec.rows * cell} fill="none" stroke="#0f172a" strokeWidth={2.5} />
            {spec.bounceWall === "T" && <line x1={startX} y1={startY} x2={startX + spec.cols * cell} y2={startY} stroke="#dc2626" strokeWidth={4} />}
            {spec.bounceWall === "B" && <line x1={startX} y1={startY + spec.rows * cell} x2={startX + spec.cols * cell} y2={startY + spec.rows * cell} stroke="#dc2626" strokeWidth={4} />}
            {spec.bounceWall === "L" && <line x1={startX} y1={startY} x2={startX} y2={startY + spec.rows * cell} stroke="#dc2626" strokeWidth={4} />}
            {spec.bounceWall === "R" && <line x1={startX + spec.cols * cell} y1={startY} x2={startX + spec.cols * cell} y2={startY + spec.rows * cell} stroke="#dc2626" strokeWidth={4} />}
            {spec.trail && spec.trail.length > 1 && (
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth={2}
                strokeDasharray="4 3"
                points={spec.trail.map(([tr, tc]) => `${startX + tc * cell + cell / 2},${startY + tr * cell + cell / 2}`).join(" ")}
              />
            )}
            {spec.shape === "circle" && <circle cx={cx} cy={cy} r={6.5} fill="#1e293b" />}
            {spec.shape === "square" && <rect x={cx - 6} y={cy - 6} width={12} height={12} fill="#1e293b" />}
            {spec.shape === "triangle" && <polygon points={`${cx},${cy - 7} ${cx + 7},${cy + 6} ${cx - 7},${cy + 6}`} fill="#1e293b" />}
          </>
        );
      })()}

      {spec.kind === "toroidal-3x3" && (() => {
        const start = 15;
        const cell = 30;
        const centerOf = ([r, c]: [number, number]) => [start + c * cell + cell / 2, start + r * cell + cell / 2];
        const [cxC, cyC] = centerOf(spec.circle);
        const [cxT, cyT] = centerOf(spec.tri);
        const [cxS, cyS] = centerOf(spec.sq);
        return (
          <>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`${r}-${c}`} x={start + c * cell} y={start + r * cell} width={cell} height={cell} fill="#ffffff" stroke="#0f172a" strokeWidth={1.8} />
              ))
            )}
            <circle cx={cxC} cy={cyC} r={8} fill="#1e293b" />
            <polygon points={`${cxT},${cyT - 8.5} ${cxT + 8.5},${cyT + 7} ${cxT - 8.5},${cyT + 7}`} fill="#dc2626" />
            <rect x={cxS - 7} y={cyS - 7} width={14} height={14} rx={1.5} fill="#2563eb" />
          </>
        );
      })()}

      {spec.kind === "clockwork" && (() => {
        const brackets = [
          "M 10,24 L 10,10 L 24,10",
          "M 96,10 L 110,10 L 110,24",
          "M 110,96 L 110,110 L 96,110",
          "M 24,110 L 10,110 L 10,96",
        ];
        const qPaths = [
          "M 60 60 L 60 46 A 14 14 0 0 1 74 60 Z",
          "M 60 60 L 74 60 A 14 14 0 0 1 60 74 Z",
          "M 60 60 L 60 74 A 14 14 0 0 1 46 60 Z",
          "M 60 60 L 46 60 A 14 14 0 0 1 60 46 Z",
        ];
        const midPts = regularPolyCoords(60, 60, 26, 4, -90);
        const outPts = regularPolyCoords(60, 60, 44, 8, -90);
        const [sx, sy] = midPts[spec.s1];
        const [cxPos, cyPos] = outPts[spec.c1];
        const [txPos, tyPos] = outPts[spec.t1];
        return (
          <>
            {brackets.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={i < spec.bars ? "#0f172a" : "#e2e8f0"} strokeWidth={i < spec.bars ? 3.2 : 1.5} strokeLinecap="round" strokeLinejoin="round" />
            ))}
            <circle cx={60} cy={60} r={44} fill="none" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="3 3" />
            <circle cx={60} cy={60} r={26} fill="none" stroke="#cbd5e1" strokeWidth={1.4} />
            {qPaths.map((d, i) => (
              <path key={i} d={d} fill={i === spec.q ? "#1e293b" : "#ffffff"} stroke="#0f172a" strokeWidth={1.6} />
            ))}
            <rect x={sx - 5} y={sy - 5} width={10} height={10} rx={1} fill="#2563eb" stroke="#ffffff" strokeWidth={1.2} />
            <circle cx={cxPos} cy={cyPos} r={6} fill="#0f172a" stroke="#ffffff" strokeWidth={1.2} />
            <polygon points={`${txPos},${tyPos - 6.5} ${txPos + 6.5},${tyPos + 5.5} ${txPos - 6.5},${tyPos + 5.5}`} fill="#dc2626" stroke="#ffffff" strokeWidth={1} />
          </>
        );
      })()}

      {spec.kind === "vector-2d" && (() => {
        const drawVec = (x1: number, y1: number, dx: number, dy: number, col: string, key: string) => {
          if (dx === 0 && dy === 0) return <circle key={key} cx={x1} cy={y1} r={6.5} fill={col} />;
          const mag = Math.hypot(dx, dy);
          const ux = dx / mag;
          const uy = -dy / mag;
          const len = 34;
          const tipX = x1 + ux * len;
          const tipY = y1 + uy * len;
          const ang = (Math.atan2(uy, ux) * 180) / Math.PI;
          return (
            <g key={key}>
              <line x1={x1} y1={y1} x2={x1 + ux * (len - 9)} y2={y1 + uy * (len - 9)} stroke={col} strokeWidth={3.8} strokeLinecap="round" />
              <polygon points="0,0 -12,-6 -9,0 -12,6" fill={col} transform={`translate(${tipX.toFixed(1)}, ${tipY.toFixed(1)}) rotate(${ang.toFixed(1)})`} />
            </g>
          );
        };
        return (
          <>
            <line x1={14} y1={60} x2={106} y2={60} stroke="#e2e8f0" strokeWidth={1.5} strokeDasharray="3 3" />
            <line x1={60} y1={14} x2={60} y2={106} stroke="#e2e8f0" strokeWidth={1.5} strokeDasharray="3 3" />
            {spec.vec2 ? (
              <>
                {drawVec(60, 60, spec.dx, spec.dy, "#2563eb", "v1")}
                {(() => {
                  const m1 = Math.hypot(spec.dx, spec.dy);
                  const tx = m1 ? 60 + (spec.dx / m1) * 34 : 60;
                  const ty = m1 ? 60 - (spec.dy / m1) * 34 : 60;
                  return drawVec(tx, ty, spec.vec2[0], spec.vec2[1], "#e11d48", "v2");
                })()}
              </>
            ) : spec.dx === 0 && spec.dy === 0 ? (
              <>
                <circle cx={60} cy={60} r={7.5} fill="#0f172a" />
                <circle cx={60} cy={60} r={14} fill="none" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="3 2" />
              </>
            ) : (
              <>
                {drawVec(60, 60, spec.dx, spec.dy, "#0f172a", "vmain")}
                <circle cx={60} cy={60} r={4} fill="#0f172a" />
              </>
            )}
          </>
        );
      })()}

      {spec.kind === "braid-s3" && (() => {
        const ys = [26, 60, 94];
        const colors = ["#2563eb", "#059669", "#dc2626"];
        if (spec.chainPerm) {
          return (
            <>
              {[0, 1, 2].map((i) => {
                const m = spec.perm[i];
                const out = spec.chainPerm![m];
                const hl = spec.highlightWire !== undefined && spec.highlightWire >= i;
                const col = hl ? colors[i] : "#94a3b8";
                const d1 = `M 16 ${ys[i]} C 36 ${ys[i]}, 40 ${ys[m]}, 60 ${ys[m]}`;
                const d2 = `M 60 ${ys[m]} C 80 ${ys[m]}, 84 ${ys[out]}, 104 ${ys[out]}`;
                return (
                  <g key={i}>
                    <path d={d1} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
                    <path d={d1} fill="none" stroke={col} strokeWidth={hl ? 3.2 : 2.2} strokeLinecap="round" />
                    <path d={d2} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
                    <path d={d2} fill="none" stroke={col} strokeWidth={hl ? 3.2 : 2.2} strokeLinecap="round" />
                  </g>
                );
              })}
              {[0, 1, 2].map((i) => (
                <g key={`dots-${i}`}>
                  <circle cx={16} cy={ys[i]} r={4.5} fill="#ffffff" stroke="#0f172a" strokeWidth={2} />
                  <circle cx={60} cy={ys[i]} r={4} fill="#cbd5e1" stroke="#0f172a" strokeWidth={1.6} />
                  <circle cx={104} cy={ys[i]} r={4.5} fill="#0f172a" />
                </g>
              ))}
            </>
          );
        }
        return (
          <>
            {[0, 1, 2].map((i) => {
              const d = `M 24 ${ys[i]} C 56 ${ys[i]}, 64 ${ys[spec.perm[i]]}, 96 ${ys[spec.perm[i]]}`;
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
                  <path d={d} fill="none" stroke="#1e293b" strokeWidth={3} strokeLinecap="round" />
                </g>
              );
            })}
            {[0, 1, 2].map((i) => (
              <g key={`d-${i}`}>
                <circle cx={24} cy={ys[i]} r={5.5} fill="#ffffff" stroke="#0f172a" strokeWidth={2.4} />
                <circle cx={96} cy={ys[i]} r={5.5} fill="#0f172a" stroke="#0f172a" strokeWidth={2.4} />
              </g>
            ))}
          </>
        );
      })()}

      {spec.kind === "xor-cell" && (() => {
        const rLine = spec.shape === "square" ? 44 : 41;
        const dDiag = spec.shape === "square" ? 44 : spec.shape === "hex" ? 34 : 30;
        const lineCoords = {
          V: [60, 60 - rLine, 60, 60 + rLine],
          H: [60 - rLine, 60, 60 + rLine, 60],
          D1: [60 - dDiag, 60 - dDiag, 60 + dDiag, 60 + dDiag],
          D2: [60 + dDiag, 60 - dDiag, 60 - dDiag, 60 + dDiag],
        };
        const dotPos: Record<string, [number, number]> = {
          T: [60, 26], R: [94, 60], B: [60, 94], L: [26, 60],
          TL: [36, 36], TR: [84, 36], BL: [36, 84], BR: [84, 84],
        };
        return (
          <>
            {spec.shape === "circle" && <circle cx={60} cy={60} r={44} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />}
            {spec.shape === "square" && <rect x={16} y={16} width={88} height={88} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />}
            {spec.shape === "hex" && <polygon points={polyAttr(regularPolyCoords(60, 60, 46, 6, -90))} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />}
            {spec.lines.map((code) => {
              const [x1, y1, x2, y2] = lineCoords[code];
              const col = spec.highlightLines?.[code] ? highlightColor(spec.highlightLines[code]) : "#0f172a";
              return <line key={code} x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={2.5} strokeLinecap="round" />;
            })}
            {spec.dots.map((d, idx) => {
              const [cx, cy] = dotPos[d.pos];
              const col = d.highlight ? highlightColor(d.highlight) : d.black ? "#1e293b" : "#ffffff";
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={5.5}
                  fill={d.black ? col : "#ffffff"}
                  stroke={d.highlight ? highlightColor(d.highlight) : "#0f172a"}
                  strokeWidth={2.2}
                />
              );
            })}
          </>
        );
      })()}

      {spec.kind === "hex-flower" && (() => {
        const inPts = regularPolyCoords(60, 60, 20, 6, -90);
        const outPts = regularPolyCoords(60, 60, 46, 6, -90);
        const fillFor = (v: number) => (v === 1 ? "#1e293b" : v === 2 ? "#059669" : v === 3 ? "#e11d48" : "#ffffff");
        return (
          <>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const j = (i + 1) % 6;
              return (
                <polygon
                  key={i}
                  points={polyAttr([inPts[i], outPts[i], outPts[j], inPts[j]])}
                  fill={fillFor(spec.bits[i + 1])}
                  stroke="#0f172a"
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
              );
            })}
            <polygon points={polyAttr(inPts)} fill={fillFor(spec.bits[0])} stroke="#0f172a" strokeWidth={1.8} strokeLinejoin="round" />
          </>
        );
      })()}

      {spec.kind === "mod3-grid" && (() => {
        const notchCoords = [
          [10, 10, 26, 10, 10, 26],
          [110, 10, 94, 10, 110, 26],
          [110, 110, 94, 110, 110, 94],
          [10, 110, 26, 110, 10, 94],
        ];
        const coords = [36, 60, 84];
        return (
          <>
            <rect x={16} y={16} width={88} height={88} rx={10} fill="#ffffff" stroke="#0f172a" strokeWidth={2.2} />
            {spec.notches.map((nv, i) => {
              if (!nv) return null;
              const n = notchCoords[i];
              const fill = nv === 2 ? "#059669" : nv === 3 ? "#e11d48" : "#0f172a";
              return <polygon key={i} points={`${n[0]},${n[1]} ${n[2]},${n[3]} ${n[4]},${n[5]}`} fill={fill} />;
            })}
            {spec.grid.map((row, r) =>
              row.map((val, c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={coords[c]}
                  cy={coords[r]}
                  r={val === 0 ? 4.5 : 6.5}
                  fill={val === 0 ? "#ffffff" : val === 1 ? "#1e293b" : "#dc2626"}
                  stroke={val === 0 ? "#cbd5e1" : "none"}
                  strokeWidth={1.4}
                />
              ))
            )}
          </>
        );
      })()}

      {frameRing}
    </svg>
  );
}

function TileFrame({
  spec,
  label,
  sizeClass = "w-24 h-24 sm:w-28 sm:h-28",
}: {
  spec: FiguralTileSpec | null;
  label?: string;
  sizeClass?: string;
}) {
  if (spec === null) {
    return (
      <div
        className={`${sizeClass} border-2 border-dashed border-brand-blue bg-blue-50 flex items-center justify-center relative shrink-0`}
      >
        {label && (
          <span className="absolute top-1 left-1.5 font-mono text-[10px] font-bold text-brand-blue">
            {label}
          </span>
        )}
        <span className="font-mono text-2xl sm:text-3xl font-black text-brand-blue">?</span>
      </div>
    );
  }
  return (
    <div
      className={`${sizeClass} border-2 border-black bg-white p-1.5 flex items-center justify-center relative shrink-0 shadow-[3px_3px_0_#10100f]`}
    >
      {label && (
        <span className="absolute top-1 left-1.5 font-mono text-[10px] font-bold text-neutral-500 bg-white/90 px-1 leading-tight">
          {label}
        </span>
      )}
      <FiguralTileSvg spec={spec} />
    </div>
  );
}

export function FiguralStimulusView({ stimulus }: { stimulus: FiguralStimulusSpec }) {
  if (stimulus.layout === "analogy") {
    const labels = stimulus.labels ?? ["P", "Q", "R", "?"];
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <TileFrame spec={stimulus.p} label={labels[0]} />
        <span className="font-mono text-xl font-black text-neutral-500">:</span>
        <TileFrame spec={stimulus.q} label={labels[1]} />
        <span className="font-mono text-xl font-black text-brand-blue px-1">::</span>
        <TileFrame spec={stimulus.r} label={labels[2]} />
        <span className="font-mono text-xl font-black text-neutral-500">:</span>
        <TileFrame spec={null} label={labels[3]} />
      </div>
    );
  }

  if (stimulus.layout === "analogy-stack") {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <TileFrame spec={stimulus.g1} label="g1" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
          <span className="font-mono text-xl font-black text-neutral-600">{stimulus.op}</span>
          <TileFrame spec={stimulus.g2} label="g2" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
          <span className="font-mono text-xl font-black text-neutral-600">=</span>
          <TileFrame spec={stimulus.g3} label="g3" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <TileFrame spec={stimulus.h1} label="h1" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
          <span className="font-mono text-xl font-black text-neutral-600">{stimulus.op}</span>
          <TileFrame spec={stimulus.h2} label="h2" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
          <span className="font-mono text-xl font-black text-neutral-600">=</span>
          <TileFrame spec={null} label="?" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
        </div>
      </div>
    );
  }

  if (stimulus.layout === "serial") {
    const dense = stimulus.frames.length >= 5;
    const size = dense ? "w-16 h-16 sm:w-22 sm:h-22" : "w-20 h-20 sm:w-24 sm:h-24";
    return (
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
        {stimulus.frames.map((frame, i) => (
          <div key={i} className="flex items-center gap-1.5 sm:gap-2">
            <TileFrame spec={frame} label={`${i + 1}`} sizeClass={size} />
            <span className="font-mono text-base sm:text-lg font-black text-neutral-500">→</span>
          </div>
        ))}
        <TileFrame spec={null} label={stimulus.askLabel ?? "?"} sizeClass={size} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
      {stimulus.cells.map((cell, idx) => (
        <TileFrame
          key={idx}
          spec={cell}
          sizeClass="w-20 h-20 sm:w-24 sm:h-24"
        />
      ))}
    </div>
  );
}

export function FiguralAnimPlayer({
  anim,
  autoPlay = true,
}: {
  anim: FiguralAnimationSpec;
  autoPlay?: boolean;
}) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const total = anim.frames.length;

  useEffect(() => {
    if (!playing || total <= 1) return;
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % total);
    }, 1650);
    return () => window.clearInterval(id);
  }, [playing, total]);

  const current = anim.frames[Math.min(step, total - 1)];

  return (
    <div className="border-2 border-black bg-white p-3 sm:p-4 space-y-3 shadow-[3px_3px_0_#10100f]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-2">
        <span className="font-mono text-xs font-black uppercase tracking-wider text-brand-blue">
          Animasi: {anim.title}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 border border-black bg-brand-blue text-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase hover:bg-brand-blue-hover cursor-pointer"
          >
            {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
            {playing ? "Jeda" : "Putar"}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            className="inline-flex items-center gap-1 border border-black bg-warm-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase hover:bg-neutral-200 cursor-pointer"
          >
            <RotateCcw className="size-3" /> Ulangi
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="bg-warm-white border border-black/20 p-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3 min-h-[124px]">
        {current.tiles.map((tile, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div className="w-22 h-22 sm:w-26 sm:h-26 border-2 border-black bg-white p-1.5 shadow-[2px_2px_0_#10100f]">
                <FiguralTileSvg spec={tile} />
              </div>
              {current.labels?.[idx] && (
                <span className="font-mono text-[10px] font-bold uppercase text-neutral-600">
                  {current.labels[idx]}
                </span>
              )}
            </div>
            {current.operators?.[idx] && (
              <span className="font-mono text-lg font-black text-neutral-600">
                {current.operators[idx]}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Step pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {anim.frames.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(idx);
            }}
            className={`px-2.5 py-0.5 border border-black font-mono text-[11px] font-bold transition-colors cursor-pointer ${
              idx === step ? "bg-black text-white" : "bg-white text-black hover:bg-neutral-100"
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {/* Caption */}
      <div className="border border-black bg-neutral-50 px-3 py-2 font-mono text-xs font-semibold text-neutral-800 text-center">
        {current.caption}
      </div>
    </div>
  );
}
