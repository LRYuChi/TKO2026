import React, { useState, useEffect, useRef } from 'react';
import DownloadIcon from '@master/icons-react/native/16/soft/download';
import SparklesIcon from '@master/icons-react/native/16/soft/sparkles';
import CheckIcon from '@master/icons-react/native/16/soft/check';
import SmartphoneIcon from '@master/icons-react/native/16/soft/smartphone';
import ShareIcon from '@master/icons-react/native/16/soft/share';
import XIcon from '@master/icons-react/native/16/soft/x';
import { TkoBrandLogo } from './BrandMotifs';
import ArCameraFilter from './ArCameraFilter';
import { DivisionId } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface StoryCardGeneratorProps {
  selectedDivision: DivisionId;
  selectedPassName: string;
  isStudent: boolean;
}

type StoryTheme = 'lemon' | 'foil' | 'ivory';

const DIVISION_ORDER = [
  'novice',
  'beginner',
  'advanced',
  'challenge',
  'freestyle_open',
  'freestyle_pro',
] as const;

const DIVISION_LABELS: Record<string, { zh: string; en: string; enShort: string }> = {
  novice: { zh: '新手組', en: 'NOVICE', enShort: 'Novice' },
  beginner: { zh: '初階組', en: 'BEGINNER', enShort: 'Beginner' },
  advanced: { zh: '進階組', en: 'ADVANCED', enShort: 'Advanced' },
  challenge: { zh: '挑戰組', en: 'CHALLENGE', enShort: 'Challenge' },
  freestyle_open: { zh: 'Freestyle 公開組', en: 'FREESTYLE OPEN', enShort: 'Freestyle Open' },
  freestyle_pro: { zh: 'Freestyle PRO 組', en: 'FREESTYLE PRO', enShort: 'Freestyle PRO' },
};

const TKO_LOGO_SVG_STRING = (fillHex: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 125.73 26.56" fill="${fillHex}"><g transform="translate(290.82, 906.96) rotate(180)"><path d="M 247.4375 894.402344 C 252.183594 894.402344 255.660156 894.777344 255.660156 897.605469 C 255.660156 899.871094 253.617188 900.234375 253.617188 900.234375 L 288.597656 900.234375 C 288.597656 897.992188 290.324219 887.050781 272.511719 887.050781 C 254.285156 887.050781 246.53125 892.546875 234.261719 893.839844 L 230.40625 895.742188 C 237.417969 895.105469 242.082031 894.402344 247.4375 894.402344 "/><path d="M 218.210938 880.894531 L 165.59375 880.894531 C 165.59375 881.957031 172.410156 887.960938 183.371094 892.265625 C 186.253906 891.058594 190.28125 890.308594 194.742188 890.308594 C 203.460938 890.308594 210.535156 893.175781 210.609375 896.722656 C 213.539062 896.6875 216.195312 896.613281 218.625 896.515625 L 221.730469 893.421875 C 213.8125 891.753906 211.464844 887.484375 211.464844 885.363281 C 211.464844 881.699219 218.210938 880.894531 218.210938 880.894531 "/><path d="M 234.261719 893.839844 L 260.527344 880.894531 L 234.28125 880.894531 L 221.726562 893.417969 C 223.785156 893.851562 226.210938 894.113281 229.074219 894.113281 C 230.910156 894.113281 232.625 894.011719 234.261719 893.839844 "/><path d="M 208.660156 906.457031 L 230.40625 895.742188 C 227.105469 896.039062 223.285156 896.324219 218.628906 896.515625 Z M 208.660156 906.457031 "/><path d="M 183.371094 892.265625 C 180.589844 893.433594 178.875 895.023438 178.875 896.777344 C 178.875 900.347656 185.980469 903.242188 194.742188 903.242188 C 203.507812 903.242188 210.609375 900.347656 210.609375 896.777344 C 210.609375 896.757812 210.609375 896.738281 210.609375 896.722656 C 209.292969 896.738281 207.921875 896.746094 206.488281 896.746094 C 197.710938 896.746094 189.824219 894.800781 183.371094 892.265625 "/></g></svg>`;

function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const ua = navigator.userAgent || '';
  return coarse || /iPhone|iPad|iPod|Android|Line|Instagram|FBAN|FBAV/i.test(ua);
}

