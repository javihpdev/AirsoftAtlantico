import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const missing = [];

function walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full);
		else if (entry.isFile() && entry.name.endsWith('.svelte')) {
			const content = fs.readFileSync(full, 'utf8');
			for (const match of content.matchAll(/<img\b[^>]*>/gis)) {
				if (!/\balt=/.test(match[0])) {
					missing.push(path.relative(root, full));
				}
			}
		}
	}
}

walk(path.join(root, 'src'));
if (missing.length) {
	console.error(`Imágenes sin atributo alt: ${[...new Set(missing)].join(', ')}`);
	process.exit(1);
}
console.log('Todas las imágenes tienen atributo alt.');
