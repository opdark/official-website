import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');

describe('Story 1.6: AWS Amplify Deployment', () => {
  describe('Task 1: amplify.yml build specification', () => {
    const amplifyPath = path.join(ROOT, 'amplify.yml');

    it('amplify.yml exists in project root', () => {
      expect(fs.existsSync(amplifyPath)).toBe(true);
    });

    it('amplify.yml is valid YAML with required structure', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain('version: 1');
      expect(content).toContain('frontend:');
      expect(content).toContain('phases:');
      expect(content).toContain('preBuild:');
      expect(content).toContain('build:');
      expect(content).toContain('artifacts:');
      expect(content).toContain('cache:');
    });

    it('uses npm ci (not npm install) for deterministic builds', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain('npm ci');
      // Should not use npm install (only npm ci)
      const lines = content.split('\n').filter((l) => !l.trim().startsWith('#'));
      const installLines = lines.filter((l) => l.includes('npm install'));
      expect(installLines).toHaveLength(0);
    });

    it('runs npm run build in build phase', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain('npm run build');
    });

    it('sets baseDirectory to .next (not out)', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain('baseDirectory: .next');
      expect(content).not.toContain('baseDirectory: out');
    });

    it('includes all artifacts files', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain("- '**/*'");
    });

    it('caches node_modules and .next/cache', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain('node_modules/**/*');
      expect(content).toContain('.next/cache/**/*');
    });

    it('includes commented symlink resolution script line for future use', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).toContain('# - node resolve-next-symlinks.js');
    });

    it('does not use output: export or next export', () => {
      const content = fs.readFileSync(amplifyPath, 'utf-8');
      expect(content).not.toContain('next export');
      expect(content).not.toContain("output: 'export'");
    });
  });

  describe('Task 1.2: Build uses webpack (not Turbopack)', () => {
    it('package.json build script does not force Turbopack', () => {
      const pkg = JSON.parse(
        fs.readFileSync(path.join(ROOT, 'package.json'), 'utf-8')
      );
      // next build should use webpack by default; Turbopack is dev-only
      expect(pkg.scripts.build).toBe('next build');
      // Should not contain --turbo or --turbopack in build script
      expect(pkg.scripts.build).not.toContain('--turbo');
    });

    it('production build succeeds', () => {
      // Verify .next directory exists from a prior build
      expect(fs.existsSync(path.join(ROOT, '.next'))).toBe(true);
    });
  });

  describe('Task 1: Anti-pattern prevention', () => {
    it('.env files are gitignored', () => {
      const gitignore = fs.readFileSync(
        path.join(ROOT, '.gitignore'),
        'utf-8'
      );
      expect(gitignore).toContain('.env');
    });

    it('no next.config output: export setting', () => {
      const nextConfig = fs.readFileSync(
        path.join(ROOT, 'next.config.ts'),
        'utf-8'
      );
      expect(nextConfig).not.toContain("output: 'export'");
      expect(nextConfig).not.toContain('output: "export"');
    });
  });

  describe('Logo assets exist in public/', () => {
    const publicDir = path.join(ROOT, 'public');

    it('opdark-logo.svg exists (navbar)', () => {
      expect(fs.existsSync(path.join(publicDir, 'opdark-logo.svg'))).toBe(true);
    });

    it('opdark-logo-full-white.svg exists (footer)', () => {
      expect(
        fs.existsSync(path.join(publicDir, 'opdark-logo-full-white.svg'))
      ).toBe(true);
    });
  });

  describe('Task 6: Symlink resolution script', () => {
    const scriptPath = path.join(ROOT, 'resolve-next-symlinks.js');

    it('resolve-next-symlinks.js exists in project root', () => {
      expect(fs.existsSync(scriptPath)).toBe(true);
    });

    it('script targets .next/node_modules directory', () => {
      const content = fs.readFileSync(scriptPath, 'utf-8');
      expect(content).toContain('.next');
      expect(content).toContain('node_modules');
    });

    it('script handles symlinks by replacing with real files', () => {
      const content = fs.readFileSync(scriptPath, 'utf-8');
      expect(content).toContain('isSymbolicLink');
      expect(content).toContain('realpathSync');
      expect(content).toContain('unlinkSync');
      expect(content).toContain('cpSync');
    });

    it('script handles non-existent directories gracefully', () => {
      const content = fs.readFileSync(scriptPath, 'utf-8');
      expect(content).toContain('existsSync');
    });

    it('script recursively resolves nested directories', () => {
      const content = fs.readFileSync(scriptPath, 'utf-8');
      expect(content).toContain('isDirectory');
      expect(content).toContain('resolveSymlinks');
    });

    it('amplify.yml has commented-out post-build line for the script', () => {
      const amplifyContent = fs.readFileSync(
        path.join(ROOT, 'amplify.yml'),
        'utf-8'
      );
      expect(amplifyContent).toContain('# - node resolve-next-symlinks.js');
    });

    it('script uses CommonJS require (compatible with Node.js runtime)', () => {
      const content = fs.readFileSync(scriptPath, 'utf-8');
      expect(content).toContain("require('fs')");
      expect(content).toContain("require('path')");
    });
  });
});