const StoryCardGenerator: React.FC<StoryCardGeneratorProps> = ({
  selectedDivision,
  selectedPassName,
  isStudent,
}) => {
  const { isEn } = useLanguage();
  const [mode, setMode] = useState<'card' | 'camera'>('camera');
  const [playerName, setPlayerName] = useState('');
  const [cardDivisions, setCardDivisions] = useState<string[]>([selectedDivision]);
  const [theme, setTheme] = useState<StoryTheme>('lemon');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [mobilePreviewUrl, setMobilePreviewUrl] = useState<string | null>(null);
  const [mobilePreviewBlob, setMobilePreviewBlob] = useState<Blob | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    setCardDivisions((prev) => {
      const freestyleOnly = prev.filter((id) => id.startsWith('freestyle_'));
      return [selectedDivision, ...freestyleOnly];
    });
  }, [selectedDivision]);

  // Synchronize native <dialog> top-layer modal with mobilePreviewUrl state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mobilePreviewUrl) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobilePreviewUrl]);

  const toggleDivision = (key: string) => {
    setCardDivisions((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== key);
      }
      const next = [...prev, key];
      return DIVISION_ORDER.filter((id) => next.includes(id));
    });
  };

  const displayHandle = playerName.trim() || '@KENDAMA_PLAYER';
  const selectedDivInfos = DIVISION_ORDER.filter((id) => cardDivisions.includes(id)).map(
    (id) => DIVISION_LABELS[id]
  );

  const themeConfig: Record<
    StoryTheme,
    {
      labelZh: string;
      labelEn: string;
      bg: string;
      fg: string;
      accent: string;
      sub: string;
      ring: string;
      badgeBg: string;
      badgeFg: string;
      pillBg: string;
      pillFg: string;
      previewStyle: React.CSSProperties;
    }
  > = {
    lemon: {
      labelZh: '亮黃',
      labelEn: 'Lemon',
      bg: '#E6EE52',
      fg: '#231F20',
      accent: '#F47026',
      sub: '#524D3A',
      ring: 'rgba(255,255,255,0.45)',
      badgeBg: '#231F20',
      badgeFg: '#E6EE52',
      pillBg: '#231F20',
      pillFg: '#E6EE52',
      previewStyle: { backgroundColor: '#E6EE52', color: '#231F20' },
    },
    foil: {
      labelZh: '暗黑',
      labelEn: 'Dark',
      bg: '#181617',
      fg: '#FFFFFF',
      accent: '#E6EE52',
      sub: 'rgba(255,255,255,0.62)',
      ring: 'rgba(230,238,82,0.14)',
      badgeBg: '#E6EE52',
      badgeFg: '#231F20',
      pillBg: 'rgba(230,238,82,0.16)',
      pillFg: '#E6EE52',
      previewStyle: {
        background: 'radial-gradient(120% 90% at 15% 0%, #2D292A 0%, #1D1A1B 52%, #141213 100%)',
        color: '#FFFFFF',
        borderColor: 'rgba(255,255,255,0.16)',
      },
    },
    ivory: {
      labelZh: '象牙白',
      labelEn: 'Ivory',
      bg: '#F7F7F5',
      fg: '#231F20',
      accent: '#F47026',
      sub: '#5D5A55',
      ring: 'rgba(230,238,82,0.75)',
      badgeBg: '#F47026',
      badgeFg: '#FFFFFF',
      pillBg: '#231F20',
      pillFg: '#E6EE52',
      previewStyle: { backgroundColor: '#F7F7F5', color: '#231F20' },
    },
  };

  const t = themeConfig[theme];

  const renderStoryCanvas = async (): Promise<{ blob: Blob; dataUrl: string; filename: string }> => {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.strokeStyle = t.ring;
    ctx.lineWidth = 28;
    [220, 380, 560, 760].forEach((r) => {
      ctx.beginPath();
      ctx.arc(860, 520, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.strokeStyle = theme === 'foil' ? 'rgba(255,255,255,0.18)' : 'rgba(35,31,32,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, 952, 1792);

    ctx.fillStyle = t.accent;
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText('OFFICIAL COMPETITOR PASS  ·  2027 TKO', 112, 165);

    ctx.fillStyle = t.fg;
    ctx.font = '300 130px "Antonio", sans-serif';
    ctx.fillText('2027', 112, 326);

    ctx.font = '800 144px "Barlow Condensed", sans-serif';
    ctx.fillText('TAIWAN', 112, 470);

    ctx.fillStyle = t.accent;
    ctx.font = '800 84px "Barlow Condensed", sans-serif';
    ctx.fillText('KENDAMA OPEN', 112, 565);

    ctx.fillStyle = t.sub;
    ctx.font = '600 34px "IBM Plex Sans TC", sans-serif';
    ctx.fillText(
      isEn ? 'KAOHSIUNG, TAIWAN · MARCH 27–28' : '臺灣劍玉公開賽 · 高雄 KAOHSIUNG',
      112,
      630
    );

    const ticketY = 696;
    const ticketH = 636;
    ctx.fillStyle = theme === 'foil' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.86)';
    ctx.fillRect(112, ticketY, 856, ticketH);
    ctx.strokeStyle = t.fg;
    ctx.lineWidth = 4;
    ctx.strokeRect(112, ticketY, 856, ticketH);

    ctx.fillStyle = t.badgeBg;
    ctx.fillRect(160, ticketY + 48, isEn ? 410 : 360, 58);
    ctx.fillStyle = t.badgeFg;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText(isEn ? "I'M IN · READY TO COMPETE" : "I'M IN · 參戰宣言", 184, ticketY + 86);

    ctx.fillStyle = theme === 'foil' ? '#FFFFFF' : '#231F20';
    ctx.font = '700 68px "IBM Plex Sans TC", sans-serif';
    ctx.fillText(displayHandle.slice(0, 18), 160, ticketY + 200);

    ctx.strokeStyle = theme === 'foil' ? 'rgba(255,255,255,0.2)' : 'rgba(35,31,32,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, ticketY + 246);
    ctx.lineTo(920, ticketY + 246);
    ctx.stroke();

    ctx.fillStyle = t.accent;
    ctx.font = '700 24px "JetBrains Mono", monospace';
    const divHeader =
      selectedDivInfos.length === 1
        ? `${selectedDivInfos[0].en} DIVISION`
        : `COMPETING IN ${selectedDivInfos.length} DIVISIONS`;
    ctx.fillText(divHeader, 160, ticketY + 298);

    if (selectedDivInfos.length === 1) {
      ctx.fillStyle = theme === 'foil' ? '#FFFFFF' : '#231F20';
      ctx.font = '700 58px "IBM Plex Sans TC", sans-serif';
      ctx.fillText(
        isEn ? selectedDivInfos[0].enShort : selectedDivInfos[0].zh,
        160,
        ticketY + 382
      );
    } else {
      ctx.font = '700 30px "IBM Plex Sans TC", sans-serif';
      let cursorX = 160;
      let cursorY = ticketY + 330;
      const maxX = 918;
      const pillH = 56;
      const gapX = 14;
      const gapY = 14;

      for (const info of selectedDivInfos) {
        const labelText = isEn ? info.enShort : info.zh;
        const textW = ctx.measureText(labelText).width;
        const pillW = textW + 40;
        if (cursorX + pillW > maxX && cursorX > 160) {
          cursorX = 160;
          cursorY += pillH + gapY;
        }
        ctx.fillStyle = t.pillBg;
        ctx.fillRect(cursorX, cursorY, pillW, pillH);
        if (theme === 'foil') {
          ctx.strokeStyle = '#E6EE52';
          ctx.lineWidth = 2;
          ctx.strokeRect(cursorX, cursorY, pillW, pillH);
        }
        ctx.fillStyle = t.pillFg;
        ctx.fillText(labelText, cursorX + 20, cursorY + 39);
        cursorX += pillW + gapX;
      }
    }

    ctx.fillStyle = t.sub;
    ctx.font = '500 27px "IBM Plex Sans TC", sans-serif';
    const passLine = `${selectedPassName}${
      isStudent ? (isEn ? ' · Student Discount' : ' · 學生專屬優惠') : ''
    }`;
    ctx.fillText(passLine, 160, ticketY + ticketH - 40);

    ctx.fillStyle = theme === 'lemon' ? '#FFFFFF' : t.accent;
    ctx.font = '700 220px "Antonio", sans-serif';
    ctx.fillText('3', 112, 1590);

    ctx.fillStyle = t.accent;
    ctx.font = '700 44px "Barlow Condensed", sans-serif';
    ctx.fillText('MARCH · 2027', 235, 1485);

    ctx.fillStyle = t.fg;
    ctx.font = '700 96px "Antonio", sans-serif';
    ctx.fillText('27 / 28', 235, 1585);

    ctx.fillStyle = t.sub;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('ORGANIZER: SOUTH KENDAMA  ·  CO-ORGANIZER: CENTRAL KENDAMA', 112, 1682, 856);

    const logoSvg = TKO_LOGO_SVG_STRING(theme === 'foil' ? '#E6EE52' : '#231F20');
    const logoImg = new Image();
    const logoBlob = new Blob([logoSvg], { type: 'image/svg+xml;charset=utf-8' });
    const logoUrl = URL.createObjectURL(logoBlob);

    await new Promise<void>((resolve) => {
      logoImg.onload = () => {
        ctx.drawImage(logoImg, 112, 1732, 340, 72);
        URL.revokeObjectURL(logoUrl);
        resolve();
      };
      logoImg.onerror = () => {
        URL.revokeObjectURL(logoUrl);
        resolve();
      };
      logoImg.src = logoUrl;
    });

    ctx.fillStyle = t.sub;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('SOUTHKENDAMA.COM', 968, 1780);
    ctx.textAlign = 'left';

    const safeHandle = displayHandle.replace(/[^a-zA-Z0-9_-]/g, '') || 'player';
    const filename = `TKO2027-Story-${safeHandle}.png`;
    const dataUrl = canvas.toDataURL('image/png');
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png');
    });

    return { blob, dataUrl, filename };
  };

  const triggerBlobDownload = (blob: Blob, filename: string) => {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  };

  const handleSaveOrDownload = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const { blob, dataUrl, filename } = await renderStoryCanvas();
      setMobilePreviewBlob(blob);

      const mobile = isMobileDevice();
      const file = new File([blob], filename, { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data: { files?: File[] }) => boolean;
      };

      if (mobile && typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
        try {
          await nav.share({
            files: [file],
            title: isEn ? '2027 TKO Competitor Story Pass' : '2027 TKO 臺灣劍玉公開賽參戰卡',
            text: isEn
              ? 'See you in Kaohsiung on March 27–28, 2027! #2027TKO #TaiwanKendamaOpen'
              : '2027/3/27–28 高雄見！ #2027TKO #臺灣劍玉公開賽',
          });
          setStatusMessage(isEn ? 'Opened share sheet!' : '已開啟分享與存圖！');
          window.setTimeout(() => setStatusMessage(null), 2800);
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
        }
      }

      if (mobile) {
        setMobilePreviewUrl(dataUrl);
        return;
      }

      triggerBlobDownload(blob, filename);
      setStatusMessage(isEn ? '9:16 Story PNG Saved!' : '已下載 9:16 限動圖！');
      window.setTimeout(() => setStatusMessage(null), 2800);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpenLongPressModal = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const { blob, dataUrl } = await renderStoryCanvas();
      setMobilePreviewBlob(blob);
      setMobilePreviewUrl(dataUrl);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleModalDirectDownload = () => {
    if (!mobilePreviewBlob) return;
    const safeHandle = displayHandle.replace(/[^a-zA-Z0-9_-]/g, '') || 'player';
    triggerBlobDownload(mobilePreviewBlob, `TKO2027-Story-${safeHandle}.png`);
  };

  const handleModalNativeShare = async () => {
    if (!mobilePreviewBlob) return;
    const safeHandle = displayHandle.replace(/[^a-zA-Z0-9_-]/g, '') || 'player';
    const file = new File([mobilePreviewBlob], `TKO2027-Story-${safeHandle}.png`, {
      type: 'image/png',
    });
    const nav = navigator as Navigator & {
      canShare?: (data: { files?: File[] }) => boolean;
    };
    if (typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({
          files: [file],
          title: isEn ? '2027 TKO Story Pass' : '2027 TKO 參戰預覽卡',
        });
      } catch {
        // Dismissed
      }
    }
  };

  return (
    <div id="story-card-builder" className="card tko-card tko-story-builder">
      <div className="tko-story-grid">
        {/* Controls Column */}
        <div className="tko-story-controls">
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <span className="badge tko-badge-lemon">
                <SparklesIcon className="icon" aria-hidden="true" />
                <span>
                  {mode === 'camera'
                    ? isEn
                      ? 'LIVE AR CAMERA · 9:16 STORY FILTER'
                      : 'AR 拍照濾鏡 · 9:16 限動實拍'
                    : isEn
                      ? 'IG STORY PASS GENERATOR'
                      : 'IG STORY PASS · 專屬參戰限動卡'}
                </span>
              </span>
            </div>

            {/* Mode Switcher Tabs */}
            <div
              className="tko-story-mode-tabs"
              role="tablist"
              aria-label={isEn ? 'Story generator mode' : '限動製作模式'}
            >
              <button
                id="story-mode-camera"
                type="button"
                role="tab"
                aria-selected={mode === 'camera'}
                onClick={() => setMode('camera')}
                className={`tko-story-mode-tab${mode === 'camera' ? ' tko-story-mode-tab--active' : ''}`}
              >
                <span>{isEn ? 'AR Camera Filter' : 'AR 拍照濾鏡'}</span>
                <span className="tko-story-mode-pill tko-mono">LIVE</span>
              </button>
              <button
                id="story-mode-card"
                type="button"
                role="tab"
                aria-selected={mode === 'card'}
                onClick={() => setMode('card')}
                className={`tko-story-mode-tab${mode === 'card' ? ' tko-story-mode-tab--active' : ''}`}
              >
                <span>{isEn ? 'Story Pass Card' : '參戰限動卡'}</span>
              </button>
            </div>

            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--tko-foil)', marginBottom: '0.5rem' }}>
              {mode === 'camera'
                ? isEn
                  ? 'Snap Your 2027 TKO AR Story'
                  : '拍攝你的 2027 TKO AR 濾鏡限動'
                : isEn
                  ? 'Create Your 2027 TKO Story Pass'
                  : '製作你的 2027 TKO 參戰預覽卡'}
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--tko-muted)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
              {mode === 'camera'
                ? isEn
                  ? 'Open your front or rear camera (or upload a photo), apply TKO 2027 frames, color filters, and drag/pinch stickers, then capture a crisp 9:16 IG Story.'
                  : '開啟前／後鏡頭（或上傳照片），即時套用 TKO 2027 視覺相框、色彩濾鏡與可拖曳縮放的劍玉貼紙，一鍵輸出 9:16 高畫質限動照！'
                : isEn
                  ? 'Enter your player handle, pick one or multiple divisions, choose a theme, and save a crisp 9:16 IG Story card to share with the kendama community.'
                  : '輸入暱稱或 IG 帳號、複選參賽組別並挑選配色，一鍵儲存 9:16 高畫質限時動態圖，號召全台劍友高雄見！'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Handle Input using Master UI Field + Input */}
              <label className="field" htmlFor="story-player-name">
                <span
                  className="tko-mono"
                  style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--tko-foil)' }}
                >
                  {isEn ? 'Player Name / Instagram Handle' : '選手暱稱 / IG 帳號'}
                </span>
                <input
                  id="story-player-name"
                  type="text"
                  maxLength={24}
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder={isEn ? 'e.g. @south_kendama' : '例如：@south_kendama'}
                  className="input input-lg"
                />
              </label>

              {/* Multi-Select Division Selector using Master UI Chips */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span
                    className="tko-mono"
                    style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--tko-foil)' }}
                  >
                    {isEn ? 'Divisions (Multi-Select)' : '宣告參賽組別（可複選）'}
                  </span>
                  <span
                    className="tko-mono"
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      color: 'var(--tko-amber-dark)',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    {isEn ? `${cardDivisions.length} selected` : `已選 ${cardDivisions.length} 項`}
                  </span>
                </div>
                <div
                  className="tko-story-divisions-grid"
                  role="group"
                  aria-label={isEn ? 'Select divisions' : '宣告參賽組別'}
                >
                  {DIVISION_ORDER.map((key) => {
                    const val = DIVISION_LABELS[key];
                    const isSelected = cardDivisions.includes(key);
                    return (
                      <button
                        key={key}
                        id={`story-div-${key}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleDivision(key)}
                        className="chip"
                        style={{
                          width: '100%',
                          justifyContent: 'center',
                          paddingBlock: '0.625rem',
                          fontSize: '0.75rem',
                        }}
                      >
                        {isSelected && <CheckIcon className="icon" aria-hidden="true" />}
                        <span>{isEn ? val.enShort : val.zh}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Theme Switcher */}
              <div>
                <span
                  className="tko-mono"
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--tko-foil)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {isEn ? 'Card Theme' : '卡片配色'}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
                  {(['lemon', 'foil', 'ivory'] as StoryTheme[]).map((key) => (
                    <button
                      key={key}
                      id={`story-theme-${key}`}
                      type="button"
                      onClick={() => setTheme(key)}
                      className="btn btn-sm tko-btn-outline tko-mono"
                      style={{
                        borderColor: theme === key ? 'var(--tko-foil)' : 'rgba(35,31,32,0.16)',
                        boxShadow: theme === key ? '0 0 0 2px rgba(244,112,38,0.65)' : undefined,
                      }}
                    >
                      <span
                        style={{
                          width: '0.875rem',
                          height: '0.875rem',
                          border: '1px solid rgba(35,31,32,0.28)',
                          backgroundColor: themeConfig[key].bg,
                        }}
                      />
                      <span>{isEn ? themeConfig[key].labelEn : themeConfig[key].labelZh}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(35, 31, 32, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {mode === 'card' ? (
              <>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    id="download-story-card-btn"
                    type="button"
                    disabled={isGenerating}
                    onClick={handleSaveOrDownload}
                    className="btn btn-primary btn-lg"
                    style={{ flex: '1 1 220px', justifyContent: 'center', textTransform: 'uppercase' }}
                  >
                    {statusMessage ? (
                      <>
                        <CheckIcon className="icon" aria-hidden="true" />
                        <span>{statusMessage}</span>
                      </>
                    ) : (
                      <>
                        <DownloadIcon className="icon" aria-hidden="true" />
                        <span>
                          {isGenerating
                            ? isEn
                              ? 'Generating PNG...'
                              : '生成高畫質圖檔中...'
                            : isEn
                              ? 'Save 9:16 Story PNG'
                              : '下載 / 儲存 9:16 限動圖'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    id="open-mobile-save-modal-btn"
                    type="button"
                    disabled={isGenerating}
                    onClick={handleOpenLongPressModal}
                    className="btn tko-btn-outline btn-lg"
                  >
                    <SmartphoneIcon className="icon" style={{ color: 'var(--tko-amber-dark)' }} aria-hidden="true" />
                    <span>{isEn ? 'Mobile Long-Press Save' : '手機長按存相簿'}</span>
                  </button>
                </div>

                <p className="tko-mono" style={{ fontSize: '0.6875rem', color: 'var(--tko-muted)' }}>
                  {isEn
                    ? 'Supports direct save on iOS & Android. In LINE / Instagram browsers, tap "Mobile Long-Press Save".'
                    : '支援 iOS / Android 直接儲存；使用 LINE / IG 內建瀏覽器時，點「手機長按存相簿」最穩定。'}
                </p>
              </>
            ) : (
              <p className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-muted)', lineHeight: 1.6 }}>
                {isEn
                  ? 'All edits above (nickname, divisions, theme) sync live to the AR camera frame. Drag stickers on the viewfinder, pinch or use sliders to resize, then hit the shutter button to export a 1080×1920 IG Story PNG.'
                  : '上方輸入的暱稱、參賽組別與配色都會即時同步到右側 AR 相框。可直接在觀景窗拖曳／雙指縮放貼紙，按下快門即可輸出 1080×1920 高畫質限動照！'}
              </p>
            )}
          </div>
        </div>

        {/* Live 9:16 Preview / AR Camera Column */}
        <div className="tko-story-preview-col">
          {mode === 'camera' ? (
            <ArCameraFilter
              theme={theme}
              displayHandle={displayHandle}
              selectedDivInfos={selectedDivInfos}
              selectedPassName={selectedPassName}
              isStudent={isStudent}
              onOpenLongPressModal={(blob, dataUrl) => {
                setMobilePreviewBlob(blob);
                setMobilePreviewUrl(dataUrl);
              }}
            />
          ) : (
            <>
              <div className="tko-story-phone" style={t.previewStyle}>
            <div
              style={{
                position: 'absolute',
                right: '-4rem',
                top: '-3rem',
                width: '14rem',
                height: '14rem',
                borderRadius: '9999px',
                border: `10px solid ${t.ring}`,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: '-6rem',
                top: '-5rem',
                width: '18rem',
                height: '18rem',
                borderRadius: '9999px',
                border: `8px solid ${t.ring}`,
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'relative', zIndex: 10 }}>
              <div
                className="tko-mono"
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                  color: t.accent,
                }}
              >
                2027 TKO · COMPETITOR PASS
              </div>
              <div className="tko-display" style={{ fontWeight: 200, fontSize: '1.875rem', lineHeight: 1 }}>
                2027
              </div>
              <div className="tko-heading" style={{ fontWeight: 800, fontSize: '2.25rem', lineHeight: 0.9 }}>
                TAIWAN
              </div>
              <div className="tko-heading" style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '0.04em', color: t.accent }}>
                KENDAMA OPEN
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 10,
                padding: '0.875rem',
                border: `2px solid ${t.fg}`,
                marginBlock: '0.5rem',
                backgroundColor:
                  theme === 'foil' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.88)',
              }}
            >
              <span
                className="tko-mono"
                style={{
                  display: 'inline-block',
                  padding: '0.125rem 0.5rem',
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '0.375rem',
                  backgroundColor: t.badgeBg,
                  color: t.badgeFg,
                }}
              >
                {isEn ? "I'M IN · READY" : "I'M IN · 參戰宣言"}
              </span>
              <div style={{ fontWeight: 700, fontSize: '1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '0.5rem' }}>
                {displayHandle}
              </div>
              <div style={{ paddingTop: '0.5rem', borderTop: '1px solid color-mix(in srgb, currentColor 15%, transparent)' }}>
                <div
                  className="tko-mono"
                  style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.25rem', color: t.accent }}
                >
                  {selectedDivInfos.length === 1
                    ? `${selectedDivInfos[0].en} DIVISION`
                    : `COMPETING IN ${selectedDivInfos.length} DIVISIONS`}
                </div>

                {selectedDivInfos.length === 1 ? (
                  <div style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.3 }}>
                    {isEn ? selectedDivInfos[0].enShort : selectedDivInfos[0].zh}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                    {selectedDivInfos.map((info) => (
                      <span
                        key={info.en}
                        style={{
                          padding: '2px 6px',
                          fontSize: '10px',
                          fontWeight: 700,
                          lineHeight: 1.2,
                          backgroundColor: t.pillBg,
                          color: t.pillFg,
                          border: theme === 'foil' ? '1px solid #E6EE52' : undefined,
                        }}
                      >
                        {isEn ? info.enShort : info.zh}
                      </span>
                    ))}
                  </div>
                )}

                <div style={{ fontSize: '10px', opacity: 0.7, marginTop: '0.375rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {selectedPassName}
                  {isStudent ? (isEn ? ' · Student' : ' · 學生優惠') : ''}
                </div>
              </div>
            </div>

            <div style={{ position: 'relative', zIndex: 10 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.375rem' }}>
                  <span
                    className="tko-display"
                    style={{
                      fontWeight: 700,
                      fontSize: '2.25rem',
                      lineHeight: 1,
                      color: theme === 'lemon' ? '#FFFFFF' : t.accent,
                    }}
                  >
                    3
                  </span>
                  <div style={{ lineHeight: 1 }}>
                    <div
                      className="tko-heading"
                      style={{ fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: t.accent }}
                    >
                      MARCH
                    </div>
                    <div className="tko-display" style={{ fontWeight: 700, fontSize: '1.125rem' }}>
                      27 / 28
                    </div>
                  </div>
                </div>
                <span className="tko-mono" style={{ fontSize: '9px', opacity: 0.7, textTransform: 'uppercase' }}>
                  KAOHSIUNG
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.625rem',
                  borderTop: '1px solid color-mix(in srgb, currentColor 15%, transparent)',
                }}
              >
                <TkoBrandLogo
                  style={{
                    height: '0.875rem',
                    width: 'auto',
                    color: theme === 'foil' ? 'var(--tko-lemon)' : 'var(--tko-foil)',
                  }}
                />
                <span className="tko-mono" style={{ fontSize: '8px', opacity: 0.6, letterSpacing: '0.12em' }}>
                  SOUTHKENDAMA.COM
                </span>
              </div>
            </div>
          </div>
          <span className="tko-mono" style={{ marginTop: '0.75rem', fontSize: '0.6875rem', color: 'var(--tko-muted)' }}>
            {isEn ? 'Live Preview · 9:16 Story Format' : '即時預覽 · 9:16 限動格式'}
          </span>
            </>
          )}
        </div>
      </div>

      {/* Native HTML <dialog> Top-Layer Mobile Long-Press Save Modal (Master UI dialog contract) */}
      <dialog
        ref={dialogRef}
        id="story-save-modal"
        className="dialog tko-story-dialog"
        aria-labelledby="story-save-modal-title"
        onClose={() => setMobilePreviewUrl(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setMobilePreviewUrl(null);
          }
        }}
      >
        {mobilePreviewUrl && (
          <div style={{ display: 'flex', flexDirection: 'column', maxHeight: '92vh' }}>
            <header
              className="dialog-header"
              style={{
                background: 'var(--tko-lemon)',
                color: 'var(--tko-foil)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                borderBottom: '1px solid rgba(35,31,32,0.15)',
              }}
            >
              <h3
                id="story-save-modal-title"
                className="dialog-title"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  margin: 0,
                  color: 'var(--tko-foil)',
                }}
              >
                <SmartphoneIcon className="icon" style={{ color: 'var(--tko-amber-dark)' }} aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Long-press image below → Save to Photos'
                    : '長按下方圖片 → 儲存到手機相簿'}
                </span>
              </h3>
              <button
                id="story-save-modal-close"
                type="button"
                onClick={() => setMobilePreviewUrl(null)}
                className="btn btn-quiet btn-xs btn-square"
                aria-label={isEn ? 'Close preview' : '關閉預覽'}
                style={{ color: 'var(--tko-foil)' }}
              >
                <XIcon className="icon" aria-hidden="true" />
              </button>
            </header>

            <div
              className="dialog-body"
              style={{
                padding: '1rem',
                background: 'var(--tko-paper)',
                flex: 1,
                overflowY: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                id="story-generated-img"
                src={mobilePreviewUrl}
                alt={
                  isEn
                    ? '2027 TKO 9:16 Story Pass (Long-press to save)'
                    : '2027 TKO 9:16 限時動態預覽圖（長按即可儲存）'
                }
                style={{
                  width: '100%',
                  maxHeight: '66vh',
                  objectFit: 'contain',
                  boxShadow: '0 10px 25px -8px rgba(35,31,32,0.22)',
                  border: '1px solid rgba(35,31,32,0.15)',
                }}
              />
            </div>

            <footer
              className="dialog-footer"
              style={{
                padding: '0.875rem',
                background: '#FFFFFF',
                borderTop: '1px solid rgba(35,31,32,0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <button
                type="button"
                onClick={handleModalDirectDownload}
                className="btn btn-primary btn-sm"
                style={{ flex: 1, justifyContent: 'center', textTransform: 'uppercase' }}
              >
                <DownloadIcon className="icon" aria-hidden="true" />
                <span>{isEn ? 'Download PNG' : '直接下載 PNG'}</span>
              </button>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  onClick={handleModalNativeShare}
                  className="btn btn-sm"
                  style={{
                    background: 'var(--tko-lemon)',
                    color: 'var(--tko-foil)',
                    borderColor: 'var(--tko-foil)',
                    textTransform: 'uppercase',
                  }}
                >
                  <ShareIcon className="icon" aria-hidden="true" />
                  <span>{isEn ? 'Share' : '分享'}</span>
                </button>
              )}
            </footer>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default StoryCardGenerator;
