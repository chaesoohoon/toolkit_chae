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
import { aiChanges, aiSkills, toolTips } from './aiNow.js';
import { agents } from './agents.js';
import { guideJobs } from './aiGuide.js';
import { fixes } from './fixes.js';
import { labs, makers } from './labs.js';
import { lessons } from './lessons.js';
import { shortNotes } from './shortNotes.js';
import { webProjects } from './vibeGuide.js';
import { words } from './words.js';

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
    asText(item.aliases),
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
    isNew: Boolean(item.isNew || item.updatedAt === '2026.12' || item.reviewedAt === '2026.12'),
    popular: Boolean(item.popular || item.featured || item.recommended),
    updatedAt: item.reviewedAt || item.updatedAt || '',
    searchText: aliases,
    ...overrides,
  };
}

// 새 실습 자료. 검색 결과에서 가장 먼저 보이도록 앞에 둔다.
const fresh = { reviewedAt: '2026.12' };
const learnIndex = [
  ...labs.map((item) => entry({ ...fresh, ...item, category: item.program, tags: [item.learn, ...item.keywords], popular: true }, '만져 보기', `/practice/${item.id}`)),
  ...makers.map((item) => entry({ ...fresh, id: item.id, title: item.title, summary: item.summary, category: '도구', program: item.out, tags: item.keywords, popular: true }, '바로 쓰는 도구', `/make/${item.id}`)),
  ...guideJobs.map((item) => entry({ ...fresh, id: item.id, title: item.title, summary: `${item.tool}: ${item.get}`, category: 'AI 활용법', program: item.who === 'claude' ? '클로드 Claude' : item.who === 'chatgpt' ? '챗GPT 챗지피티 ChatGPT' : '클로드 챗GPT', steps: item.how }, 'AI 활용', `/claude-chatgpt?job=${item.id}`)),
  ...agents.map((item) => entry({ ...fresh, id: item.id, title: `${item.name} (${item.official})${item.alias ? `, ${item.alias[0]}` : ''}`, summary: item.does, category: 'AI 비서', program: item.maker, tags: ['에이전트', '비서', ...(item.alias || []), ...item.uses] }, 'AI 비서', `/ai-agents#${item.id}`)),
  ...lessons.map((item) => entry({ ...fresh, ...item, category: item.field, difficulty: item.level === '왕초보' ? '초급' : item.level, tags: [item.program, item.result, ...item.ready], steps: item.steps.flatMap((step) => [step.t, ...step.do, step.stuck || '']), popular: item.order === 1 }, '수업 따라 하기', `/class/${item.id}`)),
  ...fixes.map((item) => entry({ ...fresh, id: item.id, title: item.q, summary: item.a[0], category: item.program, program: item.program, tags: item.tags, steps: item.a, popular: item.top }, '해결법', `/fix?id=${item.id}`)),
  ...words.map((item) => entry({ ...fresh, id: item.id, title: item.name, summary: item.say, category: item.group, program: item.group, tags: item.how }, '쉬운 말', `/words?q=${encodeURIComponent(item.name)}`)),
  ...shortNotes.map((item) => entry({ ...fresh, id: item.id, title: item.title, summary: item.check, category: item.field, program: item.field, steps: item.actions }, '수업 노트', `/class#${item.id}`)),
  ...aiChanges.map((item) => entry({ ...fresh, id: item.id, title: item.title, summary: item.body, category: 'AI 소식', program: 'AI', tags: item.todo }, 'AI 최신', '/ai-now#changes')),
  ...aiSkills.map((item) => entry({ ...fresh, id: item.id, title: item.title, summary: item.good, category: 'AI 활용법', program: 'AI', tags: item.when }, 'AI 최신', `/ai-now#${item.id}`)),
  ...toolTips.map((item) => entry({ ...fresh, id: `tip-${item.id}`, title: `${item.name} 꿀팁`, summary: item.good, category: 'AI 꿀팁', program: item.name, tags: item.tips.flat() }, 'AI 최신', `/ai-now?tool=${item.id}#tips`)),
  ...webProjects.map((item) => entry({ ...fresh, id: item.id, title: item.title, summary: item.desc, category: item.category, program: '웹', difficulty: item.level === '입문' ? '초급' : '중급', steps: item.actions }, '웹 과제', `/projects/${item.id}`)),
];

export const contentIndex = [
  ...learnIndex,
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
  return contentIndex
    .filter((item) => tokens.every((token) => item.searchText.includes(token)))
    .map((item, order) => ({ item, order, score: rank(item, tokens) }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ item }) => item);
}

// 제목에 찾는 말이 있으면 위로, 실습과 해결법은 조금 더 위로 올린다.
export function rank(item, tokens) {
  const title = item.title.normalize('NFKC').toLocaleLowerCase('ko-KR');
  const summary = item.summary.toLocaleLowerCase('ko-KR');
  const boost = { '수업 따라 하기': 3, 해결법: 3, '쉬운 말': 2, 도구: 1, '그래픽 팁': 1 }[item.type] || 0;
  return tokens.reduce((sum, token) => sum + (title === token ? 12 : title.startsWith(token) ? 8 : title.includes(token) ? 6 : summary.includes(token) ? 2 : 0), boost);
}
