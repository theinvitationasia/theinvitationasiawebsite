#!/usr/bin/env node
/*
 * Optimize hero and other static images into AVIF and WebP variants.
 * Run on demand: pnpm run images:optimize
 *
 * For each input, generates:
 *   <name>.avif   (highest compression, modern browsers)
 *   <name>.webp   (broader support fallback)
 * Keeps the original JPG as a last-resort fallback.
 */

import sharp from 'sharp';
import { readdir, stat, mkdir } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMAGE_DIR = join(__dirname, '..', 'static', 'images');

const TARGETS = [
	{ format: 'avif', options: { quality: 55, effort: 6 } },
	{ format: 'webp', options: { quality: 78, effort: 6 } }
];

async function optimize(file) {
	const fullPath = join(IMAGE_DIR, file);
	const ext = extname(file).toLowerCase();
	if (!['.jpg', '.jpeg', '.png'].includes(ext)) return;

	const name = basename(file, ext);
	const sourceStat = await stat(fullPath);

	for (const { format, options } of TARGETS) {
		const out = join(IMAGE_DIR, `${name}.${format}`);
		await sharp(fullPath).toFormat(format, options).toFile(out);
		const outStat = await stat(out);
		const reduction = ((1 - outStat.size / sourceStat.size) * 100).toFixed(1);
		console.log(`  ${file} -> ${name}.${format} ${formatBytes(outStat.size)} (${reduction}% smaller)`);
	}
}

function formatBytes(bytes) {
	if (bytes < 1024) return bytes + ' B';
	if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
	return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

async function main() {
	try {
		await mkdir(IMAGE_DIR, { recursive: true });
	} catch {}
	const files = await readdir(IMAGE_DIR);
	console.log(`Optimizing images in ${IMAGE_DIR}`);
	for (const file of files) {
		await optimize(file);
	}
	console.log('Done.');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
