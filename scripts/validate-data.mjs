import { aiTips } from '../src/data/aiTips.js';
import { graphicTips } from '../src/data/graphicTips.js';
import { portfolioKits } from '../src/data/portfolioKits.js';
import { prompts } from '../src/data/prompts.js';
import { recipes } from '../src/data/recipes.js';
import { resources } from '../src/data/resources.js';
import { sites } from '../src/data/sites.js';
import { designSources } from '../src/data/sources.js';
import { tools } from '../src/data/tools.js';
import { aiChanges, aiRules, aiSkills, toolTips } from '../src/data/aiNow.js';
import { fixes, fixPrograms } from '../src/data/fixes.js';
import { graphicTipGuide } from '../src/data/graphicTipGuide.js';
import { lessonFields, lessons, starterLessonIds } from '../src/data/lessons.js';
import { shortNotes } from '../src/data/shortNotes.js';
import { webProjects } from '../src/data/vibeGuide.js';
import { words } from '../src/data/words.js';
import { videoTips } from '../src/data/videoTips.js';
import { labs, makers } from '../src/data/labs.js';
import { agents } from '../src/data/agents.js';
import { guideFacts, guideJobs, guideNews } from '../src/data/aiGuide.js';
import { spotLengths, spotsFor } from '../src/data/stepSpots.js';
import { decks } from '../src/data/keyDeck.js';

const tips = [...aiTips, ...graphicTips, ...videoTips];
const collections = { tools, tips, prompts, recipes, resources, sites, designSources, portfolioKits, lessons, fixes, words, shortNotes, webProjects, aiChanges, aiSkills, toolTips, labs, makers, agents, guideJobs };
const errors = [];

for (const [name, items] of Object.entries(collections)) {
  const seen = new Set();
  for (const item of items) {
    if (!item.id) errors.push(name + ': missing id');
    else if (seen.has(item.id)) errors.push(name + ': duplicate id ' + item.id);
    seen.add(item.id);
  }
}

const ids = {
  prompts: new Set(prompts.map((item) => item.id)),
  recipes: new Set(recipes.map((item) => item.id)),
  resources: new Set(resources.map((item) => item.id)),
  sites: new Set(sites.map((item) => item.id)),
  tips: new Set(tips.map((item) => item.id)),
};

function check(item, field, target, owner) {
  for (const id of item[field] || []) {
    if (!ids[target].has(id)) errors.push(owner + ' ' + item.id + ': missing ' + field + ' -> ' + id);
  }
}

for (const tool of tools) {
  check(tool, 'relatedPrompts', 'prompts', 'tool');
  check(tool, 'relatedRecipes', 'recipes', 'tool');
}
for (const tip of tips) {
  check(tip, 'relatedPrompts', 'prompts', 'tip');
  check(tip, 'relatedRecipes', 'recipes', 'tip');
  check(tip, 'relatedSites', 'sites', 'tip');
}
for (const recipe of recipes) {
  check(recipe, 'relatedTips', 'tips', 'recipe');
  check(recipe, 'relatedPrompts', 'prompts', 'recipe');
  check(recipe, 'relatedResources', 'resources', 'recipe');
}
for (const site of sites) check(site, 'relatedRecipes', 'recipes', 'site');

// 수업 자료 검사: 빠진 칸, 없는 팁이나 실습으로 가는 연결을 찾는다.
const lessonIds = new Set(lessons.map((item) => item.id));
for (const lesson of lessons) {
  if (!lessonFields.includes(lesson.field)) errors.push('lesson ' + lesson.id + ': unknown field ' + lesson.field);
  for (const field of ['title', 'result', 'summary', 'level', 'minutes']) if (!lesson[field]) errors.push('lesson ' + lesson.id + ': missing ' + field);
  if (!lesson.check?.length || !lesson.ready?.length) errors.push('lesson ' + lesson.id + ': missing check or ready');
  check(lesson, 'more', 'tips', 'lesson');
  const titles = new Set();
  lesson.steps.forEach((step, index) => {
    if (!step.t || !step.do?.length) errors.push('lesson ' + lesson.id + ' step ' + (index + 1) + ': missing title or action');
    if (titles.has(step.t)) errors.push('lesson ' + lesson.id + ': duplicate step title ' + step.t);
    titles.add(step.t);
    for (const layer of step.layers || []) if (!layer.n) errors.push('lesson ' + lesson.id + ' step ' + (index + 1) + ': layer without a name');
  });
}
for (const id of starterLessonIds) if (!lessonIds.has(id)) errors.push('starterLessonIds: missing ' + id);
for (const fix of fixes) {
  if (fix.lesson && !lessonIds.has(fix.lesson)) errors.push('fix ' + fix.id + ': missing lesson ' + fix.lesson);
  if (!fixPrograms.includes(fix.program)) errors.push('fix ' + fix.id + ': unknown program ' + fix.program);
}
for (const [id, guide] of Object.entries(graphicTipGuide)) {
  if (!ids.tips.has(id)) errors.push('graphicTipGuide: unknown tip ' + id);
  if (guide.l && !lessonIds.has(guide.l)) errors.push('graphicTipGuide ' + id + ': missing lesson ' + guide.l);
}
for (const item of [...aiChanges, ...aiRules]) if (item.url && !item.url.startsWith('https://')) errors.push('aiNow ' + item.title + ': url must be https');

// 만져 보기, 누를 곳, AI 활용법 검사
const stepCount = Object.fromEntries(lessons.map((item) => [item.id, item.steps.length]));
for (const lab of labs) for (const [id, step] of lab.lessons) if (!(step < (stepCount[id] || 0))) errors.push('lab ' + lab.id + ': no step ' + id + ' ' + step);
for (const [id, length] of Object.entries(spotLengths)) {
  if (length !== stepCount[id]) errors.push('stepSpots ' + id + ': ' + length + ' rows, lesson has ' + stepCount[id]);
  for (let i = 0; i < length; i += 1) for (const spot of spotsFor(id, i)) if (!['menu', 'tool', 'opt', 'panel', 'canvas', 'time'].includes(spot.kind) || !spot.text || (['panel', 'time'].includes(spot.kind) && !spot.at)) errors.push('stepSpots ' + id + ' ' + i + ': bad spot ' + spot.kind);
}
const known = new Set([...labs.map((item) => '/practice/' + item.id), ...makers.map((item) => '/make/' + item.id), ...lessons.map((item) => '/class/' + item.id), '/class', '/practice', '/make', '/keys', '/fix', '/ai-now', '/prompt-maker', '/cheatsheet', '/projects', '/claude-chatgpt', '/ai-agents']);
for (const job of guideJobs) if (job.link && !known.has(job.link[0].split('?')[0])) errors.push('aiGuide ' + job.id + ': unknown link ' + job.link[0]);
for (const item of [...guideJobs, ...guideNews]) if (!item.url?.startsWith('https://')) errors.push('aiGuide ' + item.title + ': url must be https');
for (const fact of guideFacts) if (!fact.source.startsWith('https://')) errors.push('aiGuide ' + fact.who + ': source must be https');
for (const deck of decks) if (deck.rows.length < 5) errors.push('keyDeck ' + deck.id + ': too few rows');

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(
  'Data valid: ' +
  tools.length + ' tools, ' +
  tips.length + ' tips, ' +
  prompts.length + ' prompts, ' +
  recipes.length + ' recipes, ' +
  sites.length + ' sites, ' +
  lessons.length + ' lessons, ' +
  fixes.length + ' fixes, ' +
  words.length + ' words, ' +
  labs.length + ' labs, ' +
  makers.length + ' makers, ' +
  agents.length + ' agents.',
);
