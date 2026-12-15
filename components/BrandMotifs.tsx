import React from 'react';
import lockupHeroCoverUrl from '../assets/lockup-hero-cover.svg';
import lockupInnerHeaderUrl from '../assets/lockup-inner-header.svg';
import lockupInnerHeaderDarkUrl from '../assets/lockup-inner-header-dark.svg';
import stripedDiscsTopUrl from '../assets/tko-striped-discs-top.webp';
import ripplesGlowUrl from '../assets/tko-ripples-glow.webp';

/**
 * Secondary decorative geometric Kendama accent icon from 2027TKO_給檔CS5.ai
 * (Note: Secondary visual motif only — use TkoBrandLogo for the primary tournament brand logo.)
 */
export const KendamaMarkIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className,
  style,
}) => (
  <svg
    viewBox="0 0 22.33 11.58"
    fill="currentColor"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <g transform="translate(731.20, -661.09) rotate(90)">
      <path d="M 666.878906 722.410156 C 669.800781 722.410156 672.167969 724.332031 672.167969 726.699219 C 672.167969 726.761719 672.167969 726.828125 672.160156 726.886719 L 661.597656 726.886719 C 661.589844 726.828125 661.589844 726.761719 661.589844 726.699219 C 661.589844 724.332031 663.957031 722.410156 666.878906 722.410156 " />
      <path d="M 666.878906 726.886719 C 669.597656 726.886719 671.839844 728.554688 672.128906 730.703125 L 661.625 730.703125 C 661.917969 728.554688 664.15625 726.886719 666.878906 726.886719 " />
      <path d="M 666.878906 711.828125 C 669.800781 711.828125 672.167969 714.195312 672.167969 717.117188 C 672.167969 720.039062 669.800781 722.40625 666.878906 722.40625 C 663.957031 722.40625 661.589844 720.039062 661.589844 717.117188 C 661.589844 714.195312 663.957031 711.828125 666.878906 711.828125 " />
      <path d="M 666.878906 709.375 C 669.800781 709.375 672.167969 709.925781 672.167969 710.601562 C 672.167969 711.277344 669.800781 711.828125 666.878906 711.828125 C 663.957031 711.828125 661.589844 711.277344 661.589844 710.601562 C 661.589844 709.925781 663.957031 709.375 666.878906 709.375 " />
    </g>
  </svg>
);

/**
 * Official 2027 Taiwan Kendama Open (TKO) Primary Brand Logo
 * Extracted directly from 2027TKO_給檔CS5.ai
 */
