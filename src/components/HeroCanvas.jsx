// 첫 화면의 연습용 포스터. 눈을 껐다 켜면 레이어가 무엇인지 바로 보인다.
import { CornerDownRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

const names = { text: '글자', photo: '풍경 사진', frame: '동그란 틀', paper: '배경색' };
const messages = {
  text: ['글자만 켰어요. 사진은 그대로예요.', '글자만 사라졌어요. 사진은 그대로예요. 그래서 레이어를 나눠요.'],
  photo: ['사진이 틀 안에 다시 들어왔어요.', '사진을 끄니 아래에 있던 동그란 틀이 보여요.'],
  frame: ['틀이 돌아왔어요.', '틀을 끄면 그 안에 담긴 사진도 같이 사라져요.'],
  paper: ['배경색을 다시 깔았어요.', '배경을 끄면 바둑판이 보여요. 투명하다는 뜻이에요.'],
};

export default function HeroCanvas() {
  const [on, setOn] = useState({ text: true, photo: true, frame: true, paper: true });
  const [clip, setClip] = useState(true);
  const [picked, setPicked] = useState('photo');
  const [message, setMessage] = useState('눈 모양을 눌러 레이어를 껐다 켜 보세요.');

  const toggle = (id) => {
    const next = !on[id];
    setOn({ ...on, [id]: next });
    setPicked(id);
    setMessage(id === 'frame' && !next && !clip ? '틀이 사라졌어요. 사진은 따로라서 남아 있어요.' : messages[id][next ? 0 : 1]);
  };
  const toggleClip = () => {
    setClip(!clip);
    setPicked('photo');
    setMessage(clip ? '클리핑을 풀었어요. 사진이 틀 밖으로 나와요.' : '클리핑 마스크를 걸었어요. 틀 모양만큼만 보여요.');
  };
  const photo = on.photo && (clip ? on.frame : true);

  return (
    <div className="hero-app">
      <div className="hero-board">
        <svg viewBox="0 0 300 375" role="img" aria-label="레이어 네 장으로 만든 연습 포스터">
          <defs>
            <pattern id="hero-check" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff" /><path d="M0 0h10v10H0zM10 10h10v10H10z" fill="#DFE1D9" /></pattern>
            <clipPath id="hero-clip">{clip ? <circle cx="150" cy="168" r="112" /> : <rect x="16" y="42" width="268" height="252" />}</clipPath>
          </defs>
          <rect width="300" height="375" fill="url(#hero-check)" />
          {on.paper && <rect width="300" height="375" fill="#C9F451" />}
          {on.frame && <circle cx="150" cy="168" r="112" fill="#222620" />}
          {photo && <g clipPath="url(#hero-clip)"><rect x="16" y="42" width="268" height="252" fill="#A9D3E8" /><circle cx="206" cy="108" r="25" fill="#FFF3C4" /><path d="M16 230 86 138 128 190 172 128 284 246V294H16Z" fill="#6E9B86" /><path d="M16 262C70 226 120 236 164 258S250 268 284 244V294H16Z" fill="#33574A" /><path d="M128 294c14-26 30-32 26-52" stroke="#EFE6C8" strokeWidth="7" strokeLinecap="round" fill="none" /></g>}
          {on.text && <g fill="#222620"><text x="22" y="322" fontSize="32" fontWeight="900">한 번 더,</text><text x="22" y="359" fontSize="32" fontWeight="900">혼자서.</text><text x="278" y="359" fontSize="11" fontWeight="700" textAnchor="end">채수훈 클래스</text></g>}
        </svg>
      </div>
      <div className="hero-layers">
        <p className="hero-layers-title">레이어</p>
        <ol>
          {['text', 'photo', 'frame', 'paper'].map((id) => (
            <li key={id} className={picked === id ? 'is-on' : ''}>
              <button type="button" className="hero-eye" aria-pressed={on[id]} aria-label={`${names[id]} 레이어 ${on[id] ? '끄기' : '켜기'}`} onClick={() => toggle(id)}>{on[id] ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}</button>
              {id === 'photo' && clip && <CornerDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span className={`hero-thumb thumb-${id}`} aria-hidden="true">{id === 'text' ? 'T' : ''}</span>
              <span>{names[id]}</span>
            </li>
          ))}
        </ol>
        <button type="button" className="hero-clip" aria-pressed={clip} onClick={toggleClip}>클리핑 마스크 {clip ? '풀기' : '걸기'}</button>
        <p className="hero-message" role="status">{message}</p>
      </div>
    </div>
  );
}
