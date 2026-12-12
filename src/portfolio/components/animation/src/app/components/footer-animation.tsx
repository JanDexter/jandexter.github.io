import { useEffect, useRef, useCallback, useState } from "react";

const P = 2;
const W = 800;
const H = 130;
const ROAD_Y = 105;
const ROAD_H = 8;

// Full opacity colors for car + runners
const CAR_BODY = "rgb(70, 100, 160)";
const CAR_BODY_DARK = "rgb(50, 75, 130)";
const CAR_WINDOW = "rgb(140, 180, 220)";
const CAR_HEADLIGHT = "rgb(255, 240, 180)";
const CAR_TAILLIGHT = "rgb(200, 60, 60)";
const RUNNER1_SKIN = "rgb(190, 140, 100)";
const RUNNER1_SHIRT = "rgb(80, 140, 200)";
const RUNNER1_PANTS = "rgb(60, 60, 100)";
const RUNNER2_SKIN = "rgb(170, 120, 90)";
const RUNNER2_SHIRT = "rgb(200, 80, 80)";
const RUNNER2_PANTS = "rgb(70, 70, 70)";

// Taxi colors
const TAXI_BODY = "rgb(230, 190, 50)";
const TAXI_BODY_DARK = "rgb(190, 155, 35)";
const TAXI_STRIPE = "rgb(40, 40, 40)";

