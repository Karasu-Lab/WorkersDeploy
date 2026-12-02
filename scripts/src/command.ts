import { execFileSync, type ExecFileSyncOptionsWithStringEncoding } from 'node:child_process';
import { input } from './github.ts';

export function run(command: string, args: string[], options: ExecFileSyncOptionsWithStringEncoding): string {
  if (input('USE_NIX') === 'true') {
    return execFileSync('nix', ['develop', '--command', command, ...args], options);
  }
  return execFileSync(command, args, options);
}
