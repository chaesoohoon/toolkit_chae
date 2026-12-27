import { ChevronRight, CornerDownRight, Eye, EyeOff, Lock } from 'lucide-react';

// 실제 패널의 작은 그림과 비슷하게, 이름을 보고 사진, 도형, 빈 레이어를 가른다.
function thumbKind(layer) {
  if (layer.kind) return `is-${layer.kind}`;
  if (layer.dark) return 'is-dark';
  if (/그림자/.test(layer.n)) return 'is-shadow';
  if (/물방울/.test(layer.n)) return 'is-drop';
  if (/사각형|테두리|액자/.test(layer.n)) return 'is-shape';
  if (/인물|물건/.test(layer.n)) return 'is-person';
  if (/비친 글자/.test(layer.n)) return 'is-text';
  if (/그리기/.test(layer.n)) return 'is-empty';
  return layer.n === '배경' ? 'is-blank' : 'is-photo';
}

export function LayerPanel({ layers, title = '레이어 패널이 이렇게 보이면 맞아요' }) {
  return (
    <figure className="layer-figure">
      <figcaption>{title}</figcaption>
      <ol className="layer-panel">
        {layers.map((layer, index) => (
          <li key={`${layer.n}-${index}`} className={layer.on ? 'is-on' : ''}>
            {layer.off ? <EyeOff className="h-4 w-4" aria-label="눈 꺼짐" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            {layer.clip && <CornerDownRight className="h-4 w-4" aria-label="아래 레이어에 클리핑됨" />}
            <span className={`layer-thumb ${thumbKind(layer)}`} aria-hidden="true">{thumbKind(layer) === 'is-text' ? 'T' : ''}</span>
            {layer.mask && <span className="layer-thumb is-mask" aria-label="레이어 마스크" />}
            <span className="min-w-0 flex-1">{layer.n}</span>
            {layer.lock && <Lock className="h-3.5 w-3.5" aria-label="잠김" />}
            {layer.on && <span className="layer-now">지금 선택</span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function MenuPath({ path }) {
  return (
    <p className="menu-path"><span className="sr-only">메뉴 순서: </span>
      {path.map((item, index) => (
        <span key={`${item}-${index}`}>{index > 0 && <ChevronRight className="h-4 w-4" aria-hidden="true" />}<b>{item}</b></span>
      ))}
    </p>
  );
}

export function KeyframeStrip({ points }) {
  const last = points.length - 1;
  return (
    <figure className="keyframes">
      <figcaption>타임라인에 이렇게 찍혀요</figcaption>
      <ol style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}>
        {points.map((point, index) => (
          <li key={point.f} className={index === last && last > 0 ? 'is-last' : ''}>
            <span className={point.ease ? 'key-ease' : 'key-plain'} aria-hidden="true" />
            <b>{/^\d+$/.test(point.f) ? `${point.f}프레임` : point.f}</b>
            <span>{point.v}{point.ease ? ', F9' : ''}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function SpeedCurve() {
  return (
    <figure className="keyframes">
      <figcaption>속도 그래프가 뾰족한 산 모양이면 맞아요</figcaption>
      <svg viewBox="0 0 320 130" role="img" aria-label="위에서 속도 0으로 시작해 바닥에서 가장 빨라지고 다시 0으로 돌아오는 속도 그래프">
        <path d="M20 20H300M20 65H300M20 110H300" stroke="#DCDED4" />
        <path d="M24 110C100 110 146 92 160 22C174 92 220 110 296 110" fill="none" stroke="#5F48A0" strokeWidth="3" />
        {[[24, 110], [160, 22], [296, 110]].map(([x, y]) => <rect key={x} x={x - 5} y={y - 5} width="10" height="10" fill="#C9F451" stroke="#222620" strokeWidth="2" transform={`rotate(45 ${x} ${y})`} />)}
      </svg>
      <ol style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}><li><b>위</b><span>잠깐 멈춤</span></li><li><b>바닥</b><span>가장 빠름</span></li><li><b>위</b><span>잠깐 멈춤</span></li></ol>
    </figure>
  );
}
