import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');
const MESSAGES = path.join(ROOT, 'src/messages');

describe('Task 6: Locale Files', () => {
  it('en.json exists', () => {
    expect(fs.existsSync(path.join(MESSAGES, 'en.json'))).toBe(true);
  });

  it('fr.json exists', () => {
    expect(fs.existsSync(path.join(MESSAGES, 'fr.json'))).toBe(true);
  });

  it('en.json is valid JSON', () => {
    const content = fs.readFileSync(path.join(MESSAGES, 'en.json'), 'utf-8');
    expect(() => JSON.parse(content)).not.toThrow();
  });

  it('fr.json is valid JSON', () => {
    const content = fs.readFileSync(path.join(MESSAGES, 'fr.json'), 'utf-8');
    expect(() => JSON.parse(content)).not.toThrow();
  });

  it('en.json has common.siteName', () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'en.json'), 'utf-8')
    );
    expect(en.common.siteName).toBe('Opdark Digital World');
  });

  it('fr.json has common.siteName', () => {
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'fr.json'), 'utf-8')
    );
    expect(fr.common.siteName).toBe('Opdark Digital World');
  });

  const requiredPageKeys = [
    'home',
    'about',
    'services',
    'hireOurEngineers',
    'buildWithUs',
    'contact',
  ];

  it.each(requiredPageKeys)('en.json has pages.%s', (key) => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'en.json'), 'utf-8')
    );
    expect(en.pages[key]).toBeDefined();
    expect(typeof en.pages[key]).toBe('string');
    expect(en.pages[key].length).toBeGreaterThan(0);
  });

  it.each(requiredPageKeys)('fr.json has pages.%s', (key) => {
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'fr.json'), 'utf-8')
    );
    expect(fr.pages[key]).toBeDefined();
    expect(typeof fr.pages[key]).toBe('string');
    expect(fr.pages[key].length).toBeGreaterThan(0);
  });

  it('en.json and fr.json have identical key structures', () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'en.json'), 'utf-8')
    );
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'fr.json'), 'utf-8')
    );

    const enKeys = JSON.stringify(Object.keys(en).sort());
    const frKeys = JSON.stringify(Object.keys(fr).sort());
    expect(enKeys).toBe(frKeys);

    const enPageKeys = JSON.stringify(Object.keys(en.pages).sort());
    const frPageKeys = JSON.stringify(Object.keys(fr.pages).sort());
    expect(enPageKeys).toBe(frPageKeys);
  });

  it('fr.json has French translations (not English copies)', () => {
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'fr.json'), 'utf-8')
    );
    expect(fr.pages.home).toBe('Accueil');
    expect(fr.pages.about).toBe('À propos');
    expect(fr.pages.buildWithUs).toBe('Construisez avec nous');
  });

  it('en.json has metadata.description', () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'en.json'), 'utf-8')
    );
    expect(en.metadata.description).toBeDefined();
    expect(typeof en.metadata.description).toBe('string');
    expect(en.metadata.description.length).toBeGreaterThan(0);
  });

  it('fr.json has metadata.description', () => {
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, 'fr.json'), 'utf-8')
    );
    expect(fr.metadata.description).toBeDefined();
    expect(typeof fr.metadata.description).toBe('string');
    expect(fr.metadata.description.length).toBeGreaterThan(0);
  });

  it('root layout imports metadata from locale file (no hardcoded strings)', () => {
    const layout = fs.readFileSync(
      path.join(ROOT, 'src/app/layout.tsx'),
      'utf-8'
    );
    expect(layout).toContain('@/messages/en.json');
    expect(layout).toContain('messages.common.siteName');
    expect(layout).toContain('messages.metadata.description');
    expect(layout).not.toMatch(/title:\s*["'](?!messages)/);
  });
});
