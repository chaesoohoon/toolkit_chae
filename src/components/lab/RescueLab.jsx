import { Brush, Eraser, Eye, EyeOff, Move, SquareDashed, Type } from 'lucide-react';
import { useState } from 'react';
import { LabShell, Scenery } from './Lab.jsx';

const tools = [['move', '이동 도구', Move, 'V'], ['marquee', '사각형 선택 윤곽 도구', SquareDashed, 'M'], ['brush', '브러시 도구', Brush, 'B'], ['eraser', '지우개 도구', Eraser, 'E'], ['type', '문자 도구', Type, 'T']];
const base = { tool: 'brush', layer: 'photo', target: 'picture', selection: '', han: false, eyes: { title: true, photo: true, paper: true }, opacity: 100 };
// fix: 이 조건이 되면 고쳐진 것. why: 왜 그랬는지. hint: 두 번 틀리면 보여준다.
const cases = [
  { id: 'selection', say: '하늘을 노랗게 칠하는데 아무리 문질러도 안 칠해져요.', start: { layer: 'photo', selection: 'tiny' }, act: 'paint', fail: '브러시로 하늘을 문질렀지만 그대로예요.', fix: (s) => !s.selection && s.tool === 'brush', where: '선택영역', hint: '그림 오른쪽 아래를 자세히 봐요. 작은 점선이 남아 있어요.', why: '아주 작은 선택영역이 남아 있었어요. 점선 안에서만 칠해지니 하늘은 그대로였어요. Ctrl+D로 풀어요.' },
  { id: 'layer', say: '제목을 빨간색으로 바꾸려는데 사진 색만 이상하게 변해요.', start: { layer: 'photo', tool: 'move' }, act: 'red', fail: '제목은 그대로이고 사진이 붉어졌어요.', fix: (s) => s.layer === 'title', where: '레이어', hint: '레이어 패널에서 지금 밝게 표시된 것이 무엇인지 봐요.', why: '사진 레이어를 고른 채로 색을 바꿨어요. 포토샵은 지금 고른 레이어에만 일해요.' },
  { id: 'mask', say: '마스크로 배경을 가리려는데 사진에 검은 칠이 돼요.', start: { layer: 'photo', target: 'picture', mask: true }, act: 'mask', fail: '사진 위에 검은 줄이 그어졌어요.', fix: (s) => s.layer === 'photo' && s.target === 'mask', where: '레이어', hint: '사진 레이어에는 네모가 두 개 있어요. 테두리가 어느 쪽에 있나요?', why: '마스크 네모가 아니라 그림 네모를 고른 상태였어요. 칠하기 전에 마스크를 한 번 눌러요.' },
  { id: 'tool', say: '하늘에 노란 구름을 그리는데 사진이 자꾸 지워져요.', start: { tool: 'eraser' }, act: 'paint', fail: '문지른 자리가 바둑판이 됐어요.', fix: (s) => s.tool === 'brush', where: '도구', hint: '왼쪽 도구 상자에서 무엇이 켜져 있는지 봐요.', why: '브러시가 아니라 지우개였어요. 둘은 커서가 똑같은 동그라미라 헷갈려요. B를 눌러요.' },
  { id: 'gone', say: '분명히 있던 제목이 통째로 사라졌어요!', start: { layer: 'title', tool: 'move', eyes: { title: true, photo: true, paper: true }, opacity: 0 }, act: 'look', fail: '아직도 제목이 안 보여요.', fix: (s) => s.eyes.title && s.opacity > 50, where: '레이어', hint: '눈은 켜져 있어요. 그 위에 있는 숫자를 봐요.', why: '숫자 키를 잘못 누르면 불투명도가 바뀌어요. 제목 레이어를 고르고 불투명도를 100%로 되돌려요.' },
  { id: 'han', say: 'B를 눌러도, V를 눌러도 도구가 안 바뀌어요.', start: { tool: 'move', han: true }, act: 'key', fail: 'B를 눌렀는데 여전히 이동 도구예요.', fix: (s) => !s.han, where: '키보드', hint: '키보드가 한글 상태인지 영어 상태인지 봐요.', why: '한글 상태에서는 B가 ㅠ로 들어가요. 한/영 키를 한 번 누르면 단축키가 돌아와요.' },
];
const actName = { paint: '하늘을 문질러 보기', red: '빨간색으로 바꿔 보기', mask: '배경을 검정으로 칠해 보기', look: '화면 다시 보기', key: 'B 눌러 보기' };