export const TkoBrandLogo: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  orientation?: 'horizontal' | 'vertical';
}> = ({ className, style, orientation = 'horizontal' }) => {
  if (orientation === 'vertical') {
    return (
      <svg
        viewBox="0 0 26.56 125.73"
        fill="currentColor"
        className={className}
        style={style}
        aria-hidden="true"
      >
        <g transform="translate(690.18, 905.09) rotate(180)">
          <path d="M 676.175781 861.695312 C 676.175781 866.441406 675.800781 869.917969 672.972656 869.917969 C 670.703125 869.917969 670.34375 867.875 670.34375 867.875 L 670.34375 902.855469 C 672.585938 902.855469 683.527344 904.585938 683.527344 886.769531 C 683.527344 868.542969 678.03125 860.789062 676.738281 848.519531 L 674.835938 844.664062 C 675.472656 851.675781 676.175781 856.339844 676.175781 861.695312 " />
          <path d="M 689.683594 832.46875 L 689.683594 779.851562 C 688.621094 779.851562 682.613281 786.667969 678.308594 797.632812 C 679.519531 800.511719 680.269531 804.539062 680.269531 809 C 680.269531 817.71875 677.402344 824.792969 673.855469 824.867188 C 673.890625 827.796875 673.964844 830.453125 674.0625 832.886719 L 677.15625 835.984375 C 678.824219 828.070312 683.09375 825.722656 685.214844 825.722656 C 688.878906 825.722656 689.683594 832.46875 689.683594 832.46875 " />
          <path d="M 676.738281 848.519531 L 689.683594 874.789062 L 689.683594 848.539062 L 677.15625 835.984375 C 676.722656 838.042969 676.464844 840.46875 676.464844 843.332031 C 676.464844 845.167969 676.5625 846.882812 676.738281 848.519531 " />
          <path d="M 664.121094 822.917969 L 674.835938 844.664062 C 674.539062 841.363281 674.253906 837.542969 674.0625 832.886719 Z M 664.121094 822.917969 " />
          <path d="M 678.308594 797.628906 C 677.144531 794.847656 675.554688 793.132812 673.800781 793.132812 C 670.230469 793.132812 667.332031 800.238281 667.332031 809 C 667.332031 817.765625 670.230469 824.867188 673.800781 824.867188 C 673.820312 824.867188 673.835938 824.867188 673.855469 824.867188 C 673.839844 823.546875 673.832031 822.179688 673.832031 820.746094 C 673.832031 811.96875 675.777344 804.082031 678.308594 797.628906 " />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 125.73 26.56"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g transform="translate(290.82, 906.96) rotate(180)">
        <path d="M 247.4375 894.402344 C 252.183594 894.402344 255.660156 894.777344 255.660156 897.605469 C 255.660156 899.871094 253.617188 900.234375 253.617188 900.234375 L 288.597656 900.234375 C 288.597656 897.992188 290.324219 887.050781 272.511719 887.050781 C 254.285156 887.050781 246.53125 892.546875 234.261719 893.839844 L 230.40625 895.742188 C 237.417969 895.105469 242.082031 894.402344 247.4375 894.402344 " />
        <path d="M 218.210938 880.894531 L 165.59375 880.894531 C 165.59375 881.957031 172.410156 887.960938 183.371094 892.265625 C 186.253906 891.058594 190.28125 890.308594 194.742188 890.308594 C 203.460938 890.308594 210.535156 893.175781 210.609375 896.722656 C 213.539062 896.6875 216.195312 896.613281 218.625 896.515625 L 221.730469 893.421875 C 213.8125 891.753906 211.464844 887.484375 211.464844 885.363281 C 211.464844 881.699219 218.210938 880.894531 218.210938 880.894531 " />
        <path d="M 234.261719 893.839844 L 260.527344 880.894531 L 234.28125 880.894531 L 221.726562 893.417969 C 223.785156 893.851562 226.210938 894.113281 229.074219 894.113281 C 230.910156 894.113281 232.625 894.011719 234.261719 893.839844 " />
        <path d="M 208.660156 906.457031 L 230.40625 895.742188 C 227.105469 896.039062 223.285156 896.324219 218.628906 896.515625 Z M 208.660156 906.457031 " />
        <path d="M 183.371094 892.265625 C 180.589844 893.433594 178.875 895.023438 178.875 896.777344 C 178.875 900.347656 185.980469 903.242188 194.742188 903.242188 C 203.507812 903.242188 210.609375 900.347656 210.609375 896.777344 C 210.609375 896.757812 210.609375 896.738281 210.609375 896.722656 C 209.292969 896.738281 207.921875 896.746094 206.488281 896.746094 C 197.710938 896.746094 189.824219 894.800781 183.371094 892.265625 " />
      </g>
    </svg>
  );
};

export const KineticSwooshMark = TkoBrandLogo;

/**
 * Authentic 2027 Cover Title Lockup
 */
export const TkoHeroLockup: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className,
  style,
}) => (
  <img
    src={lockupHeroCoverUrl}
    alt="2027 TAIWAN KENDAMA OPEN"
    className={className}
    style={{ userSelect: 'none', ...style }}
    draggable={false}
  />
);

/**
 * Authentic 2027 Horizontal Brand Lockup
 */
export const TkoHeaderLockup: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  tone?: 'light' | 'dark';
}> = ({ className, style, tone = 'light' }) => (
  <img
    src={tone === 'dark' ? lockupInnerHeaderDarkUrl : lockupInnerHeaderUrl}
    alt="2027 TAIWAN KENDAMA OPEN 臺灣劍玉公開賽"
    className={className}
    style={{ userSelect: 'none', ...style }}
    draggable={false}
  />
);

/**
 * Authentic 2027 Luminous Striped Concentric Discs rendered text-free from 2027TKO_給檔CS5.ai
 */
export const StripedSunDiscs: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  idPrefix?: string;
  compact?: boolean;
}> = ({ className, style }) => (
  <img
    src={stripedDiscsTopUrl}
    alt=""
    aria-hidden="true"
    className={className}
    style={{
      objectFit: 'cover',
      objectPosition: 'top',
      userSelect: 'none',
      pointerEvents: 'none',
      ...style,
    }}
    draggable={false}
  />
);

/**
 * Authentic 2027 Feathered Concentric Glowing Ripples extracted directly from 2027TKO_給檔CS5.ai
 */
export const ConcentricRipples: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  tone?: 'on-lemon' | 'on-dark' | 'on-ivory';
}> = ({ className, style, tone = 'on-lemon' }) => {
  const toneStyle: React.CSSProperties =
    tone === 'on-dark'
      ? { opacity: 0.15, mixBlendMode: 'screen' }
      : tone === 'on-ivory'
        ? { opacity: 0.4, mixBlendMode: 'multiply' }
        : { opacity: 0.85, mixBlendMode: 'screen' };

  return (
    <img
      src={ripplesGlowUrl}
      alt=""
      aria-hidden="true"
      className={className}
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
        objectFit: 'contain',
        ...toneStyle,
        ...style,
      }}
      draggable={false}
    />
  );
};
