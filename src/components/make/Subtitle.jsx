import { Download, FileAudio, Hand, Pause, Play, Undo2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { saveBlob } from '../../lib/files.js';
import { clock, splitLines, toSrt } from '../../lib/srt.js';
import { PRIVACY } from './PhotoSize.jsx';

const example = '포기하고 싶은 날이 있어요\n그럴 땐 오늘 한 일을\n하나만 적어 보세요\n작은 한 줄이\n내일의 나를 데려와요';

export default function Subtitle() {
  const [script, setScript] = useState(example);
  const [rows, setRows] = useState([]);
  const [media, setMedia] = useState(null);
  const [at, setAt] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);
  const fake = useRef({ from: 0, base: 0 });
  const [error, setError] = useState('');

  useEffect(() => () => { if (media) URL.revokeObjectURL(media.url); }, [media]);
  // 소리 파일이 없으면 시계로 연습한다.
  useEffect(() => {
    if (!playing) return undefined;
    let frame;
    const tick = () => { setTime(player.current ? player.current.currentTime : fake.current.base + (performance.now() - fake.current.from) / 1000); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  const nowTime = () => (player.current ? player.current.currentTime : playing ? fake.current.base + (performance.now() - fake.current.from) / 1000 : fake.current.base);

  const seek = (value) => { if (player.current) player.current.currentTime = value; fake.current = { from: performance.now(), base: value }; setTime(value); };
  const toggle = async () => {
    if (player.current) { if (playing) player.current.pause(); else { try { await player.current.play(); } catch { setError('이 파일은 재생할 수 없어요. MP3나 MP4로 바꿔 넣어요.'); } } return; }
    if (playing) fake.current.base = nowTime(); else fake.current.from = performance.now();
    setPlaying(!playing);
  };
  const begin = () => { setRows(splitLines(script)); setAt(0); setError(''); if (player.current) player.current.pause(); setPlaying(false); seek(0); };
  // 한 번 누르면 그 줄이 시작되고, 앞줄은 그 자리에서 끝난다. 마지막 줄 뒤에 한 번 더 누르면 끝.
  const tap = () => {
    if (!playing || at > rows.length) return;
    const t = nowTime();
    setRows((list) => list.map((row, i) => (i === at - 1 ? { ...row, end: Math.max(row.start + 0.2, t) } : i === at ? { ...row, start: t, end: t + 2 } : row)));
    setAt(at + 1);
    if (at === rows.length) { if (player.current) player.current.pause(); else { fake.current.base = t; setPlaying(false); } }
  };
  const undo = () => { if (!at) return; const back = at - 1; setRows((list) => list.map((row, i) => (i === back ? { ...row, start: null, end: null } : row))); const from = rows[Math.max(0, back - 1)]?.start ?? 0; setAt(back); seek(Math.max(0, from)); };

  const tapRef = useRef(tap); tapRef.current = tap;
  useEffect(() => {
    if (!rows.length) return undefined;
    const key = (event) => { if (event.code !== 'Space' || event.target.closest('input, textarea, select, button, a')) return; event.preventDefault(); if (!event.repeat) tapRef.current(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [rows.length]);

  const ready = rows.length > 0 && rows.every((row) => row.start != null);
  const srt = useMemo(() => (rows.length ? toSrt(rows) : ''), [rows]);
  // 시작을 옮기면 앞줄의 끝도 같이 옮겨서 겹치거나 비지 않게 한다.
  const nudge = (index, by) => setRows((list) => {
    const before = list[index - 1];
    const from = Math.max(before?.start != null ? before.start + 0.2 : 0, Math.round((list[index].start + by) * 100) / 100);
    return list.map((row, i) => (i === index ? { ...row, start: from, end: Math.max(row.end, from + 0.2) } : i === index - 1 && row.start != null && (row.end > from || Math.abs(row.end - list[index].start) < 0.02) ? { ...row, end: from } : row));
  });
  const showing = rows.find((row) => row.start != null && time >= row.start && time < row.end);
  const clash = rows.findIndex((row, i) => row.start != null && (row.end <= row.start || (rows[i + 1]?.start != null && row.end > rows[i + 1].start + 0.001)));

  return (
    <div className="make-grid">
      <div>
        <ol className="make-steps">
          <li><h2>목소리나 영상을 넣어요</h2><label className="file-line"><FileAudio className="h-5 w-5" aria-hidden="true" /><span>{media ? media.name : '소리나 영상 파일 고르기'}</span><input type="file" accept="audio/*,video/*" onChange={(event) => { const [file] = event.target.files; event.target.value = ''; if (!file) return; setError(''); setPlaying(false); setMedia({ url: URL.createObjectURL(file), name: file.name, video: file.type.startsWith('video') }); }} /></label><p className="make-help">파일이 없어도 시계에 맞춰 연습할 수 있어요.</p></li>
          <li><label className="make-text"><h2>대본을 한 줄에 자막 하나씩 적어요</h2><textarea rows={7} value={script} onChange={(event) => setScript(event.target.value)} /></label><button type="button" className="btn-primary" onClick={begin} disabled={!splitLines(script).length}>{rows.length ? '이 대본으로 다시 맞추기' : '맞추기 시작'}</button></li>
        </ol>
      </div>
      <div className="make-panel is-dark">
        <h2>말이 시작될 때마다 탁</h2>
        <div className="sub-screen">
          {media && (media.video ? <video ref={player} src={media.url} playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} /> : <audio ref={player} src={media.url} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />)}
          <p>{showing?.text || (rows.length ? '' : '왼쪽에서 맞추기 시작을 눌러요')}</p>
        </div>
        <div className="sub-bar"><button type="button" onClick={(event) => { event.currentTarget.blur(); toggle(); }} disabled={!rows.length}>{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}{playing ? '멈추기' : '재생'}</button><span>{clock(time, '.').slice(3, 11)}</span><button type="button" onClick={undo} disabled={!at}><Undo2 className="h-5 w-5" />한 줄 되돌리기</button></div>
        <button type="button" className="tap-button" onPointerDown={(event) => { event.preventDefault(); tap(); }} onKeyDown={(event) => { if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) { event.preventDefault(); tap(); } }} disabled={!rows.length || !playing || at > rows.length}><Hand className="h-7 w-7" aria-hidden="true" /><b>탁</b><span>{!rows.length ? '' : at < rows.length ? `다음: ${rows[at].text}` : at === rows.length ? '마지막 말이 끝나면 한 번 더' : '다 맞췄어요'}</span></button>
        <p className="make-help">PC에서는 스페이스바로도 돼요.</p>
        {rows.length > 0 && <ol className="sub-rows">{rows.map((row, i) => <li key={i} className={i === at - 1 ? 'is-now' : ''}><button type="button" onClick={() => row.start != null && seek(row.start)}>{row.start == null ? '--:--' : clock(row.start, '.').slice(3, 10)}</button><input value={row.text} aria-label={`${i + 1}번째 자막`} onChange={(event) => setRows(rows.map((item, k) => (k === i ? { ...item, text: event.target.value } : item)))} />{row.start != null && <span className="sub-nudge"><button type="button" aria-label="0.1초 빨리 시작" onClick={() => nudge(i, -0.1)}>-0.1</button><button type="button" aria-label="0.1초 늦게 시작" onClick={() => nudge(i, 0.1)}>+0.1</button></span>}</li>)}</ol>}
        {clash >= 0 && <p className="make-warn">{clash + 1}번째 자막이 다음 자막과 겹쳐요. 다음 줄을 조금 늦춰요.</p>}
        {error && <p className="make-error" role="alert">{error}</p>}
        <button type="button" className="app-wide-button" disabled={!ready} onClick={() => saveBlob(new Blob(['\ufeff', srt], { type: 'application/x-subrip' }), '자막.srt')}><Download className="h-5 w-5" />SRT 파일 저장</button>
        <p className="make-help">프리미어에서는 파일 &gt; 가져오기로 SRT를 불러와 타임라인에 끌어 놓아요.</p>
        <p className="make-privacy">{PRIVACY}</p>
      </div>
    </div>
  );
}
