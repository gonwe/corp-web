#!/usr/bin/env node
/**
 * 配置生成脚本
 * 读取 config.yaml → 生成 src/generated/config.ts + 更新 index.html
 * 在 dev/build 前自动运行，用户只需维护 config.yaml
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const yaml = require('js-yaml');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// ---------- 1. 读取 config.yaml ----------
const config = yaml.load(readFileSync(join(ROOT, 'config.yaml'), 'utf-8'));

// ---------- 2. 生成 src/generated/config.ts ----------
const ts = `// 此文件由 scripts/gen-config.mjs 自动生成 — 请勿手动修改
// 修改配置请编辑根目录 config.yaml
export interface ServiceItem {
	icon: string;
	title: string;
	desc: string;
}

export interface StatItem {
	value: string;
	label: string;
}

export interface NewsItem {
	id: number;
	title: string;
	date: string;
	summary: string;
	content: string;
}

export interface ValueItem {
	icon: string;
	title: string;
	desc: string;
}

export interface FlowItem {
	icon: string;
	title: string;
	desc: string;
}

export const config = ${JSON.stringify(config, null, '\t')};
`;

mkdirSync(join(ROOT, 'src/generated'), { recursive: true });
writeFileSync(join(ROOT, 'src/generated/config.ts'), ts);

// ---------- 3. 更新 index.html (title / description / favicon) ----------
const indexPath = join(ROOT, 'index.html');
let html = readFileSync(indexPath, 'utf-8');

const site = config.site || {};
if (site.title) html = html.replace(/<title>.*?<\/title>/, `<title>${site.title}</title>`);
if (site.description) html = html.replace(/name="description" content="[^"]*"/, `name="description" content="${site.description}"`);
if (site.favicon) html = html.replace(/href="assets\/image\/favicon[^"]*"/, `href="${site.favicon}"`);

writeFileSync(indexPath, html);

console.log('✅ config.yaml → src/generated/config.ts + index.html');
