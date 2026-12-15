import React, { useCallback, useEffect, useRef, useState } from 'react';
import DownloadIcon from '@master/icons-react/native/16/soft/download';
import CheckIcon from '@master/icons-react/native/16/soft/check';
import SmartphoneIcon from '@master/icons-react/native/16/soft/smartphone';
import ShareIcon from '@master/icons-react/native/16/soft/share';
import XIcon from '@master/icons-react/native/16/soft/x';
import { useLanguage } from '../contexts/LanguageContext';
import ripplesGlowUrl from '../assets/tko-ripples-glow.webp';

export type ArTheme = 'lemon' | 'foil' | 'ivory';
export type ColorFilterId = 'original' | 'film' | 'contrast' | 'neon';
export type StickerKind = 'kendama' | 'ripple' | 'stamp' | 'spike';

export interface ArDivisionInfo {
  zh: string;
  en: string;
  enShort: string;
}

export interface ArCameraFilterProps {
  theme: ArTheme;
  displayHandle: string;
  selectedDivInfos: ArDivisionInfo[];
  selectedPassName: string;
  isStudent: boolean;
  onOpenLongPressModal: (blob: Blob, dataUrl: string) => void;
}

interface StickerItem {
  id: string;
  kind: StickerKind;
  x: number; // 0..1080 logical canvas coordinates
  y: number; // 0..1920 logical canvas coordinates
  scale: number;
  rotation: number; // radians
}

const LOGICAL_W = 1080;
const LOGICAL_H = 1920;
const PREVIEW_W = 540;
const PREVIEW_H = 960;

