import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');
const FONTS_DIR = path.join(ROOT, 'src/fonts');

describe('Task 2: Self-Hosted Fonts', () => {
  const requiredFonts = [
    'barlow-400.woff2',
    'barlow-600.woff2',
    'barlow-condensed-600.woff2',
    'barlow-condensed-700.woff2',
    'jetbrains-mono-400.woff2',
  ];

  it.each(requiredFonts)('%s exists and is non-empty', (font) => {
    const fontPath = path.join(FONTS_DIR, font);
    expect(fs.existsSync(fontPath)).toBe(true);
    const stat = fs.statSync(fontPath);
    expect(stat.size).toBeGreaterThan(1000);
  });

  it('fonts.ts declares all three font families with correct CSS variables', () => {
    const fontsTs = fs.readFileSync(
      path.join(ROOT, 'src/app/fonts.ts'),
      'utf-8'
    );
    expect(fontsTs).toContain("variable: '--font-barlow'");
    expect(fontsTs).toContain("variable: '--font-barlow-condensed'");
    expect(fontsTs).toContain("variable: '--font-jetbrains-mono'");
  });

  it('fonts.ts uses next/font/local (not Google Fonts)', () => {
    const fontsTs = fs.readFileSync(
      path.join(ROOT, 'src/app/fonts.ts'),
      'utf-8'
    );
    expect(fontsTs).toContain("next/font/local");
    expect(fontsTs).not.toContain("next/font/google");
  });

  it('fonts.ts sets display swap on all fonts', () => {
    const fontsTs = fs.readFileSync(
      path.join(ROOT, 'src/app/fonts.ts'),
      'utf-8'
    );
    const swapCount = (fontsTs.match(/display:\s*['"]swap['"]/g) || []).length;
    expect(swapCount).toBe(3);
  });

  it('locale layout applies all three font CSS variable classes to <html>', () => {
    const layout = fs.readFileSync(
      path.join(ROOT, 'src/app/[locale]/layout.tsx'),
      'utf-8'
    );
    expect(layout).toContain('barlow.variable');
    expect(layout).toContain('barlowCondensed.variable');
    expect(layout).toContain('jetbrainsMono.variable');
  });

  it('locale layout imports fonts from ../fonts', () => {
    const layout = fs.readFileSync(
      path.join(ROOT, 'src/app/[locale]/layout.tsx'),
      'utf-8'
    );
    expect(layout).toContain('from "../fonts"');
  });

  it('fonts are in src/fonts/ not public/fonts/', () => {
    expect(fs.existsSync(path.join(ROOT, 'public/fonts'))).toBe(false);
    expect(fs.existsSync(FONTS_DIR)).toBe(true);
  });
});
