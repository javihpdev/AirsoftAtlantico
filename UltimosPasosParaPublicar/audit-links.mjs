import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const routes = [];

function walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full);
		else if (entry.isFile() && entry.name.endsWith('.svelte')) routes.push(full);
	}
}

walk(path.join(root, 'src'));
const broken = new Set();
const hrefPattern = /(?:href|src)=["'](\/[^"'#?]+)["']/g;

for (const file of routes) {
	const content = fs.readFileSync(file, 'utf8');
	for (const match of content.matchAll(hrefPattern)) {
		const reference = match[1];
		const fileReference = path.join(root, 'static', reference.replace(/^\//, '').replace(/\/$/, ''));
		const routeCandidate = path.join(root, 'src', 'routes', reference.replace(/^\//, '').replace(/\/$/, ''));
		if (
			reference.startsWith('/server/') ||
			fs.existsSync(fileReference) ||
			fs.existsSync(`${routeCandidate}/+page.svelte`) ||
			fs.existsSync(`${fileReference}.html`)
		) continue;
		broken.add(`${path.relative(root, file)} -> ${reference}`);
	}
}

if (broken.size) {
	console.error([...broken].join('\n'));
	process.exit(1);
}
console.log('No se encontraron referencias locales claramente rotas.');
