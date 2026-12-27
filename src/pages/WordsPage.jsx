import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Chips from '../components/learn/Chips.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { wordGroups, words } from '../data/words.js';

export default function WordsPage() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [group, setGroup] = useState('전체');
  useEffect(() => setQuery(params.get('q') || ''), [params]);
  const list = useMemo(() => {
    const key = query.trim().toLocaleLowerCase('ko-KR');
    return words.filter((word) => (group === '전체' || word.group === group) && (!key || `${word.name}${word.say}${word.how}`.toLocaleLowerCase('ko-KR').includes(key)));
  }, [query, group]);

  return (
    <div className="page-shell">
      <PageMeta title="쉬운 말 사전" description="수업에서 나오는 디자인, 영상, 웹 용어를 쉬운 말로 풀어 둔 사전" />
      <PageHead title="쉬운 말 사전">수업에서 자주 나오는 말만 골랐어요. 외우지 말고 필요할 때 찾아봐요.</PageHead>
      <label className="big-search"><Search className="h-5 w-5" aria-hidden="true" /><span className="sr-only">용어 검색</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예) 레이어, 도련, 키프레임" /></label>
      <Chips label="분류 고르기" items={wordGroups} active={group} onChange={setGroup} />
      <p className="result-count" role="status">{list.length ? `${list.length}개` : '아직 없는 말이에요. 다른 말로 찾아보세요.'}</p>
      <dl className="word-grid">
        {list.map((word) => <div key={word.id}><dt>{word.name}</dt><dd className="word-say">{word.say}</dd><dd className="word-how">{word.how}</dd></div>)}
      </dl>
    </div>
  );
}
