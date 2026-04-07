import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');
const APP = path.join(ROOT, 'src/app');
const LOCALE = path.join(APP, '[locale]');

describe('Task 4: Placeholder Page Structure', () => {
  it('root layout exists at src/app/layout.tsx', () => {
    expect(fs.existsSync(path.join(APP, 'layout.tsx'))).toBe(true);
  });

  it('root layout is a passthrough (no <html> or <body>)', () => {
    const layout = fs.readFileSync(path.join(APP, 'layout.tsx'), 'utf-8');
    expect(layout).not.toContain('<html');
    expect(layout).not.toContain('<body');
  });

  it('locale layout exists at src/app/[locale]/layout.tsx', () => {
    expect(fs.existsSync(path.join(LOCALE, 'layout.tsx'))).toBe(true);
  });

  it('locale layout has <html> and <body> with design tokens', () => {
    const layout = fs.readFileSync(path.join(LOCALE, 'layout.tsx'), 'utf-8');
    expect(layout).toContain('<html');
    expect(layout).toContain('<body');
    expect(layout).toContain('font-body');
    expect(layout).toContain('bg-frost-white');
    expect(layout).toContain('text-near-black');
  });

  it('homepage exists at src/app/[locale]/page.tsx', () => {
    expect(fs.existsSync(path.join(LOCALE, 'page.tsx'))).toBe(true);
  });

  const pages = [
    'about/page.tsx',
    'services/page.tsx',
    'hire-our-engineers/page.tsx',
    'build-with-us/page.tsx',
    'contact/page.tsx',
  ];

  it.each(pages)('%s exists', (pagePath) => {
    expect(fs.existsSync(path.join(LOCALE, pagePath))).toBe(true);
  });

  it.each(pages)('%s uses useTranslations (no hardcoded strings)', (pagePath) => {
    const content = fs.readFileSync(path.join(LOCALE, pagePath), 'utf-8');
    expect(content).toContain('useTranslations');
    expect(content).toContain('setRequestLocale');
    expect(content).not.toContain('@/messages/en.json');
  });

  it('homepage uses siteName via useTranslations', () => {
    const home = fs.readFileSync(path.join(LOCALE, 'page.tsx'), 'utf-8');
    expect(home).toContain('common.siteName');
  });

  it('no root-level page.tsx exists (all pages under [locale])', () => {
    expect(fs.existsSync(path.join(APP, 'page.tsx'))).toBe(false);
  });
});