function Stage({ s, item, result }) {
  const ok = result === 'ok';
  const bad = result === 'fail';
  const titleOn = s.eyes.title;
  const titleColor = item.id === 'layer' && ok ? '#E5483F' : '#fff';
  const hide = item.id === 'mask' && ok;
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="문제가 생긴 포스터">
      <defs><pattern id="rescue-check" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16H0z" fill="#fff" /><path d="M0 0h8v8H0zM8 8h8v8H8z" fill="#DFE1D9" /></pattern><mask id="rescue-mask"><path fill="#fff" d="M0 0h360v280H0z" />{hide && <path d="M0 0H360V92C250 70 120 78 0 110Z" fill="#000" />}</mask></defs>
      <path d="M0 0h360v280H0z" fill="url(#rescue-check)" />
      {s.eyes.paper && <path d="M0 0h360v280H0z" fill={hide || !s.eyes.photo ? '#F7C9B8' : '#F2EEDF'} />}
      {s.eyes.photo && <g mask="url(#rescue-mask)"><Scenery w={360} h={280} id="rescue" road={false} />
        {item.id === 'layer' && bad && <path d="M0 0h360v280H0z" fill="#D8333F" opacity=".5" />}
        {item.act === 'paint' && ok && <path d="M34 52c50-24 66 22 112-4s64 18 108-8 50 4 72-6" fill="none" stroke="#FFD93B" strokeWidth="24" strokeLinecap="round" />}
        {item.id === 'mask' && bad && <path d="M40 60c60-26 84 24 140-4s70 10 120-8" fill="none" stroke="#151515" strokeWidth="24" strokeLinecap="round" />}
      </g>}
      {item.id === 'tool' && bad && <path d="M40 60c60-26 84 24 140-4s70 10 120-8" fill="none" stroke="url(#rescue-check)" strokeWidth="26" strokeLinecap="round" />}
      {titleOn && <g opacity={s.opacity / 100} fill={titleColor}><text x="24" y="226" fontSize="38" fontWeight="900">여름 산책</text><text x="26" y="254" fontSize="14" fontWeight="650">8월의 마지막 전시</text></g>}
      {s.selection === 'tiny' && <rect x="326" y="252" width="13" height="10" fill="none" stroke="#fff" strokeWidth="2" /> }
      {s.selection === 'tiny' && <rect x="326" y="252" width="13" height="10" fill="none" stroke="#000" strokeWidth="2" className="ants" />}
    </svg>
  );
}

