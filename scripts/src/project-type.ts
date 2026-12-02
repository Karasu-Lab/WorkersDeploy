import { asRecord } from './json.ts';

export type ProjectType = 'next-js' | 'elysiajs' | 'laravel-rust' | 'generic';

export function detectProjectType(packageJson: unknown, cargoToml = ''): ProjectType {
  if (/^\s*laravel-rust\s*=/m.test(cargoToml)) return 'laravel-rust';
  const manifest = asRecord(packageJson);
  const dependencies = { ...asRecord(manifest.dependencies), ...asRecord(manifest.devDependencies) };
  if ('next' in dependencies) return 'next-js';
  if ('elysia' in dependencies) return 'elysiajs';
  return 'generic';
}