const TKO_LOGO_SVG = (fillHex: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 125.73 26.56" fill="${fillHex}"><g transform="translate(290.82, 906.96) rotate(180)"><path d="M 247.4375 894.402344 C 252.183594 894.402344 255.660156 894.777344 255.660156 897.605469 C 255.660156 899.871094 253.617188 900.234375 253.617188 900.234375 L 288.597656 900.234375 C 288.597656 897.992188 290.324219 887.050781 272.511719 887.050781 C 254.285156 887.050781 246.53125 892.546875 234.261719 893.839844 L 230.40625 895.742188 C 237.417969 895.105469 242.082031 894.402344 247.4375 894.402344 "/><path d="M 218.210938 880.894531 L 165.59375 880.894531 C 165.59375 881.957031 172.410156 887.960938 183.371094 892.265625 C 186.253906 891.058594 190.28125 890.308594 194.742188 890.308594 C 203.460938 890.308594 210.535156 893.175781 210.609375 896.722656 C 213.539062 896.6875 216.195312 896.613281 218.625 896.515625 L 221.730469 893.421875 C 213.8125 891.753906 211.464844 887.484375 211.464844 885.363281 C 211.464844 881.699219 218.210938 880.894531 218.210938 880.894531 "/><path d="M 234.261719 893.839844 L 260.527344 880.894531 L 234.28125 880.894531 L 221.726562 893.417969 C 223.785156 893.851562 226.210938 894.113281 229.074219 894.113281 C 230.910156 894.113281 232.625 894.011719 234.261719 893.839844 "/><path d="M 208.660156 906.457031 L 230.40625 895.742188 C 227.105469 896.039062 223.285156 896.324219 218.628906 896.515625 Z M 208.660156 906.457031 "/><path d="M 183.371094 892.265625 C 180.589844 893.433594 178.875 895.023438 178.875 896.777344 C 178.875 900.347656 185.980469 903.242188 194.742188 903.242188 C 203.507812 903.242188 210.609375 900.347656 210.609375 896.777344 C 210.609375 896.757812 210.609375 896.738281 210.609375 896.722656 C 209.292969 896.738281 207.921875 896.746094 206.488281 896.746094 C 197.710938 896.746094 189.824219 894.800781 183.371094 892.265625 "/></g></svg>`;

/** Crisp custom Kendama illustration SVG in TKO 2027 palette */
const KENDAMA_STICKER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 280" fill="none">
  <defs>
    <filter id="sh" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <g filter="url(#sh)">
    <!-- String -->
    <path d="M130 132 C165 152, 206 128, 198 86" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 0"/>
    <!-- Tama (Ball) -->
    <circle cx="196" cy="78" r="40" fill="#F47026" stroke="#231F20" stroke-width="6"/>
    <path d="M159 86 C178 96, 214 96, 233 86" stroke="#E6EE52" stroke-width="11" stroke-linecap="butt"/>
    <circle cx="196" cy="78" r="40" fill="none" stroke="#231F20" stroke-width="6"/>
    <circle cx="182" cy="61" r="9" fill="rgba(255,255,255,0.42)"/>
    <!-- Ken (Sword) rotated slightly -->
    <g transform="translate(105 148) rotate(-18)">
      <!-- Spike -->
      <path d="M0 -98 L12 -46 L-12 -46 Z" fill="#F7F7F5" stroke="#231F20" stroke-width="6" stroke-linejoin="round"/>
      <!-- Crossbar / Sarado -->
      <rect x="-46" y="-44" width="92" height="24" rx="8" fill="#E6EE52" stroke="#231F20" stroke-width="6"/>
      <!-- Big Cup (left) -->
      <ellipse cx="-52" cy="-32" rx="14" ry="26" fill="#E6EE52" stroke="#231F20" stroke-width="6"/>
      <!-- Small Cup (right) -->
      <ellipse cx="50" cy="-32" rx="12" ry="21" fill="#E6EE52" stroke="#231F20" stroke-width="6"/>
      <!-- Handle / Sword body -->
      <path d="M-16 -20 L16 -20 L22 72 C22 86, 12 96, 0 96 C-12 96, -22 86, -22 72 Z" fill="#F7F7F5" stroke="#231F20" stroke-width="6" stroke-linejoin="round"/>
      <!-- Base cup accent -->
      <path d="M-17 68 L17 68" stroke="#F47026" stroke-width="8"/>
      <ellipse cx="0" cy="92" rx="16" ry="6" fill="#231F20"/>
    </g>
  </g>
</svg>`;

const COLOR_FILTERS: {
  id: ColorFilterId;
  labelZh: string;
  labelEn: string;
  swatch: string;
}[] = [
  { id: 'original', labelZh: '原圖', labelEn: 'Original', swatch: 'linear-gradient(135deg, #f3f3ef, #bdbdb6)' },
  { id: 'film', labelZh: '底片感', labelEn: 'Film', swatch: 'linear-gradient(135deg, #e7c08a, #7d5336)' },
  { id: 'contrast', labelZh: '高對比', labelEn: 'Contrast', swatch: 'linear-gradient(135deg, #ffffff 48%, #181617 52%)' },
  { id: 'neon', labelZh: '螢光色調', labelEn: 'Neon', swatch: 'linear-gradient(135deg, #E6EE52, #F47026)' },
];

const STICKER_PRESETS: {
  kind: StickerKind;
  labelZh: string;
  labelEn: string;
  defaultX: number;
  defaultY: number;
  defaultScale: number;
  defaultRotation: number;
}[] = [
  { kind: 'kendama', labelZh: '劍玉插畫', labelEn: 'Kendama', defaultX: 820, defaultY: 540, defaultScale: 1.05, defaultRotation: 0.08 },
  { kind: 'ripple', labelZh: '波紋光暈', labelEn: 'Ripple Glow', defaultX: 250, defaultY: 460, defaultScale: 1.15, defaultRotation: 0 },
  { kind: 'stamp', labelZh: 'TKO 徽章', labelEn: 'TKO Seal', defaultX: 230, defaultY: 1120, defaultScale: 0.95, defaultRotation: -0.14 },
  { kind: 'spike', labelZh: '劍玉魂', labelEn: 'Spike It!', defaultX: 810, defaultY: 1120, defaultScale: 1.0, defaultRotation: 0.12 },
];

const AR_THEME_PALETTE: Record<
  ArTheme,
  {
    frameAccent: string;
    frameSecondary: string;
    cardBg: string;
    cardBorder: string;
    textMain: string;
    textSub: string;
    badgeBg: string;
    badgeFg: string;
    pillBg: string;
    pillFg: string;
    logoHex: string;
  }
> = {
  lemon: {
    frameAccent: '#E6EE52',
    frameSecondary: '#F47026',
    cardBg: 'rgba(230, 238, 82, 0.92)',
    cardBorder: '#231F20',
    textMain: '#231F20',
    textSub: '#4A4535',
    badgeBg: '#231F20',
    badgeFg: '#E6EE52',
    pillBg: '#231F20',
    pillFg: '#E6EE52',
    logoHex: '#231F20',
  },
  foil: {
    frameAccent: '#E6EE52',
    frameSecondary: '#FFFFFF',
    cardBg: 'rgba(24, 22, 23, 0.86)',
    cardBorder: 'rgba(230, 238, 82, 0.8)',
    textMain: '#FFFFFF',
    textSub: 'rgba(255, 255, 255, 0.76)',
    badgeBg: '#E6EE52',
    badgeFg: '#231F20',
    pillBg: 'rgba(230, 238, 82, 0.2)',
    pillFg: '#E6EE52',
    logoHex: '#E6EE52',
  },
  ivory: {
    frameAccent: '#F47026',
    frameSecondary: '#E6EE52',
    cardBg: 'rgba(247, 247, 245, 0.92)',
    cardBorder: '#231F20',
    textMain: '#231F20',
    textSub: '#5D5A55',
    badgeBg: '#F47026',
    badgeFg: '#FFFFFF',
    pillBg: '#231F20',
    pillFg: '#E6EE52',
    logoHex: '#231F20',
  },
};

function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const ua = navigator.userAgent || '';
  return coarse || /iPhone|iPad|iPod|Android|Line|Instagram|FBAN|FBAV/i.test(ua);
}

function isInAppBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Line|Instagram|FBAN|FBAV|MicroMessenger/i.test(navigator.userAgent || '');
}

function loadSvgDataImage(svgString: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function drawCoverSource(
  ctx: CanvasRenderingContext2D,
  source: HTMLVideoElement | HTMLImageElement,
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
  mirrorX: boolean
) {
  if (srcW <= 0 || srcH <= 0) return;
  const srcRatio = srcW / srcH;
  const dstRatio = dstW / dstH;

  let sx = 0;
  let sy = 0;
  let sWidth = srcW;
  let sHeight = srcH;

  if (srcRatio > dstRatio) {
    sWidth = srcH * dstRatio;
    sx = (srcW - sWidth) / 2;
  } else {
    sHeight = srcW / dstRatio;
    sy = (srcH - sHeight) / 2;
  }

  ctx.save();
  if (mirrorX) {
    ctx.translate(dstW, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(source, sx, sy, sWidth, sHeight, 0, 0, dstW, dstH);
  ctx.restore();
}

function applyColorFilterOverlay(ctx: CanvasRenderingContext2D, filter: ColorFilterId) {
  if (filter === 'original') return;

  ctx.save();
  if (filter === 'film') {
    // Warm vintage tint
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = 'rgba(245, 185, 110, 0.28)';
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Subtle faded shadow lift
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = 'rgba(42, 28, 18, 0.14)';
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Film vignette
    ctx.globalCompositeOperation = 'source-over';
    const vig = ctx.createRadialGradient(
      LOGICAL_W / 2,
      LOGICAL_H / 2,
      LOGICAL_W * 0.32,
      LOGICAL_W / 2,
      LOGICAL_H / 2,
      LOGICAL_H * 0.62
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(28, 18, 10, 0.48)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  } else if (filter === 'contrast') {
    // Punchy editorial contrast boost
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.globalCompositeOperation = 'source-over';
    const vig = ctx.createRadialGradient(
      LOGICAL_W / 2,
      LOGICAL_H / 2,
      LOGICAL_W * 0.36,
      LOGICAL_W / 2,
      LOGICAL_H / 2,
      LOGICAL_H * 0.65
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  } else if (filter === 'neon') {
    // TKO Neon Lemon + Amber cyber-glow grade
    ctx.globalCompositeOperation = 'screen';
    const topGlow = ctx.createRadialGradient(140, 260, 20, 140, 260, 760);
    topGlow.addColorStop(0, 'rgba(230, 238, 82, 0.34)');
    topGlow.addColorStop(0.55, 'rgba(244, 112, 38, 0.14)');
    topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    const bottomGlow = ctx.createRadialGradient(940, 1540, 20, 940, 1540, 780);
    bottomGlow.addColorStop(0, 'rgba(244, 112, 38, 0.34)');
    bottomGlow.addColorStop(0.5, 'rgba(130, 60, 255, 0.18)');
    bottomGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bottomGlow;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.globalCompositeOperation = 'overlay';
    const grad = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
    grad.addColorStop(0, 'rgba(230, 238, 82, 0.16)');
    grad.addColorStop(0.5, 'rgba(244, 112, 38, 0.08)');
    grad.addColorStop(1, 'rgba(92, 34, 240, 0.2)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  }
  ctx.restore();
}

function getCanvasFilterString(filter: ColorFilterId): string {
  switch (filter) {
    case 'film':
      return 'sepia(0.24) contrast(1.08) saturate(1.12) brightness(1.02)';
    case 'contrast':
      return 'contrast(1.36) saturate(1.14) brightness(0.98)';
    case 'neon':
      return 'contrast(1.22) saturate(1.6) brightness(1.05)';
    default:
      return 'none';
  }
}

function drawSingleSticker(
  ctx: CanvasRenderingContext2D,
  sticker: StickerItem,
  isSelected: boolean,
  kendamaImg: HTMLImageElement | null,
  rippleImg: HTMLImageElement | null
) {
  ctx.save();
  ctx.translate(sticker.x, sticker.y);
  ctx.rotate(sticker.rotation);
  ctx.scale(sticker.scale, sticker.scale);

  let halfW = 140;
  let halfH = 140;

  if (sticker.kind === 'kendama') {
    halfW = 135;
    halfH = 145;
    if (kendamaImg && kendamaImg.complete) {
      ctx.drawImage(kendamaImg, -halfW, -halfH, halfW * 2, halfH * 2);
    }
  } else if (sticker.kind === 'ripple') {
    halfW = 190;
    halfH = 190;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    if (rippleImg && rippleImg.complete && rippleImg.naturalWidth > 0) {
      ctx.globalAlpha = 0.88;
      ctx.drawImage(rippleImg, -halfW, -halfH, halfW * 2, halfH * 2);
    } else {
      // Vector concentric ripple fallback
      [56, 98, 140, 178].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx % 2 === 0 ? 'rgba(230, 238, 82, 0.72)' : 'rgba(244, 112, 38, 0.52)';
        ctx.lineWidth = 10 - idx * 1.5;
        ctx.stroke();
      });
    }
    ctx.restore();
  } else if (sticker.kind === 'stamp') {
    halfW = 130;
    halfH = 130;
    // Bold circular TKO Official Seal
    ctx.beginPath();
    ctx.arc(0, 0, 122, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(35, 31, 32, 0.88)';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#E6EE52';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 102, 0, Math.PI * 2);
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = 'rgba(230, 238, 82, 0.75)';
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#F47026';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('OFFICIAL · 2027', 0, -40);

    ctx.fillStyle = '#E6EE52';
    ctx.font = '800 72px "Barlow Condensed", sans-serif';
    ctx.fillText('TKO', 0, 24);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText('KAOHSIUNG', 0, 62);
    ctx.textAlign = 'left';
  } else if (sticker.kind === 'spike') {
    halfW = 172;
    halfH = 74;
    // Kinetic hype tag
    ctx.fillStyle = '#E6EE52';
    ctx.strokeStyle = '#231F20';
    ctx.lineWidth = 7;
    ctx.fillRect(-halfW, -halfH, halfW * 2, halfH * 2);
    ctx.strokeRect(-halfW, -halfH, halfW * 2, halfH * 2);

    ctx.fillStyle = '#F47026';
    ctx.fillRect(-halfW + 14, -halfH + 14, 18, halfH * 2 - 28);

    ctx.fillStyle = '#231F20';
    ctx.font = '800 54px "Barlow Condensed", sans-serif';
    ctx.fillText('SPIKE IT!', -halfW + 48, 2);

    ctx.font = '700 26px "IBM Plex Sans TC", sans-serif';
    ctx.fillText('劍玉魂 · 2027 TKO', -halfW + 48, 44);
  }

  if (isSelected) {
    ctx.strokeStyle = '#E6EE52';
    ctx.lineWidth = 5;
    ctx.setLineDash([14, 10]);
    ctx.strokeRect(-halfW - 14, -halfH - 14, (halfW + 14) * 2, (halfH + 14) * 2);
    ctx.setLineDash([]);

    // Corner handles
    const corners = [
      [-halfW - 14, -halfH - 14],
      [halfW + 14, -halfH - 14],
      [-halfW - 14, halfH + 14],
      [halfW + 14, halfH + 14],
    ];
    ctx.fillStyle = '#F47026';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  ctx.restore();
}

const CameraIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

const FlipCameraIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M17 1l4 4-4 4" />
    <path d="M3 11V9a4 4 0 0 1 4-4h14" />
    <path d="M7 23l-4-4 4-4" />
    <path d="M21 13v2a4 4 0 0 1-4 4H3" />
  </svg>
);

const UploadPhotoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
);

const RetakeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

const ArCameraFilter: React.FC<ArCameraFilterProps> = ({
  theme,
  displayHandle,
  selectedDivInfos,
  selectedPassName,
  isStudent,
  onOpenLongPressModal,
}) => {
  const { isEn } = useLanguage();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [uploadedImage, setUploadedImage] = useState<HTMLImageElement | null>(null);

  const [colorFilter, setColorFilter] = useState<ColorFilterId>('original');
  const [stickers, setStickers] = useState<StickerItem[]>([
    {
      id: 'init-kendama',
      kind: 'kendama',
      x: 820,
      y: 540,
      scale: 1.0,
      rotation: 0.08,
    },
  ]);
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);

  const [capturedDataUrl, setCapturedDataUrl] = useState<string | null>(null);
  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Preloaded image assets for 60fps canvas rendering
  const logoImgMapRef = useRef<Record<string, HTMLImageElement>>({});
  const kendamaImgRef = useRef<HTMLImageElement | null>(null);
  const rippleImgRef = useRef<HTMLImageElement | null>(null);

  // Pointer interaction state for drag + pinch-to-zoom/rotate
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const gestureRef = useRef<{
    mode: 'drag' | 'pinch' | null;
    stickerId: string | null;
    startPointerX: number;
    startPointerY: number;
    startStickerX: number;
    startStickerY: number;
    startDist: number;
    startAngle: number;
    startScale: number;
    startRotation: number;
  }>({
    mode: null,
    stickerId: null,
    startPointerX: 0,
    startPointerY: 0,
    startStickerX: 0,
    startStickerY: 0,
    startDist: 1,
    startAngle: 0,
    startScale: 1,
    startRotation: 0,
  });

  // Preload SVG/WebP assets once
  useEffect(() => {
    let cancelled = false;

    const loadAssets = async () => {
      try {
        const [darkLogo, lemonLogo, kendamaImg] = await Promise.all([
          loadSvgDataImage(TKO_LOGO_SVG('#231F20')),
          loadSvgDataImage(TKO_LOGO_SVG('#E6EE52')),
          loadSvgDataImage(KENDAMA_STICKER_SVG),
        ]);
        if (!cancelled) {
          logoImgMapRef.current['#231F20'] = darkLogo;
          logoImgMapRef.current['#E6EE52'] = lemonLogo;
          kendamaImgRef.current = kendamaImg;
        }
      } catch {
        // Fallback silently if SVG decode fails
      }

      const ripple = new Image();
      ripple.crossOrigin = 'anonymous';
      ripple.onload = () => {
        if (!cancelled) rippleImgRef.current = ripple;
      };
      ripple.src = ripplesGlowUrl;
    };

    loadAssets();
    return () => {
      cancelled = true;
    };
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  const startCamera = useCallback(
    async (requestedFacing: 'user' | 'environment' = facingMode) => {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        setCameraError(
          isEn
            ? 'Camera API unavailable in this browser. Use Safari/Chrome over HTTPS, or upload a photo below.'
            : '目前瀏覽器不支援即時相機（需 HTTPS 或使用 Safari / Chrome 開啟），您也可以直接上傳照片套濾鏡！'
        );
        return;
      }

      setCameraLoading(true);
      setCameraError(null);
      setCapturedDataUrl(null);
      setCapturedBlob(null);
      setUploadedImage(null);
      stopCamera();

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: requestedFacing },
            width: { ideal: 1080 },
            height: { ideal: 1920 },
          },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setFacingMode(requestedFacing);
        setCameraActive(true);
      } catch (err) {
        const name = err instanceof DOMException ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setCameraError(
            isEn
              ? 'Camera permission was denied. Allow camera access or tap "Upload Photo" to try the filter.'
              : '未取得相機權限。請允許相機存取，或點下方「上傳照片」直接套用 TKO 濾鏡。'
          );
        } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          setCameraError(
            isEn
              ? 'No camera detected on this device. Tap "Upload Photo" to apply the TKO filter to any image!'
              : '此裝置偵測不到鏡頭，可直接點「上傳照片」體驗完整濾鏡與貼紙效果！'
          );
        } else {
          setCameraError(
            isEn
              ? 'Could not start camera. Try opening in Safari/Chrome or upload a photo instead.'
              : '無法啟動相機，建議使用 Safari / Chrome 開啟，或改用「上傳照片」套用濾鏡。'
          );
        }
      } finally {
        setCameraLoading(false);
      }
    },
    [facingMode, isEn, stopCamera]
  );

  // Stop camera cleanly on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleToggleFacing = () => {
    const next = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(next);
    if (cameraActive) {
      startCamera(next);
    }
  };

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setCameraError(null);
    setCapturedDataUrl(null);
    setCapturedBlob(null);

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setUploadedImage(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
    e.target.value = '';
  };

  const handleAddSticker = (kind: StickerKind) => {
    const preset = STICKER_PRESETS.find((p) => p.kind === kind)!;
    const jitterX = (Math.random() - 0.5) * 90;
    const jitterY = (Math.random() - 0.5) * 90;
    const newItem: StickerItem = {
      id: `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      kind,
      x: Math.min(LOGICAL_W - 140, Math.max(140, preset.defaultX + jitterX)),
      y: Math.min(LOGICAL_H - 520, Math.max(280, preset.defaultY + jitterY)),
      scale: preset.defaultScale,
      rotation: preset.defaultRotation,
    };
    setStickers((prev) => [...prev, newItem]);
    setSelectedStickerId(newItem.id);
  };

  const handleUpdateSelectedSticker = (patch: Partial<StickerItem>) => {
    if (!selectedStickerId) return;
    setStickers((prev) =>
      prev.map((s) => (s.id === selectedStickerId ? { ...s, ...patch } : s))
    );
  };

  const handleRemoveSelectedSticker = () => {
    if (!selectedStickerId) return;
    setStickers((prev) => prev.filter((s) => s.id !== selectedStickerId));
    setSelectedStickerId(null);
  };

  // Core compositing renderer (used for both 60fps live preview and 1080x1920 PNG export)
  const renderComposite = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      outW: number,
      outH: number,
      showSelectionOutline: boolean
    ) => {
      ctx.save();
      ctx.scale(outW / LOGICAL_W, outH / LOGICAL_H);

      // 1. Video / Uploaded Photo / Studio Standby Layer
      const video = videoRef.current;
      const hasLiveVideo =
        cameraActive && video && video.readyState >= 2 && video.videoWidth > 0;

      ctx.save();
      ctx.filter = getCanvasFilterString(colorFilter);

      if (hasLiveVideo && video) {
        drawCoverSource(
          ctx,
          video,
          video.videoWidth,
          video.videoHeight,
          LOGICAL_W,
          LOGICAL_H,
          facingMode === 'user'
        );
      } else if (uploadedImage && uploadedImage.naturalWidth > 0) {
        drawCoverSource(
          ctx,
          uploadedImage,
          uploadedImage.naturalWidth,
          uploadedImage.naturalHeight,
          LOGICAL_W,
          LOGICAL_H,
          false
        );
      } else {
        // Stylish TKO AR Standby Backdrop so users can preview frames & drag stickers immediately
        const grad = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
        grad.addColorStop(0, '#1D1B1C');
        grad.addColorStop(0.5, '#2C2728');
        grad.addColorStop(1, '#141213');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

        // Subtle studio grid
        ctx.strokeStyle = 'rgba(230, 238, 82, 0.08)';
        ctx.lineWidth = 2;
        for (let x = 120; x < LOGICAL_W; x += 120) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, LOGICAL_H);
          ctx.stroke();
        }
        for (let y = 120; y < LOGICAL_H; y += 120) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(LOGICAL_W, y);
          ctx.stroke();
        }

        // Center viewfinder reticle
        ctx.strokeStyle = 'rgba(230, 238, 82, 0.25)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(LOGICAL_W / 2, LOGICAL_H * 0.44, 150, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.textAlign = 'center';
        ctx.font = '700 32px "IBM Plex Sans TC", sans-serif';
        ctx.fillText(
          isEn ? 'TAP "START CAMERA" OR UPLOAD PHOTO' : '點擊「開啟相機」或「上傳照片」',
          LOGICAL_W / 2,
          LOGICAL_H * 0.44 - 8
        );
        ctx.fillStyle = 'rgba(230,238,82,0.85)';
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.fillText(
          isEn ? 'DRAG STICKERS TO POSITION · 9:16 AR FRAME' : '可直接拖曳畫面上方貼紙預覽構圖',
          LOGICAL_W / 2,
          LOGICAL_H * 0.44 + 42
        );
        ctx.textAlign = 'left';
      }
      ctx.restore();

      // 2. Color Filter Grading Passes
      applyColorFilterOverlay(ctx, colorFilter);

      // 3. Draggable / Scalable Stickers (placed under HUD edge frame, over camera feed)
      for (const sticker of stickers) {
        drawSingleSticker(
          ctx,
          sticker,
          showSelectionOutline && sticker.id === selectedStickerId,
          kendamaImgRef.current,
          rippleImgRef.current
        );
      }

      // 4. TKO 2027 Branded AR Frame Overlay
      const p = AR_THEME_PALETTE[theme];

      // Top & bottom subtle readability scrims
      const topScrim = ctx.createLinearGradient(0, 0, 0, 340);
      topScrim.addColorStop(0, 'rgba(18, 16, 17, 0.72)');
      topScrim.addColorStop(1, 'rgba(18, 16, 17, 0)');
      ctx.fillStyle = topScrim;
      ctx.fillRect(0, 0, LOGICAL_W, 340);

      const bottomScrim = ctx.createLinearGradient(0, LOGICAL_H - 580, 0, LOGICAL_H);
      bottomScrim.addColorStop(0, 'rgba(18, 16, 17, 0)');
      bottomScrim.addColorStop(1, 'rgba(18, 16, 17, 0.82)');
      ctx.fillStyle = bottomScrim;
      ctx.fillRect(0, LOGICAL_H - 580, LOGICAL_W, 580);

      // Outer editorial border
      const inset = 46;
      ctx.strokeStyle =
        theme === 'foil' ? 'rgba(230, 238, 82, 0.42)' : 'rgba(255, 255, 255, 0.42)';
      ctx.lineWidth = 3;
      ctx.strokeRect(inset, inset, LOGICAL_W - inset * 2, LOGICAL_H - inset * 2);

      // Bold AR viewfinder corner brackets
      const bLen = 68;
      ctx.strokeStyle = p.frameAccent;
      ctx.lineWidth = 10;
      const drawCorner = (x: number, y: number, dx: number, dy: number) => {
        ctx.beginPath();
        ctx.moveTo(x + dx * bLen, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + dy * bLen);
        ctx.stroke();
      };
      drawCorner(inset, inset, 1, 1);
      drawCorner(LOGICAL_W - inset, inset, -1, 1);
      drawCorner(inset, LOGICAL_H - inset, 1, -1);
      drawCorner(LOGICAL_W - inset, LOGICAL_H - inset, -1, -1);

      // Top HUD Header
      ctx.fillStyle = p.badgeBg;
      ctx.fillRect(86, 86, 332, 48);
      // Live dot
      ctx.beginPath();
      ctx.arc(114, 110, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#F47026';
      ctx.fill();
      ctx.fillStyle = p.badgeFg;
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillText('2027 TKO · AR CAM', 136, 119);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 68px "Barlow Condensed", sans-serif';
      ctx.fillText('TAIWAN KENDAMA OPEN', 86, 206);

      // Top-right event date HUD
      ctx.textAlign = 'right';
      ctx.fillStyle = p.frameAccent;
      ctx.font = '700 32px "Antonio", sans-serif';
      ctx.fillText('2027.03.27–28', LOGICAL_W - 86, 118);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText('KAOHSIUNG, TW', LOGICAL_W - 86, 154);
      ctx.textAlign = 'left';

      // Bottom Competitor Pass HUD Card
      const cardX = 82;
      const cardW = LOGICAL_W - cardX * 2;
      const cardH = 340;
      const cardY = LOGICAL_H - 92 - cardH;

      ctx.fillStyle = p.cardBg;
      ctx.fillRect(cardX, cardY, cardW, cardH);
      ctx.strokeStyle = p.cardBorder;
      ctx.lineWidth = 5;
      ctx.strokeRect(cardX, cardY, cardW, cardH);

      // Badge inside card
      ctx.fillStyle = p.badgeBg;
      ctx.fillRect(cardX + 34, cardY + 30, isEn ? 268 : 254, 44);
      ctx.fillStyle = p.badgeFg;
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(isEn ? "I'M IN · AR PASS" : "I'M IN · 參戰實拍", cardX + 52, cardY + 60);

      // Right-aligned pass tier
      ctx.textAlign = 'right';
      ctx.fillStyle = p.textSub;
      ctx.font = '600 22px "IBM Plex Sans TC", sans-serif';
      const passLine = `${selectedPassName}${isStudent ? (isEn ? ' · Student' : ' · 學生') : ''}`;
      ctx.fillText(passLine.slice(0, 26), cardX + cardW - 34, cardY + 60);
      ctx.textAlign = 'left';

      // Player nickname
      ctx.fillStyle = p.textMain;
      ctx.font = '700 58px "IBM Plex Sans TC", sans-serif';
      ctx.fillText(displayHandle.slice(0, 18), cardX + 34, cardY + 144);

      // Division pills row
      ctx.font = '700 24px "IBM Plex Sans TC", sans-serif';
      let pillX = cardX + 34;
      const pillY = cardY + 172;
      const pillH = 44;
      const maxPillX = cardX + cardW - 34;
      for (const info of selectedDivInfos.slice(0, 4)) {
        const text = isEn ? info.enShort : info.zh;
        const w = ctx.measureText(text).width + 32;
        if (pillX + w > maxPillX) break;
        ctx.fillStyle = p.pillBg;
        ctx.fillRect(pillX, pillY, w, pillH);
        if (theme === 'foil') {
          ctx.strokeStyle = '#E6EE52';
          ctx.lineWidth = 2;
          ctx.strokeRect(pillX, pillY, w, pillH);
        }
        ctx.fillStyle = p.pillFg;
        ctx.fillText(text, pillX + 16, pillY + 30);
        pillX += w + 12;
      }

      // Divider & Logo footer inside bottom card
      ctx.strokeStyle =
        theme === 'foil' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(35, 31, 32, 0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cardX + 34, cardY + 244);
      ctx.lineTo(cardX + cardW - 34, cardY + 244);
      ctx.stroke();

      const logoImg = logoImgMapRef.current[p.logoHex];
      if (logoImg && logoImg.complete) {
        ctx.drawImage(logoImg, cardX + 34, cardY + 264, 240, 51);
      }

      ctx.textAlign = 'right';
      ctx.fillStyle = p.textSub;
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText('SOUTHKENDAMA.COM', cardX + cardW - 34, cardY + 298);
      ctx.textAlign = 'left';

      ctx.restore();
    },
    [
      cameraActive,
      colorFilter,
      displayHandle,
      facingMode,
      isEn,
      isStudent,
      selectedDivInfos,
      selectedPassName,
      selectedStickerId,
      stickers,
      theme,
      uploadedImage,
    ]
  );

  // Continuous 60fps animation loop for live preview canvas
  useEffect(() => {
    if (capturedDataUrl) return;
    let active = true;

    const tick = () => {
      if (!active) return;
      const canvas = previewCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderComposite(ctx, PREVIEW_W, PREVIEW_H, true);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [capturedDataUrl, renderComposite]);

  // Convert pointer client coordinates to 1080x1920 logical coordinates
  const toLogicalCoords = (clientX: number, clientY: number) => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
      y: ((clientY - rect.top) / rect.height) * LOGICAL_H,
    };
  };

  const hitTestSticker = (lx: number, ly: number): StickerItem | null => {
    for (let i = stickers.length - 1; i >= 0; i--) {
      const s = stickers[i];
      const radius = 155 * s.scale;
      const dx = lx - s.x;
      const dy = ly - s.y;
      if (dx * dx + dy * dy <= radius * radius) {
        return s;
      }
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (capturedDataUrl) return;
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);

    const pt = toLogicalCoords(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    const activePts: { x: number; y: number }[] = Array.from(pointersRef.current.values());

    if (activePts.length === 1) {
      const hit = hitTestSticker(pt.x, pt.y);
      if (hit) {
        setSelectedStickerId(hit.id);
        // Bring tapped sticker to front
        setStickers((prev) => [...prev.filter((item) => item.id !== hit.id), hit]);
        gestureRef.current = {
          mode: 'drag',
          stickerId: hit.id,
          startPointerX: pt.x,
          startPointerY: pt.y,
          startStickerX: hit.x,
          startStickerY: hit.y,
          startDist: 1,
          startAngle: 0,
          startScale: hit.scale,
          startRotation: hit.rotation,
        };
      } else {
        setSelectedStickerId(null);
        gestureRef.current.mode = null;
        gestureRef.current.stickerId = null;
      }
    } else if (activePts.length === 2) {
      // Pinch-to-zoom & rotate on selected sticker (or last sticker)
      const targetId = selectedStickerId || stickers[stickers.length - 1]?.id || null;
      const target = stickers.find((s) => s.id === targetId);
      if (target) {
        setSelectedStickerId(target.id);
        const [p1, p2] = activePts;
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
        const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
        gestureRef.current = {
          mode: 'pinch',
          stickerId: target.id,
          startPointerX: (p1.x + p2.x) / 2,
          startPointerY: (p1.y + p2.y) / 2,
          startStickerX: target.x,
          startStickerY: target.y,
          startDist: dist,
          startAngle: angle,
          startScale: target.scale,
          startRotation: target.rotation,
        };
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    const pt = toLogicalCoords(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, pt);

    const g = gestureRef.current;
    if (!g.mode || !g.stickerId) return;

    if (g.mode === 'drag' && pointersRef.current.size === 1) {
      const nextX = Math.min(LOGICAL_W - 60, Math.max(60, g.startStickerX + (pt.x - g.startPointerX)));
      const nextY = Math.min(LOGICAL_H - 60, Math.max(60, g.startStickerY + (pt.y - g.startPointerY)));
      setStickers((prev) =>
        prev.map((s) => (s.id === g.stickerId ? { ...s, x: nextX, y: nextY } : s))
      );
    } else if (g.mode === 'pinch' && pointersRef.current.size >= 2) {
      const pts: { x: number; y: number }[] = Array.from(pointersRef.current.values());
      const [p1, p2] = pts;
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const nextScale = Math.min(2.4, Math.max(0.45, g.startScale * (dist / g.startDist)));
      const nextRotation = g.startRotation + (angle - g.startAngle);
      setStickers((prev) =>
        prev.map((s) =>
          s.id === g.stickerId ? { ...s, scale: nextScale, rotation: nextRotation } : s
        )
      );
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size === 0) {
      gestureRef.current.mode = null;
      gestureRef.current.stickerId = null;
    }
  };

  // Capture crisp 1080x1920 IG Story PNG
  const handleCapturePhoto = async () => {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    setShutterFlash(true);
    window.setTimeout(() => setShutterFlash(false), 220);

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = LOGICAL_W;
    exportCanvas.height = LOGICAL_H;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    // Render without dashed selection outline
    renderComposite(ctx, LOGICAL_W, LOGICAL_H, false);

    const dataUrl = exportCanvas.toDataURL('image/png');
    const blob = await new Promise<Blob | null>((resolve) =>
      exportCanvas.toBlob((b) => resolve(b), 'image/png')
    );

    if (blob) {
      setCapturedBlob(blob);
      setCapturedDataUrl(dataUrl);
      setSelectedStickerId(null);
    }
  };

  const getFilename = () => {
    const safeHandle = displayHandle.replace(/[^a-zA-Z0-9_-]/g, '') || 'player';
    return `TKO2027-AR-Story-${safeHandle}.png`;
  };

  const triggerDownload = (blob: Blob, filename: string) => {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  };

  const handleSaveOrShareCaptured = async () => {
    if (!capturedBlob || !capturedDataUrl) return;
    const filename = getFilename();
    const mobile = isMobileDevice();
    const file = new File([capturedBlob], filename, { type: 'image/png' });
    const nav = navigator as Navigator & {
      canShare?: (data: { files?: File[] }) => boolean;
    };

    if (mobile && typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({
          files: [file],
          title: isEn ? '2027 TKO AR Story Photo' : '2027 TKO AR 濾鏡限動照',
          text: isEn
            ? 'See you at 2027 Taiwan Kendama Open! #2027TKO #TaiwanKendamaOpen'
            : '2027 臺灣劍玉公開賽高雄見！ #2027TKO #臺灣劍玉公開賽',
        });
        setStatusMessage(isEn ? 'Opened share sheet!' : '已開啟分享與存圖！');
        window.setTimeout(() => setStatusMessage(null), 2600);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    if (mobile) {
      onOpenLongPressModal(capturedBlob, capturedDataUrl);
      return;
    }

    triggerDownload(capturedBlob, filename);
    setStatusMessage(isEn ? '9:16 AR Story PNG Saved!' : '已下載 9:16 AR 限動照！');
    window.setTimeout(() => setStatusMessage(null), 2600);
  };

  const selectedSticker = stickers.find((s) => s.id === selectedStickerId) ?? null;

  return (
    <div className="tko-ar-camera-wrap">
      {/* Hidden video feed & photo upload input */}
      <video
        ref={videoRef}
        playsInline
        muted
        autoPlay
        style={{ display: 'none' }}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleUploadPhoto}
        style={{ display: 'none' }}
      />

      {/* Camera & Photo Source Controls */}
      <div className="tko-ar-toolbar">
        {!cameraActive ? (
          <button
            id="ar-start-camera-btn"
            type="button"
            disabled={cameraLoading}
            onClick={() => startCamera(facingMode)}
            className="btn btn-primary btn-sm"
            style={{ textTransform: 'uppercase' }}
          >
            <CameraIcon className="icon" />
            <span>
              {cameraLoading
                ? isEn
                  ? 'Starting Camera...'
                  : '開啟鏡頭中...'
                : isEn
                  ? 'Start Live Camera'
                  : '開啟即時相機'}
            </span>
          </button>
        ) : (
          <>
            <button
              id="ar-flip-camera-btn"
              type="button"
              onClick={handleToggleFacing}
              className="btn btn-sm tko-btn-outline"
            >
              <FlipCameraIcon className="icon" />
              <span>
                {facingMode === 'user'
                  ? isEn
                    ? 'Rear Cam'
                    : '切換後鏡頭'
                  : isEn
                    ? 'Front Cam'
                    : '切換前鏡頭'}
              </span>
            </button>
            <button
              id="ar-stop-camera-btn"
              type="button"
              onClick={stopCamera}
              className="btn btn-sm tko-btn-outline"
            >
              <XIcon className="icon" aria-hidden="true" />
              <span>{isEn ? 'Stop Cam' : '關閉相機'}</span>
            </button>
          </>
        )}

        <button
          id="ar-upload-photo-btn"
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="btn btn-sm tko-btn-outline"
        >
          <UploadPhotoIcon className="icon" />
          <span>{isEn ? 'Upload Photo' : '上傳照片套濾鏡'}</span>
        </button>
      </div>

      {/* Warning banner for In-App browsers or camera errors */}
      {cameraError && (
        <div className="tko-ar-alert" role="alert">
          {cameraError}
        </div>
      )}
      {!cameraError && isInAppBrowser() && !cameraActive && (
        <div className="tko-ar-alert tko-ar-alert--hint">
          {isEn
            ? 'Tip: In LINE/Instagram browsers, Safari or Chrome gives the smoothest camera experience. You can also upload a photo directly.'
            : '小提醒：在 LINE / IG 內建瀏覽器若無法開啟鏡頭，可點右上角以 Safari / Chrome 開啟，或直接點「上傳照片套濾鏡」。'}
        </div>
      )}

      {/* Main 9:16 Interactive Viewfinder */}
      <div className="tko-ar-stage-wrap">
        <div className="tko-ar-stage">
          {capturedDataUrl ? (
            <img
              src={capturedDataUrl}
              alt={isEn ? 'Captured 9:16 TKO AR Story Photo' : '拍攝完成的 9:16 TKO AR 限動照'}
              className="tko-ar-canvas"
            />
          ) : (
            <canvas
              ref={previewCanvasRef}
              width={PREVIEW_W}
              height={PREVIEW_H}
              className="tko-ar-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
            />
          )}
          {shutterFlash && <div className="tko-ar-flash" aria-hidden="true" />}
        </div>

        {/* Shutter / Retake Bar */}
        <div className="tko-ar-shutter-bar">
          {!capturedDataUrl ? (
            <button
              id="ar-shutter-btn"
              type="button"
              onClick={handleCapturePhoto}
              className="tko-ar-shutter-btn"
              aria-label={isEn ? 'Take 9:16 AR Story Photo' : '拍攝 9:16 AR 限動照'}
              title={isEn ? 'Capture 9:16 Story Photo' : '拍攝 9:16 限動照'}
            >
              <span className="tko-ar-shutter-inner" />
            </button>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', width: '100%' }}>
              <button
                id="ar-retake-btn"
                type="button"
                onClick={() => {
                  setCapturedDataUrl(null);
                  setCapturedBlob(null);
                }}
                className="btn btn-sm tko-btn-outline"
              >
                <RetakeIcon className="icon" />
                <span>{isEn ? 'Retake' : '重新拍攝'}</span>
              </button>
              <button
                id="ar-save-photo-btn"
                type="button"
                onClick={handleSaveOrShareCaptured}
                className="btn btn-primary btn-sm"
                style={{ textTransform: 'uppercase' }}
              >
                {statusMessage ? (
                  <>
                    <CheckIcon className="icon" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </>
                ) : (
                  <>
                    {isMobileDevice() ? (
                      <ShareIcon className="icon" aria-hidden="true" />
                    ) : (
                      <DownloadIcon className="icon" aria-hidden="true" />
                    )}
                    <span>{isEn ? 'Save / Share 9:16' : '下載 / 分享 9:16'}</span>
                  </>
                )}
              </button>
              <button
                id="ar-longpress-btn"
                type="button"
                onClick={() => {
                  if (capturedBlob && capturedDataUrl) {
                    onOpenLongPressModal(capturedBlob, capturedDataUrl);
                  }
                }}
                className="btn btn-sm tko-btn-outline"
              >
                <SmartphoneIcon className="icon" style={{ color: 'var(--tko-amber-dark)' }} aria-hidden="true" />
                <span>{isEn ? 'Long-Press Save' : '長按存相簿'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Selected Sticker Transform Controls */}
      {!capturedDataUrl && selectedSticker && (
        <div className="tko-ar-sticker-editor">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span className="tko-mono" style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
              {isEn ? 'SELECTED STICKER (DRAG OR PINCH)' : '調整選中貼紙（可直接在畫面拖曳／雙指縮放）'}
            </span>
            <button
              type="button"
              onClick={handleRemoveSelectedSticker}
              className="btn btn-xs tko-btn-outline"
              style={{ color: '#c62828', borderColor: 'rgba(198,40,40,0.35)' }}
            >
              <XIcon className="icon" aria-hidden="true" />
              <span>{isEn ? 'Remove' : '移除'}</span>
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.75rem' }}>
              <span className="tko-mono" style={{ color: 'var(--tko-muted)' }}>
                {isEn ? `Scale ${Math.round(selectedSticker.scale * 100)}%` : `縮放 ${Math.round(selectedSticker.scale * 100)}%`}
              </span>
              <input
                type="range"
                min={0.45}
                max={2.2}
                step={0.05}
                value={selectedSticker.scale}
                onChange={(e) => handleUpdateSelectedSticker({ scale: Number(e.target.value) })}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.75rem' }}>
              <span className="tko-mono" style={{ color: 'var(--tko-muted)' }}>
                {isEn
                  ? `Rotate ${Math.round((selectedSticker.rotation * 180) / Math.PI)}°`
                  : `旋轉 ${Math.round((selectedSticker.rotation * 180) / Math.PI)}°`}
              </span>
              <input
                type="range"
                min={-Math.PI}
                max={Math.PI}
                step={0.05}
                value={selectedSticker.rotation}
                onChange={(e) => handleUpdateSelectedSticker({ rotation: Number(e.target.value) })}
              />
            </label>
          </div>
        </div>
      )}

      {/* Color Filter Selector */}
      {!capturedDataUrl && (
        <div className="tko-ar-panel">
          <span className="tko-mono tko-ar-panel-label">
            {isEn ? 'Color Filter' : '色彩濾鏡'}
          </span>
          <div className="tko-ar-pill-row">
            {COLOR_FILTERS.map((f) => {
              const active = colorFilter === f.id;
              return (
                <button
                  key={f.id}
                  id={`ar-filter-${f.id}`}
                  type="button"
                  onClick={() => setColorFilter(f.id)}
                  className="btn btn-xs tko-btn-outline tko-mono"
                  style={{
                    borderColor: active ? 'var(--tko-foil)' : 'rgba(35,31,32,0.16)',
                    boxShadow: active ? '0 0 0 2px rgba(244,112,38,0.65)' : undefined,
                  }}
                >
                  <span
                    style={{
                      width: '0.75rem',
                      height: '0.75rem',
                      borderRadius: '9999px',
                      background: f.swatch,
                      border: '1px solid rgba(35,31,32,0.28)',
                      flexShrink: 0,
                    }}
                  />
                  <span>{isEn ? f.labelEn : f.labelZh}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sticker Picker */}
      {!capturedDataUrl && (
        <div className="tko-ar-panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <span className="tko-mono tko-ar-panel-label" style={{ marginBottom: 0 }}>
              {isEn ? 'Add AR Stickers (Tap to add, drag to move)' : '新增貼紙（點擊加入，畫面內可拖曳縮放）'}
            </span>
            {stickers.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setStickers([]);
                  setSelectedStickerId(null);
                }}
                className="tko-mono"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  color: 'var(--tko-muted)',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                {isEn ? 'Clear All' : '清空貼紙'}
              </button>
            )}
          </div>
          <div className="tko-ar-pill-row" style={{ marginTop: '0.5rem' }}>
            {STICKER_PRESETS.map((preset) => (
              <button
                key={preset.kind}
                id={`ar-add-sticker-${preset.kind}`}
                type="button"
                onClick={() => handleAddSticker(preset.kind)}
                className="chip"
                style={{ fontSize: '0.75rem', paddingBlock: '0.375rem' }}
              >
                <span>+ {isEn ? preset.labelEn : preset.labelZh}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ArCameraFilter;