// Natural flicker helper — returns 0..1 intensity with organic variation
function flickerIntensity(frame: number, seed: number): number {
  const speed1 = 0.03 + seededRandom(seed * 17) * 0.02;
  const speed2 = 0.07 + seededRandom(seed * 23) * 0.04;
  const speed3 = 0.004 + seededRandom(seed * 37) * 0.003;
  // Combine multiple sine waves for organic feel
  const v = 
    Math.sin(frame * speed1 + seed * 50) * 0.3 +
    Math.sin(frame * speed2 + seed * 80) * 0.15 +
    Math.sin(frame * speed3 + seed * 120) * 0.4 +
    0.5;
  return Math.max(0.05, Math.min(1, v));
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, s = P, color = "#888") {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), s, s);
}

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color = "#888") {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

// ---- RUNNER ----
function drawRunner(
  ctx: CanvasRenderingContext2D,
  x: number,
  feetY: number,
  phase: number,
  skinC: string,
  shirtC: string,
  pantsC: string,
) {
  const t = phase * Math.PI * 2;
  const bounce = Math.abs(Math.sin(t)) * 2.5;
  const p = P;
  const figH = 14 * p;
  const y = feetY - figH - bounce;

  // Head
  const headX = x + p;
  for (let dx = 0; dx < 3; dx++)
    for (let dy = 0; dy < 3; dy++)
      px(ctx, headX + dx * p, y + dy * p, p, skinC);

  px(ctx, headX + p, y + 3 * p, p, skinC);

  const lean = 0.8;
  for (let i = 0; i < 5; i++) {
    px(ctx, x + p + lean * (i * 0.3), y + (4 + i) * p, p, shirtC);
    if (i < 3) px(ctx, x + 2 * p + lean * (i * 0.3), y + (4 + i) * p, p, shirtC);
  }

  const torsoBottomX = x + p + lean * 1.2;
  const torsoBottomY = y + 8 * p;
  const armSwing = Math.sin(t) * 4 * p;
  const armBaseY = y + 4 * p;
  const armBaseX = x + p;

  const la1x = armBaseX - p, la1y = armBaseY + p;
  const la2x = la1x + armSwing * 0.4, la2y = la1y + 2 * p;
  px(ctx, la1x, la1y, p, skinC);
  px(ctx, la2x, la2y, p, skinC);
  px(ctx, la2x + (armSwing > 0 ? p : -p) * 0.3, la2y + p, p, skinC);

  const ra1x = armBaseX + 3 * p, ra1y = armBaseY + p;
  const ra2x = ra1x - armSwing * 0.4, ra2y = ra1y + 2 * p;
  px(ctx, ra1x, ra1y, p, skinC);
  px(ctx, ra2x, ra2y, p, skinC);
  px(ctx, ra2x - (armSwing > 0 ? -p : p) * 0.3, ra2y + p, p, skinC);

  const legSwing = Math.sin(t);
  const kneeAngle = Math.max(0, -Math.sin(t + 0.5)) * 3 * p;
  const stepsL = 4;

  const lHipX = torsoBottomX - 0.5 * p;
  const lKneeX = lHipX + legSwing * 3 * p;
  const lKneeY = torsoBottomY + 3 * p;
  const lFootX = lKneeX - kneeAngle * 0.3;
  const lFootY = lKneeY + 3 * p - Math.max(0, -legSwing) * 2 * p;
  for (let i = 0; i <= stepsL; i++) {
    const frac = i / stepsL;
    px(ctx, lHipX + (lKneeX - lHipX) * frac, torsoBottomY + (lKneeY - torsoBottomY) * frac, p, pantsC);
  }
  for (let i = 0; i <= stepsL; i++) {
    const frac = i / stepsL;
    px(ctx, lKneeX + (lFootX - lKneeX) * frac, lKneeY + (lFootY - lKneeY) * frac, p, pantsC);
  }

  const rLegSwing = -legSwing;
  const rKneeAngle = Math.max(0, -Math.sin(t + 0.5 + Math.PI)) * 3 * p;
  const rHipX = torsoBottomX + 0.5 * p;
  const rKneeX = rHipX + rLegSwing * 3 * p;
  const rKneeY = torsoBottomY + 3 * p;
  const rFootX = rKneeX - rKneeAngle * 0.3;
  const rFootY = rKneeY + 3 * p - Math.max(0, -rLegSwing) * 2 * p;
  for (let i = 0; i <= stepsL; i++) {
    const frac = i / stepsL;
    px(ctx, rHipX + (rKneeX - rHipX) * frac, torsoBottomY + (rKneeY - torsoBottomY) * frac, p, pantsC);
  }
  for (let i = 0; i <= stepsL; i++) {
    const frac = i / stepsL;
    px(ctx, rKneeX + (rFootX - rKneeX) * frac, rKneeY + (rFootY - rKneeY) * frac, p, pantsC);
  }
}

// ---- SEDAN ----
function drawCar(ctx: CanvasRenderingContext2D, x: number, bottomY: number, wheelAngle: number, dark: boolean) {
  const p = P;
  const wheelR = 3 * p;
  const bodyBottom = bottomY - wheelR + p;
  const bodyH = 5 * p;
  const bodyTop = bodyBottom - bodyH;

  const totalLen = 30 * p;
  const cabinStart = 6 * p;
  const cabinEnd = 20 * p;
  const cabinW = cabinEnd - cabinStart;
  const cabinH = 5 * p;

  rect(ctx, x, bodyTop, totalLen, bodyH, CAR_BODY);
  rect(ctx, x + totalLen, bodyTop + 2 * p, 2 * p, 3 * p, CAR_BODY_DARK);
  rect(ctx, x - 2 * p, bodyTop + 2 * p, 2 * p, 3 * p, CAR_BODY_DARK);
  rect(ctx, x + cabinEnd, bodyTop - p, totalLen - cabinEnd + p, p, CAR_BODY);
  rect(ctx, x - p, bodyTop - p, cabinStart + p, p, CAR_BODY);
  rect(ctx, x + cabinStart, bodyTop - cabinH, cabinW, cabinH, CAR_BODY_DARK);
  rect(ctx, x + cabinStart + p, bodyTop - cabinH - p, cabinW - 2 * p, p, CAR_BODY_DARK);
  rect(ctx, x + cabinEnd - 2 * p, bodyTop - cabinH + p, 3 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart, bodyTop - cabinH + p, 3 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart + 4 * p, bodyTop - cabinH + p, 4 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart + 9 * p, bodyTop - cabinH + p, 4 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart + 8 * p, bodyTop - cabinH, p, cabinH, CAR_BODY_DARK);

  // Headlights — brighter in dark mode
  if (dark) {
    ctx.globalAlpha = 1;
    rect(ctx, x + totalLen, bodyTop + p, 2 * p, p, "#fff8cc");
    // Headlight beam — angled downward to illuminate road
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = "#ffeeaa";
    ctx.beginPath();
    ctx.moveTo(x + totalLen + 2 * p, bodyTop + p);
    ctx.lineTo(x + totalLen + 2 * p, bodyTop + 2 * p + p);
    ctx.lineTo(x + totalLen + 30 * p, ROAD_Y + ROAD_H);
    ctx.lineTo(x + totalLen + 18 * p, ROAD_Y + ROAD_H);
    ctx.closePath();
    ctx.fill();
    // Bright spot on road surface
    ctx.globalAlpha = 0.08;
    rect(ctx, x + totalLen + 14 * p, ROAD_Y, 20 * p, ROAD_H, "#ffeeaa");
    ctx.globalAlpha = 1;
  } else {
    rect(ctx, x + totalLen, bodyTop + p, 2 * p, p, CAR_HEADLIGHT);
  }

  rect(ctx, x - 2 * p, bodyTop + p, 2 * p, p, CAR_TAILLIGHT);
  rect(ctx, x + 14 * p, bodyTop, p, bodyH - p, CAR_BODY_DARK);
  rect(ctx, x + 2 * p, bodyBottom, 8 * p, p, CAR_BODY_DARK);
  rect(ctx, x + 20 * p, bodyBottom, 8 * p, p, CAR_BODY_DARK);

  drawWheel(ctx, x + 5 * p, bottomY, wheelAngle);
  drawWheel(ctx, x + 23 * p, bottomY, wheelAngle);
}

// ---- TAXI ----
function drawTaxi(ctx: CanvasRenderingContext2D, x: number, bottomY: number, wheelAngle: number, dark: boolean) {
  const p = P;
  const wheelR = 3 * p;
  const bodyBottom = bottomY - wheelR + p;
  const bodyH = 5 * p;
  const bodyTop = bodyBottom - bodyH;

  const totalLen = 28 * p;
  const cabinStart = 5 * p;
  const cabinEnd = 19 * p;
  const cabinW = cabinEnd - cabinStart;
  const cabinH = 5 * p;

  // Body
  rect(ctx, x, bodyTop, totalLen, bodyH, TAXI_BODY);
  rect(ctx, x + totalLen, bodyTop + 2 * p, 2 * p, 3 * p, TAXI_BODY_DARK);
  rect(ctx, x - 2 * p, bodyTop + 2 * p, 2 * p, 3 * p, TAXI_BODY_DARK);
  rect(ctx, x + cabinEnd, bodyTop - p, totalLen - cabinEnd + p, p, TAXI_BODY);
  rect(ctx, x - p, bodyTop - p, cabinStart + p, p, TAXI_BODY);

  // Cabin
  rect(ctx, x + cabinStart, bodyTop - cabinH, cabinW, cabinH, TAXI_BODY_DARK);
  rect(ctx, x + cabinStart + p, bodyTop - cabinH - p, cabinW - 2 * p, p, TAXI_BODY_DARK);

  // Windows
  rect(ctx, x + cabinEnd - 2 * p, bodyTop - cabinH + p, 3 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart, bodyTop - cabinH + p, 3 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart + 4 * p, bodyTop - cabinH + p, 4 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart + 9 * p, bodyTop - cabinH + p, 4 * p, cabinH - 2 * p, CAR_WINDOW);
  rect(ctx, x + cabinStart + 8 * p, bodyTop - cabinH, p, cabinH, TAXI_BODY_DARK);

  // Checker stripe along middle of body
  for (let i = 0; i < totalLen / p; i += 2) {
    px(ctx, x + i * p, bodyTop + 2 * p, p, TAXI_STRIPE);
  }

  // Taxi sign on roof
  rect(ctx, x + cabinStart + 5 * p, bodyTop - cabinH - 3 * p, 4 * p, 2 * p, "#fff");
  if (dark) {
    // Lit taxi sign
    ctx.globalAlpha = 0.4;
    rect(ctx, x + cabinStart + 4 * p, bodyTop - cabinH - 4 * p, 6 * p, 4 * p, "#ffe880");
    ctx.globalAlpha = 1;
  }

  // Headlights
  if (dark) {
    ctx.globalAlpha = 1;
    rect(ctx, x + totalLen, bodyTop + p, 2 * p, p, "#fff8cc");
    // Downward beam
    ctx.globalAlpha = 0.10;
    ctx.fillStyle = "#ffeeaa";
    ctx.beginPath();
    ctx.moveTo(x + totalLen + 2 * p, bodyTop + p);
    ctx.lineTo(x + totalLen + 2 * p, bodyTop + 2 * p + p);
    ctx.lineTo(x + totalLen + 28 * p, ROAD_Y + ROAD_H);
    ctx.lineTo(x + totalLen + 16 * p, ROAD_Y + ROAD_H);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.06;
    rect(ctx, x + totalLen + 12 * p, ROAD_Y, 18 * p, ROAD_H, "#ffeeaa");
    ctx.globalAlpha = 1;
  } else {
    rect(ctx, x + totalLen, bodyTop + p, 2 * p, p, CAR_HEADLIGHT);
  }

  // Taillight
  rect(ctx, x - 2 * p, bodyTop + p, 2 * p, p, CAR_TAILLIGHT);

  // Undercarriage
  rect(ctx, x + 2 * p, bodyBottom, 7 * p, p, TAXI_BODY_DARK);
  rect(ctx, x + 18 * p, bodyBottom, 7 * p, p, TAXI_BODY_DARK);

  drawWheel(ctx, x + 4 * p, bottomY, wheelAngle);
  drawWheel(ctx, x + 21 * p, bottomY, wheelAngle);
}

function drawWheel(ctx: CanvasRenderingContext2D, cx: number, bottomY: number, angle: number) {
  const p = P;
  const r = 3 * p;
  const ty = bottomY - 2 * r;

  rect(ctx, cx - r, ty, r * 2, r * 2, "#444");
  rect(ctx, cx - r + p, ty - p, r * 2 - 2 * p, p, "#444");
  rect(ctx, cx - r + p, ty + r * 2, r * 2 - 2 * p, p, "#444");
  const hubSize = 2 * p;
  rect(ctx, cx - hubSize / 2, ty + r - hubSize / 2, hubSize, hubSize, "#aaa");

  for (let i = 0; i < 4; i++) {
    const a = angle + (i * Math.PI) / 2;
    const sx = Math.cos(a) * (r - p);
    const sy = Math.sin(a) * (r - p);
    px(ctx, cx + sx - p / 2, ty + r + sy - p / 2, p, "#666");
  }
}

interface Smoke {
  x: number; y: number; life: number; maxLife: number;
  vx: number; vy: number; size: number;
}

// ---- STREETLIGHT ----
function drawStreetlight(ctx: CanvasRenderingContext2D, x: number, groundY: number, dark: boolean, frame: number, seed: number) {
  const p = P;
  rect(ctx, x, groundY - 30 * p, p, 30 * p, "#666");
  rect(ctx, x, groundY - 30 * p, 6 * p, p, "#666");

  if (dark) {
    // Random: some lights flicker, some are on, some off
    const lightState = seededRandom(seed * 31);
    if (lightState < 0.08) {
      // 8% permanently off
      rect(ctx, x + 4 * p, groundY - 29 * p, 3 * p, 2 * p, "#555");
    } else if (lightState < 0.35) {
      // 27% flickering with natural intensity
      const intensity = flickerIntensity(frame, seed);
      ctx.globalAlpha = intensity;
      rect(ctx, x + 4 * p, groundY - 29 * p, 3 * p, 2 * p, "#ffe880");
      // Glow cone scales with intensity
      ctx.globalAlpha = 0.2 * intensity;
      ctx.fillStyle = "#ffeeaa";
      ctx.beginPath();
      ctx.moveTo(x + 5.5 * p, groundY - 27 * p);
      ctx.lineTo(x + 5.5 * p - 9 * p, groundY);
      ctx.lineTo(x + 5.5 * p + 9 * p, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      // Steady on
      rect(ctx, x + 4 * p, groundY - 29 * p, 3 * p, 2 * p, "#ffe880");
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = "#ffeeaa";
      ctx.beginPath();
      ctx.moveTo(x + 5.5 * p, groundY - 27 * p);
      ctx.lineTo(x + 5.5 * p - 9 * p, groundY);
      ctx.lineTo(x + 5.5 * p + 9 * p, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  } else {
    // Light mode — some streetlights flicker too
    const lightState = seededRandom(seed * 31 + 7);
    if (lightState < 0.2) {
      // 20% flicker with natural intensity
      const intensity = flickerIntensity(frame, seed + 7);
      ctx.globalAlpha = 0.4 + intensity * 0.6;
      rect(ctx, x + 4 * p, groundY - 29 * p, 3 * p, 2 * p, "#bba870");
      ctx.globalAlpha = 0.08 * intensity;
      ctx.fillStyle = "#ffeeaa";
      ctx.beginPath();
      ctx.moveTo(x + 5.5 * p, groundY - 27 * p);
      ctx.lineTo(x + 5.5 * p - 7 * p, groundY);
      ctx.lineTo(x + 5.5 * p + 7 * p, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      rect(ctx, x + 4 * p, groundY - 29 * p, 3 * p, 2 * p, "#bba870");
      ctx.globalAlpha = 0.08;
      ctx.fillStyle = "#ffeeaa";
      ctx.beginPath();
      ctx.moveTo(x + 5.5 * p, groundY - 27 * p);
      ctx.lineTo(x + 5.5 * p - 7 * p, groundY);
      ctx.lineTo(x + 5.5 * p + 7 * p, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
}

// ---- SCENERY ----
function drawTree(ctx: CanvasRenderingContext2D, x: number, groundY: number, variant: number, dark: boolean) {
  const p = P;
  const h = Math.floor(variant * 4 + 4);

  const trunkC = dark ? "#6a5a40" : "#8a7a60";
  for (let i = 0; i < h; i++) {
    px(ctx, x + p, groundY - i * p, p, trunkC);
    px(ctx, x + 2 * p, groundY - i * p, p, trunkC);
  }

  const canopyY = groundY - h * p;
  const size = Math.floor(variant * 3 + 3);
  const leafC = dark ? "rgba(60,100,50,0.6)" : "rgba(100,150,90,0.5)";
  for (let dy = 0; dy < size; dy++) {
    const rowW = size * 2 - dy;
    for (let dx = -Math.floor(rowW / 2); dx <= Math.floor(rowW / 2); dx++) {
      px(ctx, x + dx * p, canopyY - dy * p, p, leafC);
    }
  }
}

// ---- PARK ----
function drawPark(ctx: CanvasRenderingContext2D, x: number, groundY: number, seed: number, dark: boolean) {
  const p = P;
  const parkW = Math.floor(seededRandom(seed) * 6 + 8);

  // Grass area
  const grassC = dark ? "rgba(40,80,35,0.5)" : "rgba(90,140,80,0.4)";
  rect(ctx, x, groundY - 2 * p, parkW * p, 2 * p, grassC);

  // Fence posts
  const fenceC = dark ? "#555" : "#999";
  for (let i = 0; i <= parkW; i += 2) {
    rect(ctx, x + i * p, groundY - 4 * p, p, 4 * p, fenceC);
  }
  // Fence rail
  rect(ctx, x, groundY - 3 * p, parkW * p, p, fenceC);

  // Park trees (2-3 small round ones)
  const numTrees = Math.floor(seededRandom(seed + 5) * 2) + 2;
  for (let t = 0; t < numTrees; t++) {
    const tx = x + Math.floor(seededRandom(seed + t * 11 + 20) * (parkW - 2) + 1) * p;
    const treeH = Math.floor(seededRandom(seed + t * 7 + 30) * 3 + 3);
    const trunkC = dark ? "#5a4a30" : "#7a6a50";
    for (let i = 0; i < treeH; i++) {
      px(ctx, tx, groundY - (i + 2) * p, p, trunkC);
    }
    // Round canopy
    const canopyY = groundY - (treeH + 2) * p;
    const leafC = dark ? "rgba(50,90,40,0.7)" : "rgba(80,130,70,0.5)";
    const cr = Math.floor(seededRandom(seed + t * 13) * 2 + 2);
    for (let dy = -cr; dy <= cr; dy++) {
      for (let dx = -cr; dx <= cr; dx++) {
        if (dx * dx + dy * dy <= cr * cr + 1) {
          px(ctx, tx + dx * p, canopyY + dy * p, p, leafC);
        }
      }
    }
  }

  // Optional bench
  if (seededRandom(seed + 44) > 0.5) {
    const bx = x + Math.floor(parkW / 2) * p;
    const benchC = dark ? "#6a5a3a" : "#a08060";
    rect(ctx, bx, groundY - 3 * p, 3 * p, p, benchC);
    px(ctx, bx, groundY - 2 * p, p, benchC);
    px(ctx, bx + 2 * p, groundY - 2 * p, p, benchC);
  }
}

// ---- DISTANT SKYLINE ----
function drawSkyline(ctx: CanvasRenderingContext2D, offset: number, dark: boolean, frame: number) {
  const p = P;
  const skylineY = ROAD_Y; // buildings sit on road line
  const chunkW = 120;
  const startChunk = Math.floor((offset - 20) / chunkW);
  const endChunk = Math.floor((offset + W + 20) / chunkW);

  for (let ci = startChunk; ci <= endChunk; ci++) {
    // Generate 3-5 distant buildings per chunk
    const count = Math.floor(seededRandom(ci * 71 + 3) * 3) + 3;
    for (let i = 0; i < count; i++) {
      const localX = seededRandom(ci * 71 + i * 19) * chunkW;
      const screenX = ci * chunkW + localX - offset;
      if (screenX < -30 || screenX > W + 30) continue;

      const w = Math.floor(seededRandom(ci * 71 + i * 23 + 1) * 4 + 3);
      const h = Math.floor(seededRandom(ci * 71 + i * 23 + 2) * 20 + 10);
      const y = skylineY - h * p;

      // Very faint silhouette colors
      const wallC = dark ? "rgba(30,30,45,0.4)" : "rgba(180,180,190,0.3)";
      rect(ctx, screenX, y, w * p, h * p, wallC);

      // Tiny windows for tall buildings
      if (dark && h > 12) {
        for (let wy = 1; wy < h - 1; wy += 3) {
          for (let wx = 1; wx < w - 1; wx += 2) {
            const winSeed = seededRandom(ci * 71 + i * 23 + wy * 10 + wx);
            if (winSeed > 0.5) {
              ctx.globalAlpha = 0.15 + winSeed * 0.15;
              px(ctx, screenX + wx * p, y + wy * p, p, "#ffe880");
              ctx.globalAlpha = 1;
            }
          }
        }
      }

      // Antenna on some
      if (seededRandom(ci * 71 + i * 31) > 0.6) {
        rect(ctx, screenX + Math.floor(w / 2) * p, y - 3 * p, p, 3 * p, dark ? "rgba(40,40,55,0.4)" : "rgba(170,170,180,0.3)");
        if (dark && Math.sin(frame * 0.06 + ci * 10 + i) > 0.5) {
          ctx.globalAlpha = 0.3;
          px(ctx, screenX + Math.floor(w / 2) * p, y - 4 * p, p, "#ff3333");
          ctx.globalAlpha = 1;
        }
      }
    }
  }
}

function drawBuilding(ctx: CanvasRenderingContext2D, x: number, groundY: number, seed: number, dark: boolean, frame: number) {
  const p = P;
  const w = Math.floor(seededRandom(seed) * 8 + 5);
  const h = Math.floor(seededRandom(seed + 1) * 15 + 8);
  const y = groundY - h * p;

  const wallC = dark ? "#3a3a4a" : "#aaa";
  const edgeC = dark ? "#2a2a3a" : "#888";
  rect(ctx, x, y, w * p, h * p, wallC);
  rect(ctx, x + (w - 1) * p, y, p, h * p, edgeC);

  // Windows — more lit in dark mode, with random flickering
  for (let wy = 1; wy < h - 1; wy += 2) {
    for (let wx = 1; wx < w - 1; wx += 2) {
      const baseSeed = seed + wy * 10 + wx;
      const r = seededRandom(baseSeed);

      if (dark) {
        // 75% on, 10% flickering, 15% off
        if (r < 0.15) {
          px(ctx, x + wx * p, y + wy * p, p, "#222230");
        } else if (r < 0.25) {
          // flickering
          const flicker = flickerIntensity(frame, baseSeed);
          ctx.globalAlpha = 0.2 + flicker * 0.8;
          px(ctx, x + wx * p, y + wy * p, p, "#ffe880");
          ctx.globalAlpha = 1;
        } else {
          // Warm lit window with slight color variation
          const warmth = seededRandom(baseSeed + 99);
          const color = warmth > 0.5 ? "#ffe880" : "#ffd060";
          px(ctx, x + wx * p, y + wy * p, p, color);
        }
      } else {
        // Light mode: mostly reflective, some dark
        const lit = r > 0.4;
        px(ctx, x + wx * p, y + wy * p, p, lit ? "rgba(180,210,240,0.5)" : "rgba(80,80,100,0.3)");
      }
    }
  }

  if (seededRandom(seed + 99) > 0.4) {
    rect(ctx, x + p, y - p, (w - 2) * p, p, edgeC);
    if (seededRandom(seed + 77) > 0.5) {
      rect(ctx, x + Math.floor(w / 2) * p, y - 4 * p, p, 3 * p, edgeC);
      // Blinking antenna light in dark mode
      if (dark && Math.sin(frame * 0.08 + seed) > 0.3) {
        px(ctx, x + Math.floor(w / 2) * p, y - 5 * p, p, "#ff3333");
      }
    }
  }
}

function drawHouse(ctx: CanvasRenderingContext2D, x: number, groundY: number, seed: number, dark: boolean, frame: number) {
  const p = P;
  const w = Math.floor(seededRandom(seed) * 3 + 5);
  const h = Math.floor(seededRandom(seed + 1) * 2 + 4);
  const y = groundY - h * p;

  const wallC = dark ? "#3a3a4a" : "#aaa";
  rect(ctx, x, y, w * p, h * p, wallC);

  const roofC = dark ? "rgba(120,60,40,0.6)" : "rgba(160,90,70,0.5)";
  for (let r = 0; r < 3; r++) {
    const roofW = w - r;
    rect(ctx, x + Math.floor(r * p * 0.5), y - (r + 1) * p, roofW * p, p, roofC);
  }

  rect(ctx, x + Math.floor(w / 2) * p, groundY - 3 * p, p * 2, 3 * p, dark ? "#2a2a3a" : "#888");

  if (w > 4) {
    if (dark) {
      const winSeed = seededRandom(seed + 55);
      if (winSeed < 0.15) {
        px(ctx, x + p, y + p, p * 2, "#222230");
      } else if (winSeed < 0.3) {
        const flicker = flickerIntensity(frame, seed + 55);
        ctx.globalAlpha = 0.3 + flicker * 0.7;
        px(ctx, x + p, y + p, p * 2, "#ffe880");
        ctx.globalAlpha = 1;
      } else {
        px(ctx, x + p, y + p, p * 2, "#ffe070");
      }
    } else {
      px(ctx, x + p, y + p, p * 2, "rgba(180,210,240,0.5)");
    }
  }
}

function getSceneryAtChunk(chunkIndex: number): Array<{ type: string; localX: number; seed: number }> {
  const items: Array<{ type: string; localX: number; seed: number }> = [];
  const chunkWidth = 80;
  const density = 5;

  for (let i = 0; i < density; i++) {
    const s = seededRandom(chunkIndex * 100 + i * 7);
    const localX = s * chunkWidth;
    const type = seededRandom(chunkIndex * 100 + i * 13 + 3);

    if (type < 0.15) {
      items.push({ type: "tree", localX, seed: chunkIndex * 100 + i });
    } else if (type < 0.6) {
      items.push({ type: "building", localX, seed: chunkIndex * 100 + i });
    } else if (type < 0.8) {
      items.push({ type: "house", localX, seed: chunkIndex * 100 + i });
    } else if (type < 0.92) {
      items.push({ type: "park", localX, seed: chunkIndex * 100 + i });
    }
  }
  return items;
}

export function FooterAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dark, setDark] = useState(false);
  const darkRef = useRef(dark);
  const stateRef = useRef({
    frame: 0,
    smokes: [] as Smoke[],
    lastSmokeFrame: 0,
  });

  // Detect dark mode
  useEffect(() => {
    const check = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setDark(isDark);
      darkRef.current = isDark;
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = darkRef.current;
    const state = stateRef.current;
    state.frame++;
    const f = state.frame;

    ctx.clearRect(0, 0, W, H);

    const speed = 1.5;
    const worldOffset = f * speed;

    // Distant skyline (slowest parallax, drawn first)
    const skylineParallax = 0.1;
    const skylineOffset = worldOffset * skylineParallax;
    drawSkyline(ctx, skylineOffset, isDark, f);

    const bgParallax = 0.3;
    const bgOffset = worldOffset * bgParallax;
    const chunkWidth = 80;

    const startChunk = Math.floor((bgOffset - 60) / chunkWidth);
    const endChunk = Math.floor((bgOffset + W + 60) / chunkWidth);

    for (let ci = startChunk; ci <= endChunk; ci++) {
      const items = getSceneryAtChunk(ci);
      for (const item of items) {
        const screenX = ci * chunkWidth + item.localX - bgOffset;
        if (screenX < -50 || screenX > W + 50) continue;

        if (item.type === "tree") {
          drawTree(ctx, screenX, ROAD_Y, seededRandom(item.seed + 50), isDark);
        } else if (item.type === "building") {
          drawBuilding(ctx, screenX, ROAD_Y, item.seed, isDark, f);
        } else if (item.type === "house") {
          drawHouse(ctx, screenX, ROAD_Y, item.seed, isDark, f);
        } else if (item.type === "park") {
          drawPark(ctx, screenX, ROAD_Y, item.seed, isDark);
        }
      }
    }

    // Streetlights
    const lightSpacing = 200;
    const lightOffset = worldOffset * bgParallax;
    const firstLight = Math.floor((lightOffset - 50) / lightSpacing);
    const lastLight = Math.floor((lightOffset + W + 50) / lightSpacing);
    for (let li = firstLight; li <= lastLight; li++) {
      const lx = li * lightSpacing - lightOffset;
      if (lx > -20 && lx < W + 20) {
        drawStreetlight(ctx, lx, ROAD_Y, isDark, f, li);
      }
    }

    // Road
    rect(ctx, 0, ROAD_Y, W, ROAD_H, isDark ? "#2a2a2a" : "#555");
    rect(ctx, 0, ROAD_Y, W, P, isDark ? "#444" : "#888");
    rect(ctx, 0, ROAD_Y + ROAD_H, W, P, isDark ? "#222" : "#666");

    // Center dashes
    const dashLen = 10, gapLen = 8, totalDash = dashLen + gapLen;
    const lineY = ROAD_Y + Math.floor(ROAD_H / 2);
    const dashC = isDark ? "rgba(200,200,200,0.15)" : "rgba(200,200,200,0.3)";
    for (let dx = -(worldOffset % totalDash); dx < W; dx += totalDash) {
      rect(ctx, dx, lineY, dashLen, P, dashC);
    }

    // Car — subtle drift using combined slow sine waves
    const carDrift = Math.sin(f * 0.002) * 6 + Math.sin(f * 0.0007) * 4;
    const carX = W * 0.55 + carDrift;
    const carBounce = Math.sin(f * 0.15) * 0.3;
    const carBottomY = ROAD_Y + ROAD_H - P + carBounce;
    drawCar(ctx, carX, carBottomY, f * 0.3, isDark);

    // Taxi (in front of the sedan) — slightly different drift rhythm
    const taxiDrift = Math.sin(f * 0.0015 + 1.5) * 5 + Math.sin(f * 0.0005 + 3) * 3;
    const taxiX = W * 0.72 + taxiDrift;
    const taxiBounce = Math.sin(f * 0.15 + 1) * 0.3;
    const taxiBottomY = ROAD_Y + ROAD_H - P + taxiBounce;
    drawTaxi(ctx, taxiX, taxiBottomY, f * 0.32, isDark);

    // Smoke
    if (f - state.lastSmokeFrame > 10 + Math.random() * 15) {
      state.lastSmokeFrame = f;
      const numPuffs = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < numPuffs; i++) {
        state.smokes.push({
          x: carX - 3 * P + Math.random() * 4,
          y: carBottomY - 8 * P + Math.random() * 4,
          life: 0,
          maxLife: 35 + Math.random() * 25,
          vx: -0.7 - Math.random() * 0.5,
          vy: -0.2 - Math.random() * 0.4,
          size: P * (1 + Math.random() * 0.5),
        });
      }
    }

    state.smokes = state.smokes.filter((s) => s.life < s.maxLife);
    for (const s of state.smokes) {
      s.life++;
      s.x += s.vx;
      s.y += s.vy;
      s.vy -= 0.008;
      s.size += 0.06;
      const alpha = (1 - s.life / s.maxLife) * 0.5;
      const gray = isDark ? Math.floor(100 + 30 * (1 - alpha)) : Math.floor(170 + 50 * (1 - alpha));
      ctx.globalAlpha = alpha;
      px(ctx, s.x, s.y, Math.round(s.size), `rgb(${gray},${gray},${gray})`);
    }
    ctx.globalAlpha = 1;

    // Runners
    const runPhase1 = (f * 0.04) % 1;
    const runPhase2 = (f * 0.04 + 0.5) % 1;
    const feetY = ROAD_Y + ROAD_H - P;

    const r1x = W * 0.30 + Math.sin(f * 0.002) * 5 + Math.sin(f * 0.0006) * 3;
    drawRunner(ctx, r1x, feetY, runPhase1, RUNNER1_SKIN, RUNNER1_SHIRT, RUNNER1_PANTS);

    const r2x = W * 0.27 + Math.sin(f * 0.002 + 0.8) * 4 + Math.sin(f * 0.0008) * 3;
    drawRunner(ctx, r2x, feetY, runPhase2, RUNNER2_SKIN, RUNNER2_SHIRT, RUNNER2_PANTS);

    return requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const id = draw();
    return () => { if (id) cancelAnimationFrame(id); };
  }, [draw]);

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <footer className="w-full py-8 flex flex-col items-center gap-4 opacity-70">
      <button
        onClick={toggleDark}
        className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        style={{ fontSize: "10px", fontFamily: "monospace", letterSpacing: "0.1em" }}
      >
        {dark ? "☀ light" : "☾ dark"}
      </button>
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="max-w-full"
        style={{ imageRendering: "pixelated" }}
      />
      <p
        className="text-gray-400 tracking-[0.25em]"
        style={{ fontFamily: "monospace", fontSize: "11px" }}
      >
        let's waste time, chasing cars.
      </p>
    </footer>
  );
}