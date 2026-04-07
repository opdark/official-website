import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../..');

describe('Task 5: Environment Template', () => {
  it('.env.example exists', () => {
    expect(fs.existsSync(path.join(ROOT, '.env.example'))).toBe(true);
  });

  it('.env.example contains all required placeholders', () => {
    const env = fs.readFileSync(path.join(ROOT, '.env.example'), 'utf-8');
    expect(env).toContain('FIREBASE_PROJECT_ID=');
    expect(env).toContain('FIREBASE_PRIVATE_KEY=');
    expect(env).toContain('FIREBASE_CLIENT_EMAIL=');
    expect(env).toContain('RESEND_API_KEY=');
    expect(env).toContain('SITE_URL=');
  });

  it('.gitignore excludes .env files', () => {
    const gitignore = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf-8');
    expect(gitignore).toMatch(/\.env/);
  });
});