export default function RescueLab({ learned }) {
  const [at, setAt] = useState(0);
  const [s, setS] = useState({ ...base, ...cases[0].start });
  const [result, setResult] = useState('');
  const [misses, setMisses] = useState(0);
  const [saved, setSaved] = useState([]);
  const item = cases[at];
  const change = (part) => { if (result === 'ok') return; setS({ ...s, ...part }); setResult(''); };
  const open = (index) => { setAt(index); setS({ ...base, ...cases[index].start }); setResult(''); setMisses(0); };
  const attempt = () => {
    if (item.fix(s)) { setResult('ok'); if (item.id === 'han') setS({ ...s, tool: 'brush' }); if (!saved.includes(item.id)) setSaved([...saved, item.id]); } else { setResult('fail'); setMisses(misses + 1); }
  };
  const layers = [['title', '제목', 'thumb-text'], ['photo', '풍경 사진', 'thumb-photo'], ['paper', '배경', 'thumb-paper']];
  const all = saved.length === cases.length;

  return (
    <LabShell id="rescue" goals={cases.map((one, index) => [saved.includes(one.id) ? `${index + 1}번 ${one.where}` : `${index + 1}번 원인은?`, saved.includes(one.id)])} message={result === 'ok' ? item.why : result === 'fail' ? `${item.fail} ${misses >= 2 ? item.hint : '레이어, 선택영역, 도구 순서로 봐요.'}` : '화면에서 원인을 찾아 고친 다음, 연두색 단추를 눌러 확인해요.'} tone={result === 'fail' ? 'bad' : ''} learned={learned} onReset={() => { setSaved([]); open(0); }}>
      <div className="rescue-ask"><p><small>{at + 1}번째 도움 요청</small>{item.say}</p><div className="rescue-tabs" role="group" aria-label="문제 고르기">{cases.map((one, index) => <button key={one.id} type="button" aria-pressed={index === at} aria-label={`${index + 1}번 문제${saved.includes(one.id) ? ', 고쳤어요' : ''}`} className={saved.includes(one.id) ? 'is-saved' : ''} onClick={() => open(index)}>{index + 1}</button>)}</div></div>
      <div className="app-window is-ps">
        <div className="ps-tools" role="group" aria-label="도구 상자">{tools.map(([id, name, Icon, key]) => <button key={id} type="button" aria-pressed={s.tool === id} title={`${name} ${key}`} aria-label={name} onClick={() => change({ tool: id })}><Icon className="h-5 w-5" /></button>)}</div>
        <div className="app-canvas"><p className="ps-options"><span>{tools.find(([id]) => id === s.tool)[1]}</span><span className={s.han ? 'is-han' : ''}>{s.han ? '가 한글' : 'A 영어'}</span></p><Stage s={s} item={item} result={result} /></div>
        <div className="app-side">
          <label className="ps-opacity">불투명도<select value={s.layer === 'title' ? s.opacity : 100} disabled={s.layer !== 'title'} onChange={(event) => change({ opacity: Number(event.target.value) })}>{[0, 25, 50, 100].map((value) => <option key={value} value={value}>{value}%</option>)}</select></label>
          <ol className="lab-layers">
            {layers.map(([id, name, thumb]) => (
              <li key={id} className={s.layer === id ? 'is-on' : ''}>
                <button type="button" className="ps-eye" aria-pressed={s.eyes[id]} aria-label={`${name} 눈 ${s.eyes[id] ? '끄기' : '켜기'}`} onClick={() => change({ eyes: { ...s.eyes, [id]: !s.eyes[id] } })}>{s.eyes[id] ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</button>
                <button type="button" className="ps-thumb" aria-label={`${name} 그림 고르기`} aria-pressed={s.layer === id && s.target === 'picture'} onClick={() => change({ layer: id, target: 'picture' })}><span className={`hero-thumb ${thumb}`} style={id === 'paper' ? { background: '#F7C9B8' } : undefined} aria-hidden="true">{id === 'title' ? 'T' : ''}</span></button>
                {id === 'photo' && item.id === 'mask' && <button type="button" className="ps-thumb" aria-label="풍경 사진의 마스크 고르기" aria-pressed={s.layer === id && s.target === 'mask'} onClick={() => change({ layer: id, target: 'mask' })}><span className="hero-thumb is-white" aria-hidden="true" /></button>}
                <button type="button" className="ps-name" onClick={() => change({ layer: id, target: 'picture' })}>{name}</button>
              </li>
            ))}
          </ol>
          <div className="app-buttons"><button type="button" onClick={() => change({ selection: '' })}>Ctrl+D 선택 풀기</button><button type="button" onClick={() => change({ han: !s.han })}>한/영 키</button></div>
          {result === 'ok'
            ? <button type="button" className="app-wide-button" disabled={all} onClick={() => open((cases.findIndex((one) => !saved.includes(one.id)) + cases.length) % cases.length)}>{all ? '모두 고쳤어요' : '다음 문제'}</button>
            : <button type="button" className="app-wide-button" onClick={attempt}>{actName[item.act]}</button>}
        </div>
      </div>
    </LabShell>
  );
}
