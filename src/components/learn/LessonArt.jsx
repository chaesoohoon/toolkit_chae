// 실습마다 완성했을 때의 모습을 그린 작은 그림. 사진 파일 없이 SVG로만 그려서 가볍다.
import { useId } from 'react';

const K = '#222620', L = '#C9F451', V = '#8A73D6', C = '#F2836B', S = '#9CC9E8', W = '#FFFFFF', Y = '#F7D25B', G = '#6FA36B';

const pixels = ['..LLLLLL..', '.LLLLLLLL.', '.LKLLLLKL.', '.LLLKKLLL.', '..LLLLLL..'];
const curveHeart = 'M120 126 C78 98 62 74 78 54 C92 38 114 44 120 62 C126 44 148 38 162 54 C178 74 162 98 120 126Z';

const arts = {
  'ps-first-day': () => (<>
    <rect width="240" height="160" fill="#DDEAF3" />
    <g transform="translate(46 100)"><path d="M0 0 74 -26 148 0 74 26Z" fill={W} stroke={K} strokeWidth="2.5" strokeLinejoin="round" /></g>
    <g transform="translate(46 76)"><path d="M0 0 74 -26 148 0 74 26Z" fill={S} stroke={K} strokeWidth="2.5" strokeLinejoin="round" /></g>
    <g transform="translate(46 52)"><path d="M0 0 74 -26 148 0 74 26Z" fill={L} stroke={K} strokeWidth="2.5" strokeLinejoin="round" /><path d="M46 0 74 -10 102 0 74 10Z" fill="none" stroke={K} strokeWidth="2" strokeDasharray="5 4" /></g>
  </>),
  'ps-insta-poster': (id) => (<>
    <rect width="240" height="160" fill="#E8E2F6" />
    <rect x="72" y="14" width="96" height="132" rx="3" fill={W} />
    <clipPath id={id}><path d="M84 48 154 34 158 108 88 116Z" /></clipPath>
    <g clipPath={`url(#${id})`}><rect x="80" y="30" width="84" height="90" fill={S} /><circle cx="138" cy="56" r="11" fill={Y} /><path d="M76 120 104 78 122 98 138 82 168 120Z" fill={G} /></g>
    <rect x="84" y="124" width="56" height="7" rx="1" fill={K} /><rect x="84" y="135" width="34" height="4" rx="1" fill={V} />
  </>),
  'ps-double-exposure': (id) => (<>
    <rect width="240" height="160" fill="#EFEDE6" />
    <clipPath id={id}><path d="M84 160 C86 140 96 134 100 122 C86 112 82 92 84 72 C86 40 112 22 138 26 C162 30 172 48 170 66 L182 86 L172 92 C174 104 172 114 158 114 L148 114 C146 128 152 140 166 160Z" /></clipPath>
    <g clipPath={`url(#${id})`}><rect width="240" height="160" fill="#BFD8DF" /><circle cx="146" cy="58" r="15" fill={Y} /><path d="M60 110 100 62 126 92 150 70 200 116V160H60Z" fill="#7FA58B" /><path d="M60 136 96 96 108 116 128 92 148 122 164 104 200 146V160H60Z" fill="#35563F" /></g>
  </>),
  'ps-text-reflection': (id) => (<>
    <rect width="240" height="160" fill="#17191A" />
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E5482F" stopOpacity=".55" /><stop offset="1" stopColor="#E5482F" stopOpacity="0" /></linearGradient>
    <text x="120" y="86" textAnchor="middle" fontSize="46" fontWeight="900" fill="#E5482F">붉은밤</text>
    <g transform="translate(0 176) scale(1 -1)"><text x="120" y="86" textAnchor="middle" fontSize="46" fontWeight="900" fill="#E5482F" opacity=".22">붉은밤</text></g>
    <rect x="30" y="92" width="180" height="1" fill="#E5482F" opacity=".35" />
  </>),
  'ps-manual-shadow': (id) => (<>
    <rect width="240" height="160" fill="#F6E9D8" />
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
    <path d="M94 126 150 126 214 100 176 88Z" fill={K} opacity=".32" filter={`url(#${id})`} />
    <rect x="90" y="54" width="58" height="72" rx="9" fill={C} /><rect x="104" y="36" width="30" height="20" rx="4" fill={K} /><rect x="90" y="78" width="58" height="26" fill={W} /><rect x="100" y="88" width="38" height="6" rx="1" fill={K} />
  </>),
  'ps-water-drop': () => (<>
    <rect width="240" height="160" fill="#6F9F63" /><path d="M-10 170 C60 60 150 20 250 -10 V170Z" fill="#83B374" /><path d="M-10 172 C80 90 160 50 250 22" stroke="#5E8C53" strokeWidth="3" fill="none" />
    {[[96, 88, 30], [158, 66, 17], [150, 118, 11], [54, 54, 9]].map(([x, y, r]) => <g key={x}><ellipse cx={x + r * 0.12} cy={y + r * 0.2} rx={r} ry={r * 0.92} fill="#2F5429" opacity=".45" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.92} fill={W} opacity=".28" /><path d={`M${x - r * 0.62} ${y - r * 0.1} a${r * 0.66} ${r * 0.6} 0 0 1 ${r * 0.6} ${-r * 0.5}`} stroke={W} strokeWidth={r * 0.16} strokeLinecap="round" fill="none" /></g>)}
  </>),
  'ps-gtq-frame': (id) => (<>
    <rect width="240" height="160" fill="#DDE7D2" />
    <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#B9834E" /><path d="M0 10 10 0M-3 3 3 -3M7 13 13 7" stroke="#9A6839" strokeWidth="2.5" /></pattern>
    <rect x="46" y="18" width="148" height="124" fill={`url(#${id})`} /><rect x="66" y="36" width="108" height="88" rx="16" fill={S} stroke={W} strokeWidth="5" /><path d="M70 118 100 80 122 102 142 84 170 118 Q168 122 160 122H80Q72 122 70 118Z" fill={G} /><circle cx="146" cy="60" r="9" fill={Y} />
  </>),
  'ai-first-house': () => (<>
    <rect width="240" height="160" fill="#DDEAF3" /><rect y="126" width="240" height="34" fill="#A8C98A" />
    <rect x="74" y="72" width="92" height="56" fill={W} stroke={K} strokeWidth="3" /><path d="M62 74 120 28 178 74Z" fill={C} stroke={K} strokeWidth="3" strokeLinejoin="round" /><rect x="112" y="94" width="20" height="34" fill={V} stroke={K} strokeWidth="3" /><rect x="84" y="86" width="18" height="18" fill={Y} stroke={K} strokeWidth="3" /><rect x="142" y="86" width="16" height="18" fill={Y} stroke={K} strokeWidth="3" /><circle cx="206" cy="34" r="13" fill={Y} />
  </>),
  'ai-heart-anchor': () => (<>
    <rect width="240" height="160" fill="#FBE3DD" /><path d={curveHeart} fill={C} stroke={K} strokeWidth="2.5" />
    <path d="M78 54 58 74M78 54 98 34M162 54 182 74M162 54 142 34" stroke="#2F6BD8" strokeWidth="1.6" />
    {[[78, 54], [162, 54], [120, 62], [120, 126]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill={W} stroke="#2F6BD8" strokeWidth="2" />)}
    {[[58, 74], [98, 34], [182, 74], [142, 34]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="#2F6BD8" />)}
  </>),
  'ai-taegeuk': () => (<>
    <rect width="240" height="160" fill="#F3F1EA" />
    <g transform="rotate(33.7 120 80)"><circle cx="120" cy="80" r="56" fill="#2B4C9B" /><path d="M64 80a56 56 0 0 1 112 0a28 28 0 0 0 -56 0a28 28 0 0 1 -56 0Z" fill="#D23B43" /></g>
    <circle cx="120" cy="80" r="66" fill="none" stroke={K} strokeOpacity=".25" strokeDasharray="4 5" />
  </>),
  'ai-pixel-art': () => (<>
    <rect width="240" height="160" fill="#E8E2F6" />
    <g transform="translate(40 40)">{pixels.flatMap((row, y) => [...row].map((c, x) => <rect key={`${x}-${y}`} x={x * 16} y={y * 16} width="16" height="16" fill={c === 'L' ? V : c === 'K' ? K : W} stroke="#CFC6E8" strokeWidth="1" />))}</g>
  </>),
  'ai-calligraphy-card': () => (<>
    <rect width="240" height="160" fill="#CFE0D3" /><rect x="40" y="26" width="160" height="108" rx="3" fill="#FFFDF6" transform="rotate(-3 120 80)" />
    <text x="104" y="80" textAnchor="middle" fontSize="33" fontWeight="500" fill={K} transform="rotate(-6 104 80) skewX(-8)" style={{ letterSpacing: '-2px' }}>고마워</text>
    <g transform="translate(166 100)"><circle r="9" fill={Y} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx="8" ry="11" cy="-15" fill={C} transform={`rotate(${a})`} />)}<circle r="8" fill={Y} /></g>
    <path d="M62 98c18-6 44-8 74-6" stroke={G} strokeWidth="4" strokeLinecap="round" fill="none" />
  </>),
  'ai-handdrawn': () => (<>
    <rect width="240" height="160" fill="#F7E8B8" />
    <path d="M42 36c22-5 48 3 76-2s58 4 80-1c4 26-3 50 1 90-26 5-54-3-78 1s-52-4-80 1c-4-26 4-52 1-89Z" fill="#FFFDF6" stroke={K} strokeWidth="4" strokeLinejoin="round" />
    <text x="120" y="92" textAnchor="middle" fontSize="36" fontWeight="800" fill={K} transform="rotate(-3 120 80)">쓱쓱</text>
    <path d="M80 108c8-5 12 5 20 0s12 5 20 0 12 5 20 0 12 5 20 0" stroke={C} strokeWidth="4" strokeLinecap="round" fill="none" />
  </>),
  'ai-calendar': () => (<>
    <rect width="240" height="160" fill="#DDEAF3" /><rect x="62" y="16" width="116" height="130" rx="4" fill={W} /><rect x="62" y="16" width="116" height="50" rx="4" fill={L} /><path d="M66 66 98 38 118 56 136 42 174 66Z" fill={G} />
    {Array.from({ length: 28 }, (_, i) => <rect key={i} x={72 + (i % 7) * 14.4} y={82 + Math.floor(i / 7) * 14} width="8" height="6" rx="1" fill={i % 7 === 0 ? C : K} opacity={i % 7 === 0 ? 1 : 0.72} />)}
    <path d="M100 10v14M140 10v14" stroke={K} strokeWidth="4" strokeLinecap="round" />
  </>),
  'ai-cg-grid': () => (<>
    <rect width="240" height="160" fill="#ECEDE6" /><rect x="76" y="14" width="88" height="132" fill={W} stroke={K} strokeWidth="2.5" />
    <path d="M98 14v132M120 14v132M142 14v132M76 47h88M76 80h88M76 113h88" stroke="#2F6BD8" strokeWidth="1" strokeDasharray="4 3" />
    <circle cx="120" cy="62" r="24" fill="none" stroke={C} strokeWidth="3" /><path d="M84 138 120 90 156 138Z" fill="none" stroke={V} strokeWidth="3" strokeLinejoin="round" />
  </>),
  'id-bookk-publish': () => (<>
    <rect width="240" height="160" fill="#E8E2F6" /><g transform="translate(72 22)"><path d="M14 6h84a4 4 0 0 1 4 4v104H18a10 10 0 0 1-10-10V12a6 6 0 0 1 6-6Z" fill={V} /><path d="M18 98h84v16H18a8 8 0 0 1 0-16Z" fill={W} stroke={K} strokeWidth="1.5" /><path d="M20 103h82M20 108h82" stroke={K} strokeOpacity=".3" /><rect x="28" y="28" width="54" height="8" rx="1" fill={W} /><rect x="28" y="42" width="34" height="5" rx="1" fill={L} /><circle cx="70" cy="72" r="13" fill={L} /></g>
  </>),
  'id-epub-export': () => (<>
    <rect width="240" height="160" fill="#CFE0D3" /><rect x="86" y="10" width="68" height="140" rx="10" fill={K} /><rect x="92" y="18" width="56" height="124" rx="4" fill="#FFFDF6" /><rect x="100" y="28" width="32" height="6" rx="1" fill={K} />
    {[42, 50, 58, 66, 98, 106, 114, 122].map((y, i) => <rect key={y} x="100" y={y} width={i % 4 === 3 ? 26 : 40} height="3" rx="1" fill={K} opacity=".45" />)}<rect x="100" y="76" width="40" height="16" rx="2" fill={C} />
    <text x="190" y="90" fontSize="24" fontWeight="800" fill={K}>가</text><text x="172" y="90" fontSize="14" fontWeight="800" fill={K}>가</text>
  </>),
  'pr-quote-shorts': () => (<>
    <rect width="240" height="160" fill="#2B2F38" /><rect x="84" y="12" width="72" height="104" rx="5" fill="#C9A98B" /><path d="M84 92 108 64 126 84 138 72 156 92V111a5 5 0 0 1-5 5H89a5 5 0 0 1-5-5Z" fill="#7A5C48" /><circle cx="134" cy="40" r="9" fill="#FCE9C5" /><rect x="94" y="92" width="52" height="6" rx="1" fill={W} /><rect x="102" y="102" width="36" height="6" rx="1" fill={L} />
    <rect x="30" y="126" width="58" height="9" rx="2" fill={V} /><rect x="92" y="126" width="70" height="9" rx="2" fill={V} /><rect x="166" y="126" width="44" height="9" rx="2" fill={V} /><rect x="30" y="139" width="180" height="9" rx="2" fill={G} /><path d="M112 122v30" stroke={L} strokeWidth="2.5" /><path d="M107 119h10l-5 6Z" fill={L} />
  </>),
  'ae-bouncing-ball': () => (<>
    <rect width="240" height="160" fill="#FBE3DD" /><path d="M0 134h240" stroke={K} strokeWidth="3" /><path d="M34 122 C44 30 82 30 92 122 C102 52 136 52 146 122 C154 76 184 76 192 122" fill="none" stroke={K} strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 6" />
    <circle cx="63" cy="54" r="13" fill={C} opacity=".35" /><ellipse cx="92" cy="123" rx="16" ry="10" fill={C} opacity=".55" /><g className="art-hop"><circle cx="119" cy="66" r="13" fill={C} /><path d="M112 60a7 7 0 0 1 6-4" stroke={W} strokeWidth="3" strokeLinecap="round" fill="none" /></g>
  </>),
  'ai-image-first': () => (<>
    <rect width="240" height="160" fill={W} /><rect width="120" height="160" fill="#ECEDE6" /><g transform="translate(60 84)"><path d="M0-20c-26-14-36 6-30 26s22 28 30 20c10 8 26-2 28-22S22-34 0-20Z" fill="none" stroke={K} strokeWidth="3" strokeDasharray="6 5" /><text y="12" textAnchor="middle" fontSize="28" fontWeight="800" fill={K}>?</text></g>
    <ellipse cx="184" cy="126" rx="34" ry="6" fill={K} opacity=".14" /><g transform="translate(180 88)"><path d="M0-22c-26-14-40 6-34 28s24 34 34 26c12 8 30-4 34-26S24-36 0-22Z" fill="#D9382F" /><path d="M0-20c0-12 4-18 10-22" stroke="#5A3A24" strokeWidth="4" strokeLinecap="round" fill="none" /><path d="M6-32c10-10 22-8 26-6-6 10-16 12-26 6Z" fill={G} /><path d="M-22-2c0-8 4-13 9-15" stroke={W} strokeWidth="4" strokeLinecap="round" opacity=".7" fill="none" /></g>
  </>),
  'ai-character-sheet': () => (<>
    <rect width="240" height="160" fill="#F7E8B8" />
    {[48, 120, 192].map((x, i) => <g key={x} transform={`translate(${x} 78)`}><path d="M-17-30-10-46-3-32M17-30 10-46 3-32" fill={G} stroke={K} strokeWidth="2.5" strokeLinejoin="round" /><ellipse cy="-14" rx="24" ry="22" fill={G} stroke={K} strokeWidth="2.5" /><rect x="-18" y="6" width="36" height="42" rx="14" fill={G} stroke={K} strokeWidth="2.5" /><rect x="-20" y="4" width="40" height="10" rx="5" fill={C} stroke={K} strokeWidth="2.5" />{i === 0 && <><circle cx="-8" cy="-16" r="3" fill={K} /><circle cx="8" cy="-16" r="3" fill={K} /><path d="M-5-5q5 5 10 0" stroke={K} strokeWidth="2.5" fill="none" strokeLinecap="round" /></>}{i === 1 && <><circle cx="13" cy="-16" r="3" fill={K} /><path d="M20-6h-8" stroke={K} strokeWidth="2.5" strokeLinecap="round" /></>}</g>)}
  </>),
  'ai-youtube-title': () => (<>
    <rect width="240" height="160" fill="#E7E9E0" /><rect x="34" y="18" width="116" height="66" rx="5" fill={K} /><path d="M84 38v26l22-13Z" fill={W} />
    <rect x="34" y="96" width="172" height="12" rx="2" fill={L} /><rect x="34" y="114" width="138" height="12" rx="2" fill={W} /><rect x="34" y="132" width="152" height="12" rx="2" fill={W} /><path d="m188 120 5 6 11-13" stroke="none" fill="none" /><path d="m190 102 4 4 8-9" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" /><rect x="164" y="18" width="42" height="28" rx="3" fill={C} /><rect x="164" y="52" width="42" height="28" rx="3" fill={S} />
  </>),
  'web-intro-site': () => (<>
    <rect width="240" height="160" fill="#DDEAF3" /><rect x="34" y="20" width="172" height="120" rx="7" fill={W} stroke={K} strokeWidth="2.5" /><path d="M34 40h172" stroke={K} strokeWidth="2.5" /><circle cx="45" cy="30" r="3" fill={C} /><circle cx="55" cy="30" r="3" fill={Y} /><circle cx="65" cy="30" r="3" fill={G} /><rect x="80" y="26" width="90" height="8" rx="4" fill="#ECEDE6" />
    <circle cx="66" cy="68" r="14" fill={V} /><rect x="90" y="58" width="80" height="8" rx="1" fill={K} /><rect x="90" y="72" width="56" height="5" rx="1" fill={K} opacity=".35" /><rect x="50" y="94" width="42" height="32" rx="3" fill={L} /><rect x="99" y="94" width="42" height="32" rx="3" fill={S} /><rect x="148" y="94" width="42" height="32" rx="3" fill={C} />
  </>),
  'design-contest': () => (<>
    <rect width="240" height="160" fill="#F6E9D8" /><rect x="26" y="28" width="70" height="94" rx="3" fill={W} /><path d="M61 54c-16 0-24 12-24 24 16 0 24-10 24-24Zm0 0c16 0 24 12 24 24-16 0-24-10-24-24Z" fill={G} /><rect x="44" y="92" width="34" height="6" rx="1" fill={K} />
    <path d="M116 60h50l-6 62h-38Z" fill={W} stroke={K} strokeWidth="2.5" strokeLinejoin="round" /><path d="M112 52h58v8h-58Z" fill={K} /><path d="M141 78c-9 0-13 7-13 13 9 0 13-6 13-13Zm0 0c9 0 13 7 13 13-9 0-13-6-13-13Z" fill={G} />
    <circle cx="202" cy="74" r="20" fill={Y} stroke={K} strokeWidth="2.5" /><text x="202" y="82" textAnchor="middle" fontSize="20" fontWeight="900" fill={K}>1</text><path d="M190 92l-6 28 18-9 18 9-6-28" fill={C} stroke={K} strokeWidth="2.5" strokeLinejoin="round" />
  </>),
};

export default function LessonArt({ id, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const draw = arts[id];
  if (!draw) return null;
  return <svg viewBox="0 0 240 160" className={`lesson-art ${className}`} aria-hidden="true" focusable="false">{draw(uid)}</svg>;
}
