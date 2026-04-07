import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');

describe('Task 1: Project Scaffold', () => {
  it('tsconfig.json has strict mode enabled', () => {
    const tsconfig = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'tsconfig.json'), 'utf-8')
    );
    expect(tsconfig.compilerOptions.strict).toBe(true);
  });

  it('tsconfig.json has @/* path alias', () => {
    const tsconfig = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'tsconfig.json'), 'utf-8')
    );
    expect(tsconfig.compilerOptions.paths['@/*']).toEqual(['./src/*']);
  });

  it('src/app directory exists', () => {
    expect(fs.existsSync(path.join(ROOT, 'src/app'))).toBe(true);
  });

  it('globals.css imports tailwindcss', () => {
    const css = fs.readFileSync(
      path.join(ROOT, 'src/app/globals.css'),
      'utf-8'
    );
    expect(css).toContain('@import "tailwindcss"');
  });

  it('no Next.js boilerplate SVGs remain in public/', () => {
    const publicDir = path.join(ROOT, 'public');
    if (!fs.existsSync(publicDir)) return;
    const files = fs.readdirSync(publicDir);
    const boilerplate = files.filter(
      (f) => f === 'next.svg' || f === 'vercel.svg'
    );
    expect(boilerplate).toEqual([]);
  });

  it('no tailwind.config.js or tailwind.config.ts exists', () => {
    expect(fs.existsSync(path.join(ROOT, 'tailwind.config.js'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'tailwind.config.ts'))).toBe(false);
  });

  it('no middleware.ts exists (Next.js 16 uses proxy.ts)', () => {
    expect(fs.existsSync(path.join(ROOT, 'src/middleware.ts'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'middleware.ts'))).toBe(false);
  });

  it('homepage does not contain boilerplate Next.js content', () => {
    const page = fs.readFileSync(
      path.join(ROOT, 'src/app/[locale]/page.tsx'),
      'utf-8'
    );
    expect(page).not.toContain('next/image');
    expect(page).not.toContain('vercel.svg');
  });

  it('layout.tsx does not import Google Fonts', () => {
    const layout = fs.readFileSync(
      path.join(ROOT, 'src/app/layout.tsx'),
      'utf-8'
    );
    expect(layout).not.toContain('next/font/google');
  });
});
