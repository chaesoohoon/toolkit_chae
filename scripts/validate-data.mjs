import { aiTips } from '../src/data/aiTips.js';
import { graphicTips } from '../src/data/graphicTips.js';
import { portfolioKits } from '../src/data/portfolioKits.js';
import { prompts } from '../src/data/prompts.js';
import { recipes } from '../src/data/recipes.js';
import { resources } from '../src/data/resources.js';
import { sites } from '../src/data/sites.js';
import { designSources } from '../src/data/sources.js';
import { tools } from '../src/data/tools.js';
import { videoTips } from '../src/data/videoTips.js';

const tips = [...aiTips, ...graphicTips, ...videoTips];
const collections = { tools, tips, prompts, recipes, resources, sites, designSources, portfolioKits };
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
  sites.length + ' sites.',
);
