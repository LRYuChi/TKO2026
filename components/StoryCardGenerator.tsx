import React, { useState } from 'react';
import { Download, Sparkles, Check } from 'lucide-react';
import { TkoBrandLogo } from './BrandMotifs';
import { DivisionId } from '../data/eventData';

interface StoryCardGeneratorProps {
  selectedDivision: DivisionId;
  selectedPassName: string;
  isStudent: boolean;
}

type StoryTheme = 'lemon' | 'foil' | 'ivory';

const DIVISION_LABELS: Record<string, { zh: string; en: string }> = {
  novice: { zh: '新手組', en: 'NOVICE DIVISION' },
  beginner: { zh: '初階組', en: 'BEGINNER DIVISION' },
  advanced: { zh: '進階組', en: 'ADVANCED DIVISION' },
  challenge: { zh: '挑戰組', en: 'CHALLENGE DIVISION' },
  freestyle_open: { zh: 'Freestyle 公開組', en: 'FREESTYLE OPEN' },
  freestyle_pro: { zh: 'Freestyle PRO 組', en: 'FREESTYLE PRO' },
};

const TKO_LOGO_SVG_STRING = (fillHex: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 125.73 26.56" fill="${fillHex}"><g transform="translate(290.82, 906.96) rotate(180)"><path d="M 247.4375 894.402344 C 252.183594 894.402344 255.660156 894.777344 255.660156 897.605469 C 255.660156 899.871094 253.617188 900.234375 253.617188 900.234375 L 288.597656 900.234375 C 288.597656 897.992188 290.324219 887.050781 272.511719 887.050781 C 254.285156 887.050781 246.53125 892.546875 234.261719 893.839844 L 230.40625 895.742188 C 237.417969 895.105469 242.082031 894.402344 247.4375 894.402344 "/><path d="M 218.210938 880.894531 L 165.59375 880.894531 C 165.59375 881.957031 172.410156 887.960938 183.371094 892.265625 C 186.253906 891.058594 190.28125 890.308594 194.742188 890.308594 C 203.460938 890.308594 210.535156 893.175781 210.609375 896.722656 C 213.539062 896.6875 216.195312 896.613281 218.625 896.515625 L 221.730469 893.421875 C 213.8125 891.753906 211.464844 887.484375 211.464844 885.363281 C 211.464844 881.699219 218.210938 880.894531 218.210938 880.894531 "/><path d="M 234.261719 893.839844 L 260.527344 880.894531 L 234.28125 880.894531 L 221.726562 893.417969 C 223.785156 893.851562 226.210938 894.113281 229.074219 894.113281 C 230.910156 894.113281 232.625 894.011719 234.261719 893.839844 "/><path d="M 208.660156 906.457031 L 230.40625 895.742188 C 227.105469 896.039062 223.285156 896.324219 218.628906 896.515625 Z M 208.660156 906.457031 "/><path d="M 183.371094 892.265625 C 180.589844 893.433594 178.875 895.023438 178.875 896.777344 C 178.875 900.347656 185.980469 903.242188 194.742188 903.242188 C 203.507812 903.242188 210.609375 900.347656 210.609375 896.777344 C 210.609375 896.757812 210.609375 896.738281 210.609375 896.722656 C 209.292969 896.738281 207.921875 896.746094 206.488281 896.746094 C 197.710938 896.746094 189.824219 894.800781 183.371094 892.265625 "/></g></svg>`;

const StoryCardGenerator: React.FC<StoryCardGeneratorProps> = ({
  selectedDivision,
  selectedPassName,
  isStudent,
}) => {
  const [playerName, setPlayerName] = useState('');
  const [cardDivision, setCardDivision] = useState<string>(selectedDivision);
  const [theme, setTheme] = useState<StoryTheme>('lemon');
  const [downloaded, setDownloaded] = useState(false);

  // Sync when parent division updates (e.g. from DivisionQuiz)
  React.useEffect(() => {
    setCardDivision(selectedDivision);
  }, [selectedDivision]);

  const displayHandle = playerName.trim() || '@KENDAMA_PLAYER';
  const divInfo = DIVISION_LABELS[cardDivision] ?? DIVISION_LABELS.novice;

  const themeConfig: Record<
    StoryTheme,
    {
      label: string;
      bg: string;
      fg: string;
      accent: string;
      sub: string;
      ring: string;
      badgeBg: string;
      badgeFg: string;
      previewClass: string;
    }
  > = {
    lemon: {
      label: '檸檬黃 LEMON',
      bg: '#E6EE52',
      fg: '#231F20',
      accent: '#F47026',
      sub: '#524D3A',
      ring: 'rgba(255,255,255,0.45)',
      badgeBg: '#231F20',
      badgeFg: '#E6EE52',
      previewClass: 'bg-tko-lemon text-tko-foil border-tko-foil/20',
    },
    foil: {
      label: '燙黑 FOIL',
      bg: '#181617',
      fg: '#FFFFFF',
      accent: '#E6EE52',
      sub: 'rgba(255,255,255,0.62)',
      ring: 'rgba(230,238,82,0.14)',
      badgeBg: '#E6EE52',
      badgeFg: '#231F20',
      previewClass: 'foil-surface text-white border-white/15',
    },
    ivory: {
      label: '象牙紙 IVORY',
      bg: '#F7F7F5',
      fg: '#231F20',
      accent: '#F47026',
      sub: '#5D5A55',
      ring: 'rgba(230,238,82,0.75)',
      badgeBg: '#F47026',
      badgeFg: '#FFFFFF',
      previewClass: 'bg-tko-ivory text-tko-foil border-tko-foil/20',
    },
  };

  const t = themeConfig[theme];

  const handleDownloadStory = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Background
    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // 2. Signature Concentric Glowing Rings
    ctx.save();
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(840, 420, 160 + i * 115, 0, Math.PI * 2);
      ctx.strokeStyle = t.ring;
      ctx.lineWidth = Math.max(8, 26 - i * 2.4);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Top Eyebrow & Frame Border
    ctx.strokeStyle = theme === 'foil' ? 'rgba(255,255,255,0.16)' : 'rgba(35,31,32,0.16)';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, 952, 1792);

    ctx.fillStyle = t.accent;
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.fillText('OFFICIAL COMPETITOR PASS · 2027 TKO', 112, 160);

    // 4. Monumental Title Lockup
    ctx.fillStyle = t.fg;
    ctx.font = '300 130px "Antonio", sans-serif';
    ctx.fillText('2027', 112, 330);

    ctx.font = '800 144px "Barlow Condensed", sans-serif';
    ctx.fillText('TAIWAN', 112, 475);

    ctx.fillStyle = t.accent;
    ctx.font = '800 84px "Barlow Condensed", sans-serif';
    ctx.fillText('KENDAMA OPEN', 112, 570);

    ctx.fillStyle = t.sub;
    ctx.font = '600 34px "IBM Plex Sans TC", sans-serif';
    ctx.fillText('臺灣劍玉公開賽 · 高雄 KAOHSIUNG', 112, 636);

    // 5. Center Player Ticket Block
    ctx.fillStyle = theme === 'foil' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.82)';
    ctx.fillRect(112, 760, 856, 540);
    ctx.strokeStyle = t.fg;
    ctx.lineWidth = 4;
    ctx.strokeRect(112, 760, 856, 540);

    // Badge inside ticket
    ctx.fillStyle = t.badgeBg;
    ctx.fillRect(160, 818, 360, 58);
    ctx.fillStyle = t.badgeFg;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText("I'M IN · 參戰宣言", 188, 856);

    // Player handle
    ctx.fillStyle = theme === 'foil' ? '#FFFFFF' : '#231F20';
    ctx.font = '700 72px "IBM Plex Sans TC", sans-serif';
    ctx.fillText(displayHandle.slice(0, 18), 160, 995);

    // Divider line
    ctx.strokeStyle = theme === 'foil' ? 'rgba(255,255,255,0.2)' : 'rgba(35,31,32,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 1055);
    ctx.lineTo(920, 1055);
    ctx.stroke();

    // Division & Pass info
    ctx.fillStyle = t.accent;
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(divInfo.en, 160, 1120);

    ctx.fillStyle = theme === 'foil' ? '#FFFFFF' : '#231F20';
    ctx.font = '700 54px "IBM Plex Sans TC", sans-serif';
    ctx.fillText(divInfo.zh, 160, 1192);

    ctx.fillStyle = t.sub;
    ctx.font = '500 28px "IBM Plex Sans TC", sans-serif';
    const passLine = `${selectedPassName}${isStudent ? ' · 學生專屬優惠' : ''}`;
    ctx.fillText(passLine, 160, 1252);

    // 6. Big Date Lockup (3 MARCH 27/28)
    ctx.fillStyle = theme === 'lemon' ? '#FFFFFF' : t.accent;
    ctx.font = '700 220px "Antonio", sans-serif';
    ctx.fillText('3', 112, 1580);

    ctx.fillStyle = t.accent;
    ctx.font = '700 44px "Barlow Condensed", sans-serif';
    ctx.fillText('MARCH · 2027', 235, 1475);

    ctx.fillStyle = t.fg;
    ctx.font = '700 96px "Antonio", sans-serif';
    ctx.fillText('27 / 28', 235, 1575);

    ctx.fillStyle = t.sub;
    ctx.font = '600 28px "JetBrains Mono", monospace';
    ctx.fillText('ORGANIZER: SOUTH KENDAMA  ·  CO-ORGANIZER: CENTRAL KENDAMA', 112, 1675);

    // 7. Draw Official TKO Primary Brand Logo SVG at bottom-left
    const logoSvg = TKO_LOGO_SVG_STRING(theme === 'foil' ? '#E6EE52' : '#231F20');
    const logoImg = new Image();
    const blob = new Blob([logoSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    await new Promise<void>((resolve) => {
      logoImg.onload = () => {
        ctx.drawImage(logoImg, 112, 1730, 340, 72);
        URL.revokeObjectURL(url);
        resolve();
      };
      logoImg.onerror = () => {
        URL.revokeObjectURL(url);
        resolve();
      };
      logoImg.src = url;
    });

    ctx.fillStyle = t.sub;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText('SOUTHKENDAMA.COM', 680, 1778);

    // Trigger download
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    const safeHandle = displayHandle.replace(/[^a-zA-Z0-9_-]/g, '') || 'player';
    a.download = `TKO2027-Story-${safeHandle}.png`;
    a.click();

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div
      id="story-card-builder"
      className="mt-14 max-w-6xl mx-auto bg-white border border-tko-foil/15 paper-shadow overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-tko-foil/12">
          <div>
            <div className="inline-flex items-center gap-2 bg-tko-lemon text-tko-foil px-3 py-1 text-[11px] font-mono font-bold tracking-[0.2em] uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>IG STORY PASS GENERATOR · 免費社群分享卡</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-tko-foil mb-2">
              製作你的 2027 TKO 參戰預覽卡
            </h3>
            <p className="text-sm sm:text-base text-tko-muted leading-relaxed mb-7">
              輸入暱稱或 IG 帳號、挑選主視覺配色，一鍵下載 9:16 高畫質限時動態圖，號召全台劍友高雄見！
            </p>

            <div className="space-y-5">
              {/* Handle Input */}
              <div>
                <label
                  htmlFor="story-player-name"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-tko-foil mb-2"
                >
                  選手暱稱 / IG 帳號
                </label>
                <input
                  id="story-player-name"
                  type="text"
                  maxLength={24}
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="例如：@south_kendama"
                  className="w-full px-4 py-3 bg-tko-ivory border border-tko-foil/20 text-tko-foil font-medium focus:outline-none focus:border-tko-amber transition-colors"
                />
              </div>

              {/* Division Selector */}
              <div>
                <span className="block font-mono text-xs font-bold uppercase tracking-wider text-tko-foil mb-2">
                  宣告參賽組別
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.entries(DIVISION_LABELS).map(([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCardDivision(key)}
                      className={`px-3 py-2 text-xs font-bold border transition-colors ${
                        cardDivision === key
                          ? 'bg-tko-foil text-tko-lemon border-tko-foil'
                          : 'bg-tko-ivory text-tko-ink border-tko-foil/15 hover:border-tko-foil'
                      }`}
                    >
                      {val.zh}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Switcher */}
              <div>
                <span className="block font-mono text-xs font-bold uppercase tracking-wider text-tko-foil mb-2">
                  海報主題配色
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {(['lemon', 'foil', 'ivory'] as StoryTheme[]).map((key) => (
                    <button
                      key={key}
                      id={`story-theme-${key}`}
                      type="button"
                      onClick={() => setTheme(key)}
                      className={`px-3.5 py-2 text-xs font-mono font-bold border flex items-center gap-2 transition-all ${
                        theme === key
                          ? 'border-tko-foil ring-2 ring-tko-amber/60 bg-tko-ivory'
                          : 'border-tko-foil/15 bg-white hover:border-tko-foil/40'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 border border-tko-foil/25"
                        style={{ backgroundColor: themeConfig[key].bg }}
                      />
                      <span>{themeConfig[key].label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-tko-foil/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <button
              id="download-story-card-btn"
              type="button"
              onClick={handleDownloadStory}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-tko-foil text-tko-lemon font-bold text-sm tracking-[0.14em] uppercase hover:bg-tko-amber hover:text-white transition-colors"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>已下載 9:16 限動圖！</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>下載 9:16 IG 限動圖 (PNG)</span>
                </>
              )}
            </button>
            <span className="font-mono text-[11px] text-tko-muted">
              1080 × 1920px · 本機即時生成
            </span>
          </div>
        </div>

        {/* Live 9:16 Mini Preview Column */}
        <div className="lg:col-span-5 p-7 sm:p-10 bg-tko-paper/60 flex flex-col items-center justify-center">
          <div
            className={`w-full max-w-[270px] aspect-[9/16] p-5 border shadow-xl relative overflow-hidden flex flex-col justify-between transition-colors duration-300 ${t.previewClass}`}
          >
            {/* Subtle concentric accent ring */}
            <div
              className="absolute -right-16 -top-12 w-56 h-56 rounded-full border-[10px] pointer-events-none"
              style={{ borderColor: t.ring }}
            />
            <div
              className="absolute -right-24 -top-20 w-72 h-72 rounded-full border-[8px] pointer-events-none"
              style={{ borderColor: t.ring }}
            />

            <div className="relative z-10">
              <div
                className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase mb-3"
                style={{ color: t.accent }}
              >
                2027 TKO · COMPETITOR PASS
              </div>
              <div className="font-display font-extralight text-3xl leading-none">2027</div>
              <div className="font-heading font-extrabold text-4xl leading-[0.9] tracking-tight">
                TAIWAN
              </div>
              <div
                className="font-heading font-extrabold text-xl tracking-wide"
                style={{ color: t.accent }}
              >
                KENDAMA OPEN
              </div>
            </div>

            {/* Ticket preview box */}
            <div
              className="relative z-10 p-4 border-2 my-3"
              style={{
                backgroundColor:
                  theme === 'foil' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.85)',
                borderColor: t.fg,
              }}
            >
              <span
                className="inline-block px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest uppercase mb-2"
                style={{ backgroundColor: t.badgeBg, color: t.badgeFg }}
              >
                I&apos;M IN · 參戰宣言
              </span>
              <div className="font-bold text-lg truncate mb-2">{displayHandle}</div>
              <div className="pt-2 border-t border-current/15">
                <div
                  className="font-mono text-[9px] font-bold tracking-widest uppercase"
                  style={{ color: t.accent }}
                >
                  {divInfo.en}
                </div>
                <div className="font-bold text-base">{divInfo.zh}</div>
                <div className="text-[11px] opacity-70 mt-0.5 truncate">
                  {selectedPassName}
                  {isStudent ? ' · 學生優惠' : ''}
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex items-end justify-between gap-2 mb-3">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="font-display font-bold text-4xl leading-none"
                    style={{ color: theme === 'lemon' ? '#FFFFFF' : t.accent }}
                  >
                    3
                  </span>
                  <div className="leading-none">
                    <div
                      className="font-heading font-bold text-[10px] tracking-widest uppercase"
                      style={{ color: t.accent }}
                    >
                      MARCH
                    </div>
                    <div className="font-display font-bold text-lg">27 / 28</div>
                  </div>
                </div>
                <span className="font-mono text-[9px] opacity-70 uppercase">
                  KAOHSIUNG
                </span>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-current/15">
                <TkoBrandLogo
                  className={`h-3.5 w-auto ${
                    theme === 'foil' ? 'text-tko-lemon' : 'text-tko-foil'
                  }`}
                />
                <span className="font-mono text-[8px] opacity-60 tracking-widest">
                  SOUTHKENDAMA.COM
                </span>
              </div>
            </div>
          </div>
          <span className="mt-3 font-mono text-[11px] text-tko-muted">
            即時預覽 · 點擊左側下載高清原圖
          </span>
        </div>
      </div>
    </div>
  );
};

export default StoryCardGenerator;
