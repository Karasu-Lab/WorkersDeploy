import { existsSync, readFileSync } from 'node:fs';
import { setOutput } from '../src/github.ts';
import { detectProjectType } from '../src/project-type.ts';

const cargoToml = existsSync('Cargo.toml') ? readFileSync('Cargo.toml', 'utf8') : '';
const projectType = detectProjectType(JSON.parse(readFileSync('package.json', 'utf8')), cargoToml);
console.log(`Detected project type: ${projectType}`);
setOutput('project-type', projectType);
