import { shortcutSheets } from './cheats.js';

// 단축키 표에서 문제로 낼 수 있는 줄만 고른다.
export const decks = shortcutSheets.filter((sheet) => sheet.groups).map((sheet) => ({
  id: sheet.id, name: sheet.name,
  rows: sheet.groups.flatMap((group) => group.rows.filter(([combo]) => !/ 와 |\/|한|←|↑/.test(combo)).map(([combo, what]) => {
    const own = what.match(/^(포토샵|일러스트): ([^,]+)/);
    return [combo, own ? own[2] : what, own ? own[1] : sheet.id === 'starter' ? '어디서나' : sheet.name];
  })),
})).filter((deck) => deck.rows.length >= 4);
