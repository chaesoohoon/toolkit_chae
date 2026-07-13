import { aiTips } from './aiTips.js';
import { graphicTips } from './graphicTips.js';
import { portfolioKits } from './portfolioKits.js';
import { prompts } from './prompts.js';
import { recipes } from './recipes.js';
import { resources } from './resources.js';
import { sites } from './sites.js';
import { designSources } from './sources.js';
import { tools } from './tools.js';
import { videoTips } from './videoTips.js';

const asText = (value) => (Array.isArray(value) ? value.join(' ') : value || '');

function entry(item, type, href, overrides = {}) {
  const title = item.title || item.name;
  const summary = item.summary || item.description || item.useCase || item.preview || item.result || '';
  const category = item.toolCategory || item.category || item.categories?.[0] || type;
  const program = item.program || asText(item.tools) || asText(item.tags?.slice(0, 3));
  const aliases = [
    title,
    summary,
    category,
    program,
    item.result,
    item.projectType,
    item.shootingFree ? '촬영 없이 제작 얼굴 없는 영상' : '',
    asText(item.tags),
    asText(item.whenToUse),
    asText(item.steps),
    asText(item.checklist),
    asText(item.problems),
    asText(item.solutions),
    asText(item.studentMistakes),
  ]
    .join(' ')
    .normalize('NFKC')
    .toLocaleLowerCase('ko-KR');

  return {
    id: `${type}:${item.id}`,
    sourceId: item.id,
    type,
    title,
    summary,
    category,
    program,
    href,
    difficulty: item.difficulty || '전체',
    pricing: item.pricing || '',
    projectType: item.projectType || '',
    shootingFree: Boolean(item.shootingFree),
    isNew: Boolean(item.isNew || item.updatedAt === '2026.07' || item.reviewedAt === '2026.07'),
    popular: Boolean(item.popular || item.featured || item.recommended),
    updatedAt: item.reviewedAt || item.updatedAt || '',
    searchText: aliases,
    ...overrides,
  };
}

export const contentIndex = [
  ...tools.map((item) => entry(item, '도구', `/tools/${item.id}`)),
  ...aiTips.map((item) => entry(item, 'AI 팁', `/tips/${item.id}`)),
  ...graphicTips.map((item) => entry(item, '그래픽 팁', `/tips/${item.id}`)),
  ...videoTips.map((item) => entry(item, '영상 팁', `/tips/${item.id}`)),
  ...prompts.map((item) => entry(item, '프롬프트', `/prompts?search=${encodeURIComponent(item.title)}`)),
  ...recipes.map((item) => entry(item, '작업 레시피', `/recipes/${item.id}`)),
  ...sites.map((item) => entry(item, '사이트', `/sites/${item.id}`)),
  ...designSources.map((item) => entry(item, '디자인 소스', `/sources?search=${encodeURIComponent(item.title)}`)),
  ...resources.map((item) => entry(item, '자료실', `/resources?search=${encodeURIComponent(item.title)}`)),
  ...portfolioKits.map((item) => entry(item, '포트폴리오', '/portfolio')),
];

export function searchContent(query, limit = 20) {
  const tokens = query
    .normalize('NFKC')
    .toLocaleLowerCase('ko-KR')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return [];
  return contentIndex.filter((item) => tokens.every((token) => item.searchText.includes(token))).slice(0, limit);
}
