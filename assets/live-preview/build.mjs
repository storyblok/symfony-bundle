// Builds public/storyblok-live-preview.js from assets/live-preview/index.js.
// Run it with "npm run build" after updating @storyblok/live-preview.
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

const outfile = 'public/storyblok-live-preview.js';

const result = await build({
    entryPoints: ['assets/live-preview/index.js'],
    bundle: true,
    format: 'esm',
    minify: true,
    target: 'es2020',
    legalComments: 'eof',
    metafile: true,
    outfile,
});

// List the npm packages in the build, with their version and license.
const packages = new Map();
for (const input of Object.keys(result.metafile.inputs)) {
    const match = input.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
    if (match && !packages.has(match[1])) {
        const manifest = JSON.parse(await readFile(`node_modules/${match[1]}/package.json`, 'utf8'));
        packages.set(match[1], `${manifest.name}@${manifest.version} (${manifest.license})`);
    }
}

const banner = [
    '/*!',
    ' * Built from assets/live-preview/index.js of storyblok/symfony-bundle with "npm run build".',
    ' * Do not edit. Contains:',
    ...[...packages.values()].sort().map((line) => ` * - ${line}`),
    ' */',
].join('\n');

await writeFile(outfile, `${banner}\n${await readFile(outfile, 'utf8')}`);
