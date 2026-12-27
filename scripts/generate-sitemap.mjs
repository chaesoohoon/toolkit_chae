import { mkdir, writeFile } from 'node:fs/promises';
import { aiTips } from '../src/data/aiTips.js';
import { graphicTips } from '../src/data/graphicTips.js';
import { recipes } from '../src/data/recipes.js';
import { sites } from '../src/data/sites.js';
import { tools } from '../src/data/tools.js';
import { lessons } from '../src/data/lessons.js';
import { labs, makers } from '../src/data/labs.js';
import { webProjects } from '../src/data/vibeGuide.js';
import { videoTips } from '../src/data/videoTips.js';

const configuredUrl =
  process.env.VITE_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL;

if (!configuredUrl) {
  console.log('Sitemap skipped: set VITE_SITE_URL or build on Vercel.');
  process.exit(0);
}

const siteUrl = configuredUrl.startsWith('http') ? configuredUrl : 'https://' + configuredUrl;
const staticRoutes = ['/', '/class', '/practice', '/make', '/keys', '/claude-chatgpt', '/ai-agents', '/fix', '/ai-now', '/prompt-maker', '/cheatsheet', '/words', '/projects', '/library', '/sites', '/sources', '/ai', '/graphic', '/video', '/obs', '/shortform', '/cinematic', '/shortform-marketing', '/youtube', '/vibe-coding', '/tools', '/prompts', '/recipes', '/resources', '/portfolio', '/about', '/contact', '/search'];
const routes = [
  ...staticRoutes,
  ...lessons.map((item) => '/class/' + item.id),
  ...labs.map((item) => '/practice/' + item.id),
  ...makers.map((item) => '/make/' + item.id),
  ...webProjects.map((item) => '/projects/' + item.id),
  ...tools.map((item) => '/tools/' + item.id),
  ...sites.map((item) => '/sites/' + item.id),
  ...recipes.map((item) => '/recipes/' + item.id),
  ...[...aiTips, ...graphicTips, ...videoTips].map((item) => '/tips/' + item.id),
];

const uniqueRoutes = [...new Set(routes)];
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueRoutes.map((route) => '  <url><loc>' + siteUrl + route + '</loc></url>'),
  '</urlset>',
  '',
].join('\n');

await mkdir(new URL('../public/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml, 'utf8');
await writeFile(new URL('../public/robots.txt', import.meta.url), 'User-agent: *\nAllow: /\n\nSitemap: ' + siteUrl + '/sitemap.xml\n', 'utf8');
console.log('Sitemap generated for ' + siteUrl + ' (' + uniqueRoutes.length + ' routes).');
