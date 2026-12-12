import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { WEDDING_CONFIG } from '../data/weddingData';

interface EnvelopeIntroProps {
  onOpenStart?: () => void;
  onOpened: () => void;
}

type IntroPhase = 'closed' | 'opening' | 'card_shown' | 'closing';

interface AnimationState {
  sealOpacity: number;
  flapAngle: number;
  cardY: number;
  cardZ: number;
  cardScale: number;
  cardOpacity: number;
  envelopeY: number;
  envelopeOpacity: number;
}

/** Generate subtle cotton-paper grain texture */
function createCottonPaperTexture(baseHex: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);

    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const grain = (Math.random() - 0.5) * 9;
      data[i] = Math.max(0, Math.min(255, data[i] + grain));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + grain));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + grain));
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Create warm botanical rose-gold & eucalyptus liner texture for the open envelope interior */
function createBotanicalLinerTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 384;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#F8EFE9';
    ctx.fillRect(0, 0, width, height);

    // Subtle botanical eucalyptus & rose-gold sprigs pattern inside liner
    ctx.strokeStyle = 'rgba(158, 78, 88, 0.26)';
    ctx.fillStyle = 'rgba(125, 142, 108, 0.2)';
    ctx.lineWidth = 1.6;

    const drawSprig = (cx: number, cy: number, angle: number, scale: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.quadraticCurveTo(4, 0, 0, -34);
      ctx.stroke();

      const pairs = [-20, -4, 12];
      pairs.forEach((y, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.ellipse(dir * 9, y, 8, 3.5, dir * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(-dir * 9, y - 5, 8, 3.5, -dir * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.restore();
    };

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const offsetX = row % 2 === 0 ? 0 : 48;
        drawSprig(col * 112 + offsetX + 24, row * 102 + 36, (row + col) * 0.35, 0.72);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Render dusty blush-rose lower pocket face with subtle "For You & Yours" calligraphy */
function createSlatePocketTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 700;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#EED3D2';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 2200; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(59,35,40,0.025)' : 'rgba(255,255,255,0.28)';
      ctx.fillRect(x, y, 2, 2);
    }

    ctx.fillStyle = '#5C3840';
    ctx.font = 'italic 400 42px "Cormorant Garamond", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('For You & Yours', width / 2, height * 0.81);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Render tactile cotton-paper grain texture for layered paper-cut mats */
function createPaperLayerTexture(
  baseHex: string,
  options?: { innerShadow?: boolean; hairlineColor?: string }
): THREE.CanvasTexture {
  const width = 512;
  const height = 360;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, width, height);

    // Subtle cotton fiber speckles
    for (let i = 0; i < 3600; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(44,43,41,0.032)' : 'rgba(255,255,255,0.22)';
      ctx.fillRect(x, y, 1.5, 1.5);
    }

    if (options?.innerShadow) {
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        width * 0.24,
        width / 2,
        height / 2,
        width * 0.62
      );
      grad.addColorStop(0, 'rgba(255,255,255,0.06)');
      grad.addColorStop(1, 'rgba(44,43,41,0.08)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    if (options?.hairlineColor) {
      ctx.strokeStyle = options.hairlineColor;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(20, 20, width - 40, height - 40);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Render the printed cotton-paper invitation card inside the 3D paper-cut arch window */
function createInvitationCardTexture(): THREE.CanvasTexture {
  const width = 1280;
  const height = 880;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FBF5F1';
    ctx.fillRect(0, 0, width, height);

    // Subtle warm paper-cut inner edge vignette for recessed depth
    const vignette = ctx.createRadialGradient(
      width / 2,
      height / 2,
      width * 0.16,
      width / 2,
      height / 2,
      width * 0.52
    );
    vignette.addColorStop(0, 'rgba(255,251,248,0.34)');
    vignette.addColorStop(0.68, 'rgba(251,245,241,0)');
    vignette.addColorStop(1, 'rgba(92,52,60,0.16)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

    // Cotton paper fiber texture
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(59,35,40,0.025)' : 'rgba(255,255,255,0.26)';
      ctx.fillRect(x, y, 2, 2);
    }

    // Fine debossed inner arch hairline framing the typography inside the cut-out window
    ctx.save();
    ctx.strokeStyle = 'rgba(158, 78, 88, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(228, 178);
    ctx.quadraticCurveTo(width / 2, 128, width - 228, 178);
    ctx.lineTo(width - 196, 224);
    ctx.lineTo(width - 196, height - 224);
    ctx.lineTo(width - 228, height - 178);
    ctx.quadraticCurveTo(width / 2, height - 128, 228, height - 178);
    ctx.lineTo(196, height - 224);
    ctx.lineTo(196, 224);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Small rosewood-gold accent medallions centered behind the 4 corner piercings of Layer 4
    const cornerDots: Array<[number, number]> = [
      [91, 92],
      [width - 91, 92],
      [91, height - 92],
      [width - 91, height - 92],
    ];
    cornerDots.forEach(([cx, cy]) => {
      ctx.fillStyle = '#9E4E58';
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#DFB495';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Small top rosewood sprig motif
    ctx.save();
    ctx.translate(width / 2, 204);
    ctx.strokeStyle = '#9E4E58';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-30, 10);
    ctx.quadraticCurveTo(0, -2, 30, -10);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-11, -2, 10.5, 4.4, -0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(9, -11, 10.5, 4.4, -0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(2, 6, 9, 4, 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Micro header
    ctx.fillStyle = '#6D4B52';
    ctx.font = '600 28px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('YOU ARE CORDIALLY INVITED', width / 2, 272);

    // Script couple names
    ctx.fillStyle = '#3B2328';
    ctx.font = '400 144px "Allura", cursive';
    ctx.fillText(WEDDING_CONFIG.coupleNames, width / 2, 408);

    // Hairline dividers + wedding date (if provided)
    if (WEDDING_CONFIG.displayDate) {
      ctx.strokeStyle = 'rgba(158, 78, 88, 0.65)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 180, 526);
      ctx.lineTo(width / 2 - 98, 526);
      ctx.moveTo(width / 2 + 98, 526);
      ctx.lineTo(width / 2 + 180, 526);
      ctx.stroke();

      ctx.fillStyle = '#3B2328';
      ctx.font = 'italic 500 48px "Cormorant Garamond", serif';
      ctx.fillText(WEDDING_CONFIG.displayDate, width / 2, 526);
    }

    // Location micro-label
    ctx.fillStyle = '#6D4B52';
    ctx.font = '600 25px "Montserrat", sans-serif';
    ctx.fillText(
      WEDDING_CONFIG.locationSummary.toUpperCase(),
      width / 2,
      WEDDING_CONFIG.displayDate ? 592 : 536
    );

    // Gentle cue inside the card itself
    ctx.fillStyle = '#823D46';
    ctx.font = 'italic 500 34px "Cormorant Garamond", serif';
    ctx.fillText('Tap to enter our celebration', width / 2, 676);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Render warm rosewood & champagne-gold wax seal crest */
function createWaxSealTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(110, 96, 18, 128, 128, 126);
    grad.addColorStop(0, '#B86A73');
    grad.addColorStop(0.72, '#9E4E58');
    grad.addColorStop(1, '#7A3841');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(251, 245, 241, 0.6)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(128, 128, 90, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#FBF5F1';
    ctx.font = 'italic 500 58px "Cormorant Garamond", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(WEDDING_CONFIG.sealInitials, 128, 130);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function normalizePlanarUVs(
  geom: THREE.BufferGeometry,
  width: number,
  height: number
) {
  const uv = geom.attributes.uv;
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(
      i,
      (pos.getX(i) + width / 2) / width,
      (pos.getY(i) + height / 2) / height
    );
  }
  uv.needsUpdate = true;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/** Layer 1: Die-cut scalloped outer paper backing silhouette (CCW) */
function createScallopedCardShape(
  w: number,
  h: number,
  scallopsX = 11,
  scallopsY = 7,
  amp = 0.032,
  cornerInset = 0.075
): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();

  const xStart = -hw + cornerInset;
  const xEnd = hw - cornerInset;
  const yStart = -hh + cornerInset;
  const yEnd = hh - cornerInset;
  const stepX = (xEnd - xStart) / scallopsX;
  const stepY = (yEnd - yStart) / scallopsY;

  shape.moveTo(xStart, -hh);

  // Bottom edge (left -> right)
  for (let i = 0; i < scallopsX; i++) {
    const sx0 = xStart + i * stepX;
    const sx1 = xStart + (i + 1) * stepX;
    shape.quadraticCurveTo((sx0 + sx1) / 2, -hh - amp, sx1, -hh);
  }
  // Bottom-right corner lobe
  shape.quadraticCurveTo(hw + amp * 0.55, -hh - amp * 0.55, hw, yStart);

  // Right edge (bottom -> top)
  for (let i = 0; i < scallopsY; i++) {
    const sy0 = yStart + i * stepY;
    const sy1 = yStart + (i + 1) * stepY;
    shape.quadraticCurveTo(hw + amp, (sy0 + sy1) / 2, hw, sy1);
  }
  // Top-right corner lobe
  shape.quadraticCurveTo(hw + amp * 0.55, hh + amp * 0.55, xEnd, hh);

  // Top edge (right -> left)
  for (let i = 0; i < scallopsX; i++) {
    const sx0 = xEnd - i * stepX;
    const sx1 = xEnd - (i + 1) * stepX;
    shape.quadraticCurveTo((sx0 + sx1) / 2, hh + amp, sx1, hh);
  }
  // Top-left corner lobe
  shape.quadraticCurveTo(-hw - amp * 0.55, hh + amp * 0.55, -hw, yEnd);

  // Left edge (top -> bottom)
  for (let i = 0; i < scallopsY; i++) {
    const sy0 = yEnd - i * stepY;
    const sy1 = yEnd - (i + 1) * stepY;
    shape.quadraticCurveTo(-hw - amp, (sy0 + sy1) / 2, -hw, sy1);
  }
  // Bottom-left corner lobe
  shape.quadraticCurveTo(-hw - amp * 0.55, -hh - amp * 0.55, xStart, -hh);

  shape.closePath();
  return shape;
}

/** Layer 2: Bracketed inverted-corner sage mat with pierced edge cutouts */
function createBracketedMatShape(
  w: number,
  h: number,
  notch = 0.085
): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();

  // CCW outer bracketed silhouette
  shape.moveTo(-hw + notch, -hh);
  shape.lineTo(-0.22, -hh);
  shape.quadraticCurveTo(0, -hh - 0.028, 0.22, -hh);
  shape.lineTo(hw - notch, -hh);
  shape.quadraticCurveTo(hw - notch * 0.58, -hh + notch * 0.58, hw, -hh + notch);

  shape.lineTo(hw, -0.18);
  shape.quadraticCurveTo(hw + 0.028, 0, hw, 0.18);
  shape.lineTo(hw, hh - notch);
  shape.quadraticCurveTo(hw - notch * 0.58, hh - notch * 0.58, hw - notch, hh);

  shape.lineTo(0.22, hh);
  shape.quadraticCurveTo(0, hh + 0.028, -0.22, hh);
  shape.lineTo(-hw + notch, hh);
  shape.quadraticCurveTo(-hw + notch * 0.58, hh - notch * 0.58, -hw, hh - notch);

  shape.lineTo(-hw, 0.18);
  shape.quadraticCurveTo(-hw - 0.028, 0, -hw, -0.18);
  shape.lineTo(-hw, -hh + notch);
  shape.quadraticCurveTo(-hw + notch * 0.58, -hh + notch * 0.58, -hw + notch, -hh);
  shape.closePath();

  // Pierced CW circular cutouts on side & crest tabs so Layer 1 peeks through
  const piercings: Array<[number, number, number]> = [
    [-hw + 0.036, 0, 0.021],
    [hw - 0.036, 0, 0.021],
    [0, hh - 0.028, 0.017],
    [0, -hh + 0.028, 0.017],
  ];
  piercings.forEach(([cx, cy, r]) => {
    const hole = new THREE.Path();
    hole.absarc(cx, cy, r, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  });

  return shape;
}

/** Layer 4: 3D die-cut botanical arch window frame with corner filigree piercings */
function createArchFrameShape(w: number, h: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const r = 0.055;
  const shape = new THREE.Shape();

  // CCW outer silhouette with subtle crest & rounded corners
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(-0.24, -hh);
  shape.quadraticCurveTo(0, -hh - 0.018, 0.24, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(0.24, hh);
  shape.quadraticCurveTo(0, hh + 0.018, -0.24, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  shape.closePath();

  // Central ornate Venetian arch cut-out window (CW winding)
  const win = new THREE.Path();
  win.moveTo(0, 0.405);
  win.quadraticCurveTo(0.32, 0.395, 0.49, 0.335);
  win.quadraticCurveTo(0.515, 0.275, 0.565, 0.255);
  win.lineTo(0.575, 0.08);
  win.quadraticCurveTo(0.595, 0, 0.575, -0.08);
  win.lineTo(0.565, -0.255);
  win.quadraticCurveTo(0.515, -0.275, 0.49, -0.335);
  win.quadraticCurveTo(0.32, -0.395, 0, -0.405);
  win.quadraticCurveTo(-0.32, -0.395, -0.49, -0.335);
  win.quadraticCurveTo(-0.515, -0.275, -0.565, -0.255);
  win.lineTo(-0.575, -0.08);
  win.quadraticCurveTo(-0.595, 0, -0.575, 0.08);
  win.lineTo(-0.565, 0.255);
  win.quadraticCurveTo(-0.515, 0.275, -0.49, 0.335);
  win.quadraticCurveTo(-0.32, 0.395, 0, 0.405);
  shape.holes.push(win);

  // 4 corner diamond-petal piercings (CW winding) revealing Layer 3 accent dots
  const corners: Array<[number, number]> = [
    [-0.635, 0.395],
    [0.635, 0.395],
    [-0.635, -0.395],
    [0.635, -0.395],
  ];
  corners.forEach(([cx, cy]) => {
    const d = 0.036;
    const hole = new THREE.Path();
    hole.moveTo(cx, cy + d);
    hole.quadraticCurveTo(cx + d * 0.45, cy + d * 0.45, cx + d, cy);
    hole.quadraticCurveTo(cx + d * 0.45, cy - d * 0.45, cx, cy - d);
    hole.quadraticCurveTo(cx - d * 0.45, cy - d * 0.45, cx - d, cy);
    hole.quadraticCurveTo(cx - d * 0.45, cy + d * 0.45, cx, cy + d);
    shape.holes.push(hole);
  });

  return shape;
}

/** 3D paper-cut olive leaf silhouette */
function createOliveLeafShape(length = 0.14, width = 0.052): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(length * 0.48, width, length, 0);
  shape.quadraticCurveTo(length * 0.48, -width, 0, 0);
  return shape;
}

/** 3D paper-cut 5-petal blossom silhouette */
function createPaperBlossomShape(radius = 0.058, petals = 5): THREE.Shape {
  const shape = new THREE.Shape();
  const innerR = radius * 0.44;
  for (let i = 0; i < petals; i++) {
    const a0 = (i / petals) * Math.PI * 2;
    const aMid = ((i + 0.5) / petals) * Math.PI * 2;
    const a1 = ((i + 1) / petals) * Math.PI * 2;
    const x0 = Math.cos(a0) * innerR;
    const y0 = Math.sin(a0) * innerR;
    const xCtrl = Math.cos(aMid) * radius * 1.35;
    const yCtrl = Math.sin(aMid) * radius * 1.35;
    const x1 = Math.cos(a1) * innerR;
    const y1 = Math.sin(a1) * innerR;
    if (i === 0) shape.moveTo(x0, y0);
    shape.quadraticCurveTo(xCtrl, yCtrl, x1, y1);
  }
  shape.closePath();
  return shape;
}

const Envelope3DScene: React.FC<{
  animRef: React.RefObject<AnimationState>;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  phase: IntroPhase;
  onEnvelopeClick: () => void;
  onCardClick: () => void;
}> = ({ animRef, pointerRef, phase, onEnvelopeClick, onCardClick }) => {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const envelopeGroupRef = useRef<THREE.Group>(null);
  const flapPivotRef = useRef<THREE.Group>(null);
  const cardGroupRef = useRef<THREE.Group>(null);
  const sealGroupRef = useRef<THREE.Group>(null);

  const [fontsLoadedTick, setFontsLoadedTick] = useState(0);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) setFontsLoadedTick((n) => n + 1);
    });
    return () => {
      active = false;
    };
  }, []);

  // Balanced compact envelope proportions with generous left/right empty spacing
  const envelopeWidth = 2.04;
  const envelopeHeight = 1.44;
  const halfW = envelopeWidth / 2;
  const halfH = envelopeHeight / 2;
  const cornerR = 0.072;
  const topFlapDrop = 0.84;

  // Keep generous ~13-14% empty space on both left & right sides while staying prominent
  const responsiveScale = Math.min(
    1.15,
    (viewport.width * 0.72) / envelopeWidth,
    (viewport.height * 0.56) / envelopeHeight
  );

  const {
    slateTex,
    linerTex,
    pocketFrontTex,
    cardTex,
    backingPaperTex,
    matPaperTex,
    framePaperTex,
    sealTex,
    backBodyGeom,
    linerPlaneGeom,
    leftFlapGeom,
    rightFlapGeom,
    bottomFlapGeom,
    topFlapGeom,
    topFlapLinerGeom,
    cardBackingGeom,
    cardMatGeom,
    cardFaceGeom,
    cardArchFrameGeom,
    oliveLeafGeom,
    blossomOuterGeom,
    blossomInnerGeom,
  } = useMemo(() => {
    const sTex = createCottonPaperTexture('#EBD0CE');
    const lTex = createBotanicalLinerTexture();
    const pfTex = createSlatePocketTexture();
    const cTex = createInvitationCardTexture();
    const bPaperTex = createPaperLayerTexture('#ECC7BD', {
      innerShadow: true,
    });
    const mPaperTex = createPaperLayerTexture('#F3DADC', {
      innerShadow: true,
    });
    const fPaperTex = createPaperLayerTexture('#F8EFE9', {
      innerShadow: true,
      hairlineColor: 'rgba(158, 78, 88, 0.36)',
    });
    const wTex = createWaxSealTexture();

    const backShape = createRoundedRectShape(envelopeWidth, envelopeHeight, cornerR);
    const backGeom = new THREE.ExtrudeGeometry(backShape, {
      depth: 0.01,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
    });

    const linerShape = createRoundedRectShape(
      envelopeWidth - 0.03,
      envelopeHeight - 0.03,
      cornerR * 0.85
    );
    const linerGeom = new THREE.ShapeGeometry(linerShape, 12);
    normalizePlanarUVs(linerGeom, envelopeWidth, envelopeHeight);

    const extrudeShape = (
      shape: THREE.Shape,
      uvBounds?: { minX: number; width: number; minY: number; height: number }
    ) => {
      const geom = new THREE.ExtrudeGeometry(shape, {
        depth: 0.004,
        bevelEnabled: false,
      });
      if (uvBounds) {
        const uv = geom.attributes.uv;
        const pos = geom.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          uv.setXY(
            i,
            (pos.getX(i) - uvBounds.minX) / uvBounds.width,
            (pos.getY(i) - uvBounds.minY) / uvBounds.height
          );
        }
        uv.needsUpdate = true;
      }
      return geom;
    };

    // Left pocket fold with rounded outer corners
    const leftShape = new THREE.Shape();
    leftShape.moveTo(-halfW, halfH - cornerR);
    leftShape.quadraticCurveTo(-halfW, halfH, -halfW + cornerR, halfH);
    leftShape.lineTo(0.055, -0.04);
    leftShape.lineTo(-halfW + cornerR, -halfH);
    leftShape.quadraticCurveTo(-halfW, -halfH, -halfW, -halfH + cornerR);
    leftShape.closePath();

    // Right pocket fold with rounded outer corners
    const rightShape = new THREE.Shape();
    rightShape.moveTo(halfW, halfH - cornerR);
    rightShape.quadraticCurveTo(halfW, halfH, halfW - cornerR, halfH);
    rightShape.lineTo(-0.055, -0.04);
    rightShape.lineTo(halfW - cornerR, -halfH);
    rightShape.quadraticCurveTo(halfW, -halfH, halfW, -halfH + cornerR);
    rightShape.closePath();

    // Curved bottom pocket fold with rounded lower corners
    const bottomShape = new THREE.Shape();
    bottomShape.moveTo(-halfW, -halfH + cornerR);
    bottomShape.quadraticCurveTo(-halfW, -halfH, -halfW + cornerR, -halfH);
    bottomShape.lineTo(halfW - cornerR, -halfH);
    bottomShape.quadraticCurveTo(halfW, -halfH, halfW, -halfH + cornerR);
    bottomShape.lineTo(0.095, 0.075);
    bottomShape.quadraticCurveTo(0, 0.13, -0.095, 0.075);
    bottomShape.closePath();

    // Fresh rounded-tip European curved top flap
    const topShape = new THREE.Shape();
    topShape.moveTo(-halfW + 0.02, 0);
    topShape.lineTo(halfW - 0.02, 0);
    topShape.quadraticCurveTo(halfW * 0.52, -0.53, 0.145, -topFlapDrop + 0.09);
    topShape.quadraticCurveTo(0, -topFlapDrop, -0.145, -topFlapDrop + 0.09);
    topShape.quadraticCurveTo(-halfW * 0.52, -0.53, -halfW + 0.02, 0);
    topShape.closePath();

    const topLinerShapeGeom = new THREE.ShapeGeometry(topShape, 14);
    const tlUv = topLinerShapeGeom.attributes.uv;
    const tlPos = topLinerShapeGeom.attributes.position;
    for (let i = 0; i < tlPos.count; i++) {
      tlUv.setXY(
        i,
        (tlPos.getX(i) + halfW) / envelopeWidth,
        (tlPos.getY(i) + topFlapDrop) / topFlapDrop
      );
    }
    tlUv.needsUpdate = true;

    // --- 3D Layered Paper-Cut Invitation Card Geometries ---
    // Layer 1: Scalloped dusty slate-blue backing sheet (1.82 x 1.30)
    const backingW = 1.82;
    const backingH = 1.30;
    const backingShape = createScallopedCardShape(backingW, backingH, 11, 7, 0.032, 0.075);
    const backingGeom = new THREE.ExtrudeGeometry(backingShape, {
      depth: 0.0025,
      bevelEnabled: true,
      bevelThickness: 0.0008,
      bevelSize: 0.0008,
      bevelSegments: 2,
      curveSegments: 10,
    });
    normalizePlanarUVs(backingGeom, backingW + 0.064, backingH + 0.064);

    // Layer 2: Bracketed inverted-corner sage mat with pierced holes (1.64 x 1.15)
    const matW = 1.64;
    const matH = 1.15;
    const matShape = createBracketedMatShape(matW, matH, 0.085);
    const matGeom = new THREE.ExtrudeGeometry(matShape, {
      depth: 0.0025,
      bevelEnabled: true,
      bevelThickness: 0.0008,
      bevelSize: 0.0008,
      bevelSegments: 2,
      curveSegments: 12,
    });
    normalizePlanarUVs(matGeom, matW + 0.056, matH + 0.056);

    // Layer 3: Recessed alabaster printed invitation cotton sheet (1.48 x 1.00)
    const faceW = 1.48;
    const faceH = 1.00;
    const faceShape = createRoundedRectShape(faceW, faceH, 0.045);
    const faceGeom = new THREE.ExtrudeGeometry(faceShape, {
      depth: 0.0025,
      bevelEnabled: false,
    });
    normalizePlanarUVs(faceGeom, faceW, faceH);

    // Layer 4: Raised 3D cut-out Venetian arch window frame + corner filigree piercings (1.50 x 1.02)
    const frameW = 1.50;
    const frameH = 1.02;
    const frameShape = createArchFrameShape(frameW, frameH);
    const frameGeom = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.003,
      bevelEnabled: true,
      bevelThickness: 0.001,
      bevelSize: 0.001,
      bevelSegments: 2,
      curveSegments: 14,
    });
    normalizePlanarUVs(frameGeom, frameW, frameH + 0.036);

    // Layer 5: 3D paper-cut botanical olive leaves & layered 5-petal paper blossoms
    const leafGeom = new THREE.ExtrudeGeometry(createOliveLeafShape(0.115, 0.038), {
      depth: 0.0018,
      bevelEnabled: true,
      bevelThickness: 0.0005,
      bevelSize: 0.0005,
      bevelSegments: 1,
      curveSegments: 8,
    });
    const petalOuterGeom = new THREE.ExtrudeGeometry(
      createPaperBlossomShape(0.056, 5),
      {
        depth: 0.0018,
        bevelEnabled: true,
        bevelThickness: 0.0005,
        bevelSize: 0.0005,
        bevelSegments: 1,
        curveSegments: 8,
      }
    );
    const petalInnerGeom = new THREE.ExtrudeGeometry(
      createPaperBlossomShape(0.036, 5),
      {
        depth: 0.0016,
        bevelEnabled: true,
        bevelThickness: 0.0004,
        bevelSize: 0.0004,
        bevelSegments: 1,
        curveSegments: 8,
      }
    );

    return {
      slateTex: sTex,
      linerTex: lTex,
      pocketFrontTex: pfTex,
      cardTex: cTex,
      backingPaperTex: bPaperTex,
      matPaperTex: mPaperTex,
      framePaperTex: fPaperTex,
      sealTex: wTex,
      backBodyGeom: backGeom,
      linerPlaneGeom: linerGeom,
      leftFlapGeom: extrudeShape(leftShape),
      rightFlapGeom: extrudeShape(rightShape),
      bottomFlapGeom: extrudeShape(bottomShape, {
        minX: -halfW,
        width: envelopeWidth,
        minY: -halfH,
        height: envelopeHeight,
      }),
      topFlapGeom: extrudeShape(topShape, {
        minX: -halfW,
        width: envelopeWidth,
        minY: -topFlapDrop,
        height: topFlapDrop,
      }),
      topFlapLinerGeom: topLinerShapeGeom,
      cardBackingGeom: backingGeom,
      cardMatGeom: matGeom,
      cardFaceGeom: faceGeom,
      cardArchFrameGeom: frameGeom,
      oliveLeafGeom: leafGeom,
      blossomOuterGeom: petalOuterGeom,
      blossomInnerGeom: petalInnerGeom,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fontsLoadedTick]);

  useEffect(() => {
    return () => {
      slateTex.dispose();
      linerTex.dispose();
      pocketFrontTex.dispose();
      cardTex.dispose();
      backingPaperTex.dispose();
      matPaperTex.dispose();
      framePaperTex.dispose();
      sealTex.dispose();
      backBodyGeom.dispose();
      linerPlaneGeom.dispose();
      leftFlapGeom.dispose();
      rightFlapGeom.dispose();
      bottomFlapGeom.dispose();
      topFlapGeom.dispose();
      topFlapLinerGeom.dispose();
      cardBackingGeom.dispose();
      cardMatGeom.dispose();
      cardFaceGeom.dispose();
      cardArchFrameGeom.dispose();
      oliveLeafGeom.dispose();
      blossomOuterGeom.dispose();
      blossomInnerGeom.dispose();
    };
  }, [
    slateTex,
    linerTex,
    pocketFrontTex,
    cardTex,
    backingPaperTex,
    matPaperTex,
    framePaperTex,
    sealTex,
    backBodyGeom,
    linerPlaneGeom,
    leftFlapGeom,
    rightFlapGeom,
    bottomFlapGeom,
    topFlapGeom,
    topFlapLinerGeom,
    cardBackingGeom,
    cardMatGeom,
    cardFaceGeom,
    cardArchFrameGeom,
    oliveLeafGeom,
    blossomOuterGeom,
    blossomInnerGeom,
  ]);

  useFrame((state, delta) => {
    const anim = animRef.current;

    if (rootRef.current) {
      const idleOnly = phase === 'closed' || phase === 'card_shown';
      const hoverX = idleOnly ? pointerRef.current.y * 0.07 : 0;
      const hoverY = idleOnly
        ? pointerRef.current.x * 0.09 +
          Math.sin(state.clock.elapsedTime * 0.65) * 0.02
        : 0;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        hoverX,
        Math.min(1, delta * 5)
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        hoverY,
        Math.min(1, delta * 5)
      );
    }

    if (envelopeGroupRef.current) {
      envelopeGroupRef.current.position.y = anim.envelopeY;
      envelopeGroupRef.current.visible = anim.envelopeOpacity > 0.01;
      envelopeGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          const mats = Array.isArray(child.material)
            ? child.material
            : [child.material];
          mats.forEach((m) => {
            if (m instanceof THREE.MeshStandardMaterial) {
              m.opacity = anim.envelopeOpacity;
            }
          });
        }
      });
    }

    if (flapPivotRef.current) {
      flapPivotRef.current.rotation.x = -anim.flapAngle;
    }

    if (cardGroupRef.current) {
      cardGroupRef.current.position.set(0, anim.cardY, anim.cardZ);
      cardGroupRef.current.scale.setScalar(anim.cardScale);
      cardGroupRef.current.visible = anim.cardOpacity > 0.01;
      cardGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          const mats = Array.isArray(child.material)
            ? child.material
            : [child.material];
          mats.forEach((m) => {
            if (m instanceof THREE.MeshStandardMaterial) {
              m.opacity = anim.cardOpacity;
            }
          });
        }
      });
    }

    if (sealGroupRef.current) {
      sealGroupRef.current.position.set(0, -0.75, 0.026);
      sealGroupRef.current.visible = anim.sealOpacity * anim.envelopeOpacity > 0.01;
      sealGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          const mats = Array.isArray(child.material)
            ? child.material
            : [child.material];
          mats.forEach((m) => {
            if (m instanceof THREE.MeshStandardMaterial) {
              m.opacity = anim.sealOpacity * anim.envelopeOpacity;
            }
          });
        }
      });
    }
  });

  /** Reusable 3D paper-cut botanical corner cluster (olive leaves + layered paper blossom) */
  const renderBotanicalCluster = (
    position: [number, number, number],
    rotationZ: number
  ) => (
    <group position={position} rotation={[0, 0, rotationZ]}>
      {/* Eucalyptus leaves fanning along the arch corner */}
      <mesh
        geometry={oliveLeafGeom}
        position={[-0.01, 0.01, 0]}
        rotation={[0, 0, -0.25]}
        scale={[1.05, 1.05, 1]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#7D8E6C"
          roughness={0.86}
          transparent
          opacity={1}
        />
      </mesh>
      <mesh
        geometry={oliveLeafGeom}
        position={[0.01, 0.015, 0.0012]}
        rotation={[0, 0, -0.82]}
        scale={[0.92, 0.92, 1]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#93A382"
          roughness={0.86}
          transparent
          opacity={1}
        />
      </mesh>
      <mesh
        geometry={oliveLeafGeom}
        position={[-0.01, -0.005, 0.0008]}
        rotation={[0, 0, 2.75]}
        scale={[0.88, 0.88, 1]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#6E7F5E"
          roughness={0.86}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Multi-layered 3D paper-cut blossom */}
      <group position={[0.005, 0.005, 0.0024]}>
        <mesh geometry={blossomOuterGeom} castShadow receiveShadow>
          <meshStandardMaterial
            color="#FFF7F4"
            roughness={0.84}
            transparent
            opacity={1}
          />
        </mesh>
        <mesh
          geometry={blossomInnerGeom}
          position={[0, 0, 0.002]}
          rotation={[0, 0, Math.PI / 5]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#F4D0D2"
            roughness={0.84}
            transparent
            opacity={1}
          />
        </mesh>
        <mesh position={[0, 0, 0.0042]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.012, 0.013, 0.0022, 18]} />
          <meshStandardMaterial
            color="#C4936E"
            roughness={0.62}
            metalness={0.14}
            transparent
            opacity={1}
          />
        </mesh>
      </group>
    </group>
  );

  return (
    <group ref={rootRef} position={[0, 0.08, 0]} scale={responsiveScale}>
      {/* Multi-Layered 3D Paper-Cut Invitation Card inside the envelope */}
      <group
        ref={cardGroupRef}
        position={[0, 0, -0.006]}
        onClick={(e) => {
          e.stopPropagation();
          if (phase === 'closed') {
            onEnvelopeClick();
          } else if (phase === 'card_shown') {
            onCardClick();
          }
        }}
      >
        {/* Layer 1: Scalloped dusty slate-blue outer backing sheet */}
        <mesh geometry={cardBackingGeom} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={backingPaperTex}
            roughness={0.88}
            metalness={0.02}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Layer 2: Bracketed sage-oatmeal mat with pierced edge cutouts */}
        <mesh geometry={cardMatGeom} position={[0, 0, 0.0042]} castShadow receiveShadow>
          <meshStandardMaterial
            map={matPaperTex}
            roughness={0.87}
            metalness={0.02}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Layer 3: Recessed alabaster printed cotton paper */}
        <mesh geometry={cardFaceGeom} position={[0, 0, 0.0085]} receiveShadow>
          <meshStandardMaterial
            map={cardTex}
            roughness={0.86}
            metalness={0.02}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Layer 4: Raised 3D cut-out Venetian arch window frame & corner piercings */}
        <mesh
          geometry={cardArchFrameGeom}
          position={[0, 0, 0.0125]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={framePaperTex}
            roughness={0.86}
            metalness={0.03}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Layer 5: 3D paper-cut botanical olive sprigs & layered paper blossoms */}
        <group scale={1}>
          <group scale={0.86} position={[-0.575, 0.35, 0.0168]}>
            {renderBotanicalCluster([0, 0, 0], -0.25)}
          </group>
          <group scale={0.86} position={[0.575, -0.35, 0.0168]}>
            {renderBotanicalCluster([0, 0, 0], Math.PI - 0.25)}
          </group>
        </group>

        {/* Top-center paper-cut botanical crest */}
        <group position={[0, 0.448, 0.0168]}>
          <mesh
            geometry={oliveLeafGeom}
            position={[-0.015, 0, 0]}
            rotation={[0, 0, 2.92]}
            scale={[0.72, 0.72, 1]}
            castShadow
          >
            <meshStandardMaterial
              color="#7D8E6C"
              roughness={0.86}
              transparent
              opacity={1}
            />
          </mesh>
          <mesh
            geometry={oliveLeafGeom}
            position={[0.015, 0, 0]}
            rotation={[0, 0, 0.22]}
            scale={[0.72, 0.72, 1]}
            castShadow
          >
            <meshStandardMaterial
              color="#7D8E6C"
              roughness={0.86}
              transparent
              opacity={1}
            />
          </mesh>
          <mesh geometry={blossomInnerGeom} position={[0, 0.004, 0.0018]} scale={0.78} castShadow>
            <meshStandardMaterial
              color="#FFF7F4"
              roughness={0.84}
              transparent
              opacity={1}
            />
          </mesh>
        </group>
      </group>

      {/* Dusty Rose-Blush Envelope with Curved Flap & Botanical Liner */}
      <group
        ref={envelopeGroupRef}
        onClick={(e) => {
          e.stopPropagation();
          if (phase === 'closed') {
            onEnvelopeClick();
          }
        }}
      >
        {/* Back Shell */}
        <mesh geometry={backBodyGeom} position={[0, 0, -0.025]} receiveShadow>
          <meshStandardMaterial
            map={slateTex}
            color="#E4C1C0"
            roughness={0.88}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Botanical Interior Liner */}
        <mesh geometry={linerPlaneGeom} position={[0, 0, -0.008]}>
          <meshStandardMaterial
            map={linerTex}
            roughness={0.86}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Left & Right Rounded Pocket Flaps */}
        <mesh
          geometry={leftFlapGeom}
          position={[0, 0, 0.018]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={slateTex}
            color="#E9C9C8"
            roughness={0.88}
            transparent
            opacity={1}
          />
        </mesh>
        <mesh
          geometry={rightFlapGeom}
          position={[0, 0, 0.021]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={slateTex}
            color="#E6C4C3"
            roughness={0.88}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Bottom Curved Pocket Flap with "For You & Yours" */}
        <mesh
          geometry={bottomFlapGeom}
          position={[0, 0, 0.026]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={pocketFrontTex}
            roughness={0.88}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Hinged Arched Top Flap */}
        <group ref={flapPivotRef} position={[0, halfH, 0.033]}>
          <mesh geometry={topFlapGeom} castShadow receiveShadow>
            <meshStandardMaterial
              map={slateTex}
              color="#EED2D1"
              roughness={0.86}
              transparent
              opacity={1}
            />
          </mesh>

          {/* Botanical interior liner facing cleanly outward on the back face of the open top flap */}
          <mesh
            geometry={topFlapLinerGeom}
            position={[0, -0.01, -0.002]}
            rotation={[0, Math.PI, 0]}
            scale={[0.96, 0.95, 1]}
          >
            <meshStandardMaterial
              map={linerTex}
              roughness={0.86}
              side={THREE.DoubleSide}
              transparent
              opacity={1}
            />
          </mesh>

          {/* Centered Rosewood Wax Seal */}
          <group ref={sealGroupRef} position={[0, -0.75, 0.026]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.145, 0.16, 0.022, 36]} />
              <meshStandardMaterial
                color="#9E4E58"
                roughness={0.44}
                metalness={0.14}
                transparent
                opacity={1}
              />
            </mesh>
            <mesh position={[0, 0, 0.013]}>
              <circleGeometry args={[0.135, 36]} />
              <meshStandardMaterial
                map={sealTex}
                roughness={0.4}
                metalness={0.12}
                transparent
                opacity={1}
              />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  onOpenStart,
  onOpened,
}) => {
  const [phase, setPhase] = useState<IntroPhase>('closed');
  const overlayRef = useRef<HTMLDivElement>(null);
  const openHintRef = useRef<HTMLParagraphElement>(null);
  const enterHintRef = useRef<HTMLParagraphElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const animRef = useRef<AnimationState>({
    sealOpacity: 1,
    flapAngle: 0,
    cardY: 0,
    cardZ: -0.006,
    cardScale: 1,
    cardOpacity: 1,
    envelopeY: 0,
    envelopeOpacity: 1,
  });

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'card_shown') return;
    const enterHint = enterHintRef.current;
    if (!enterHint) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(enterHint, { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      enterHint,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    );
  }, [phase]);

  /** Step 1: Open the envelope & extract the paper so it stays centered on screen */
  const handleOpenEnvelope = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    onOpenStart?.();

    const openHint = openHintRef.current;
    const anim = animRef.current;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      if (openHint) gsap.set(openHint, { opacity: 0 });
      anim.sealOpacity = 0;
      anim.envelopeOpacity = 0;
      anim.cardY = 0;
      anim.cardZ = 0.56;
      anim.cardScale = 1.02;
      setPhase('card_shown');
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('card_shown');
      },
    });

    // 1. Fade out micro-hint and centered wax seal
    if (openHint) {
      tl.to(openHint, { opacity: 0, duration: 0.26, ease: 'power2.out' }, 0);
    }
    tl.to(anim, { sealOpacity: 0, duration: 0.26, ease: 'power2.out' }, 0);

    // 2. Unfold arched 3D flap cleanly behind envelope plane & lower envelope slightly
    tl.to(
      anim,
      { flapAngle: Math.PI * 1.12, duration: 0.74, ease: 'power2.inOut' },
      0.22
    );
    tl.to(
      anim,
      {
        envelopeY: -0.38,
        cardY: -0.38,
        duration: 0.72,
        ease: 'power2.inOut',
      },
      0.22
    );

    // 3. Glide the layered paper-cut invitation cleanly out in front of the open flap
    tl.to(
      anim,
      { cardY: 1.04, duration: 0.68, ease: 'power2.out' },
      0.92
    );

    tl.to(
      anim,
      { cardZ: 0.56, duration: 0.32, ease: 'power1.out' },
      1.15
    );

    tl.to(
      anim,
      {
        cardY: 0,
        cardScale: 1.02,
        duration: 0.62,
        ease: 'power3.out',
      },
      1.5
    );

    tl.to(
      anim,
      {
        envelopeY: -2.9,
        envelopeOpacity: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      1.48
    );
  };

  /** Step 2: Click the emerged paper to make it disappear and reveal the website */
  const handleDismissCard = () => {
    if (phase !== 'card_shown') return;
    setPhase('closing');

    const overlay = overlayRef.current;
    const enterHint = enterHintRef.current;
    const anim = animRef.current;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !overlay) {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.3,
        onComplete: onOpened,
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: onOpened,
    });

    if (enterHint) {
      tl.to(enterHint, { opacity: 0, duration: 0.22, ease: 'power2.out' }, 0);
    }

    tl.to(
      anim,
      {
        cardScale: 1.2,
        cardOpacity: 0,
        duration: 0.48,
        ease: 'power2.inOut',
      },
      0
    );

    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.46,
        ease: 'power2.inOut',
      },
      0.06
    );
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      className="fixed inset-0 z-40 flex flex-col items-center justify-end px-4 py-12 bg-[#2B1B1F]/78 backdrop-blur-md"
    >
      {/* Full-column 3D Canvas */}
      <div
        role="button"
        tabIndex={0}
        aria-label={
          phase === 'card_shown'
            ? 'Click invitation card to enter website'
            : 'Tap wax seal to open wedding invitation envelope'
        }
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-8px] focus-visible:outline-white/70"
        onClick={() => {
          if (phase === 'closed') handleOpenEnvelope();
          else if (phase === 'card_shown') handleDismissCard();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (phase === 'closed') handleOpenEnvelope();
            else if (phase === 'card_shown') handleDismissCard();
          }
        }}
      >
        <Canvas
          dpr={[1, 2]}
          shadows
          camera={{ position: [0, 0, 7.0], fov: 42 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight
            position={[2.4, 3.8, 5.0]}
            intensity={1.55}
            color="#FFFDF8"
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-radius={3}
            shadow-camera-left={-2}
            shadow-camera-right={2}
            shadow-camera-top={2}
            shadow-camera-bottom={-2}
            shadow-camera-near={1}
            shadow-camera-far={12}
            shadow-bias={-0.0004}
            shadow-normalBias={0.004}
          />
          <directionalLight
            position={[-3, -1.5, 3]}
            intensity={0.42}
            color="#F4DFDE"
          />
          <Envelope3DScene
            animRef={animRef}
            pointerRef={pointerRef}
            phase={phase}
            onEnvelopeClick={handleOpenEnvelope}
            onCardClick={handleDismissCard}
          />
        </Canvas>
      </div>

      {/* Subtle bottom cue only (no extra heading text or pill button) */}
      <div className="relative z-10 pointer-events-none pb-6 flex flex-col items-center justify-end min-h-[44px]">
        {phase === 'closed' || phase === 'opening' ? (
          <p
            ref={openHintRef}
            className="font-serif italic text-sm text-[#FBF5F1]/90 text-center"
          >
            Tap the wax seal to open
          </p>
        ) : (
          <p
            ref={enterHintRef}
            className="opacity-0 font-serif italic text-sm text-[#FBF5F1]/90 text-center"
          >
            Click the paper to continue
          </p>
        )}
      </div>
    </div>
  );
};
