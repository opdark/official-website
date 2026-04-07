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

  it('root layout has <html> and <body> tags', () => {
    const layout = fs.readFileSync(path.join(APP, 'layout.tsx'), 'utf-8');
    expect(layout).toContain('<html');
    expect(layout).toContain('<body');
  });

  it('root layout applies font-body bg-frost-white text-near-black to body', () => {
    const layout = fs.readFileSync(path.join(APP, 'layout.tsx'), 'utf-8');
    expect(layout).toContain('font-body');
    expect(layout).toContain('bg-frost-white');
    expect(layout).toContain('text-near-black');
  });

  it('locale layout exists at src/app/[locale]/layout.tsx', () => {
    expect(fs.existsSync(path.join(LOCALE, 'layout.tsx'))).toBe(true);
  });

  it('locale layout does NOT have <html> or <body>', () => {
    const layout = fs.readFileSync(path.join(LOCALE, 'layout.tsx'), 'utf-8');
    expect(layout).not.toContain('<html');
    expect(layout).not.toContain('<body');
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

  it.each(pages)('%s imports from locale file (no hardcoded strings)', (pagePath) => {
    const content = fs.readFileSync(path.join(LOCALE, pagePath), 'utf-8');
    expect(content).toContain('@/messages/en.json');
    expect(content).toContain('messages.');
  });

  it('homepage uses siteName from locale file', () => {
    const home = fs.readFileSync(path.join(LOCALE, 'page.tsx'), 'utf-8');
    expect(home).toContain('messages.common.siteName');
  });

  it('no root-level page.tsx exists (all pages under [locale])', () => {
    expect(fs.existsSync(path.join(APP, 'page.tsx'))).toBe(false);
  });
});
