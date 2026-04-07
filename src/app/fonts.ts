import localFont from 'next/font/local';

export const barlow = localFont({
  src: [
    { path: '../fonts/barlow-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/barlow-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-barlow',
  display: 'swap',
});

export const barlowCondensed = localFont({
  src: [
    { path: '../fonts/barlow-condensed-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/barlow-condensed-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

export const jetbrainsMono = localFont({
  src: '../fonts/jetbrains-mono-400.woff2',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});
