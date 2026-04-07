import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');
const CSS_PATH = path.join(ROOT, 'src/app/globals.css');

describe('Task 3: Tailwind CSS v4 Design Tokens', () => {
  const css = fs.readFileSync(CSS_PATH, 'utf-8');

  it('uses @import "tailwindcss" (not @tailwind directives)', () => {
    expect(css).toContain('@import "tailwindcss"');
    expect(css).not.toContain('@tailwind');
  });

  it('has @theme block', () => {
    expect(css).toContain('@theme {');
  });

  describe('colour tokens', () => {
    const colours = [
      ['--color-opdark-navy', '#062A65'],
      ['--color-opdark-blue', '#2483FF'],
      ['--color-opdark-blue-tint', '#D5E6FB'],
      ['--color-frost-white', '#F7F9FC'],
      ['--color-warm-grey', '#6B7280'],
      ['--color-near-black', '#1A1A2E'],
      ['--color-success', '#10B981'],
      ['--color-warning', '#F59E0B'],
      ['--color-error', '#EF4444'],
      ['--color-whatsapp-green', '#25D366'],
      ['--color-section-tint', '#F0F4FA'],
    ];

    it.each(colours)('%s is defined as %s', (token, value) => {
      expect(css).toContain(`${token}: ${value}`);
    });
  });

  it('uses Tailwind v4 default spacing scale (no custom overrides)', () => {
    expect(css).not.toMatch(/--spacing-\d+:\s*\d+px/);
  });

  describe('font family tokens', () => {
    it('defines --font-body', () => {
      expect(css).toContain('--font-body: var(--font-barlow), sans-serif');
    });
    it('defines --font-heading', () => {
      expect(css).toContain('--font-heading: var(--font-barlow-condensed), sans-serif');
    });
    it('defines --font-mono', () => {
      expect(css).toContain('--font-mono: var(--font-jetbrains-mono), monospace');
    });
  });

  describe('font size tokens', () => {
    const sizes = [
      ['--text-h1', '2.25rem'],
      ['--text-h2', '1.75rem'],
      ['--text-h3', '1.25rem'],
      ['--text-h4', '1.125rem'],
      ['--text-body', '1rem'],
      ['--text-small', '0.875rem'],
    ];

    it.each(sizes)('%s is defined as %s', (token, value) => {
      expect(css).toContain(`${token}: ${value}`);
    });
  });

  it('defines --max-width-content: 1200px', () => {
    expect(css).toContain('--max-width-content: 1200px');
  });

  it('does not duplicate body styles in CSS (Tailwind classes are source of truth)', () => {
    const bodyBlockMatch = css.match(/body\s*\{[^}]*\}/);
    expect(bodyBlockMatch).toBeNull();
  });

  it('defines focus ring with opdark-blue', () => {
    expect(css).toContain('outline: 2px solid var(--color-opdark-blue)');
    expect(css).toContain('outline-offset: 2px');
  });

  it('enables smooth scroll on html', () => {
    expect(css).toContain('scroll-behavior: smooth');
  });

  it('has prefers-reduced-motion media query', () => {
    expect(css).toContain('prefers-reduced-motion: reduce');
  });

  it('sets global transition on specific properties (not all)', () => {
    expect(css).toContain('transition:');
    expect(css).not.toContain('transition: all');
    expect(css).toContain('background-color 150ms ease');
  });

  it('does NOT have a tailwind.config file', () => {
    expect(fs.existsSync(path.join(ROOT, 'tailwind.config.js'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'tailwind.config.ts'))).toBe(false);
  });
});
