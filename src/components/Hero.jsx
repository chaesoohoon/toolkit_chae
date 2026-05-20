import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';

const heroBadges = ['AI Tools', 'Graphic Design', 'Video Design', 'Prompt Library', 'Portfolio Kit', 'Class Archive'];
const cheatKeys = [
  'ChatGPT로 카드뉴스 원고 만들기',
  'Flow로 캐릭터 이미지 만들기',
  '포토샵 그림자 자연스럽게 만들기',
  '프리미어 숏폼 1080×1920 세팅',
  '포트폴리오 설명글 자동 생성',
];

export default function Hero() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="hero-atmosphere" />
      <div className="relative grid gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {heroBadges.map((badge) => (
              <Badge key={badge} variant={badge === 'Class Archive' ? 'lime' : 'cyan'}>
                {badge}
              </Badge>
            ))}
          </div>
          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-normal text-slate-50 sm:text-5xl lg:text-6xl">
            수업 끝나고 막힐 때
            <br />
            <span className="text-gradient">여기서 다시 보면 됩니다.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            AI · 그래픽 · 영상 · 디자인 소스 · 프롬프트 · 포트폴리오까지
            <br className="hidden sm:block" />
            채수훈 수업생을 위한 실전 치트키 아카이브
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
            <Link className="btn-primary" to="/tools">
              AI 도구 모음 보기 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link className="btn-outline" to="/sites">
              유용한 사이트 보기 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link className="btn-outline" to="/sources">
              디자인 소스 다운받기 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link className="btn-outline" to="/prompts">
              프롬프트 복사하기 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="card p-5 shadow-violet">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <Badge variant="lime">Today</Badge>
              <h2 className="mt-3 text-2xl font-black text-slate-50">오늘의 추천 치트키</h2>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-lg border border-violet/30 bg-violet/10 text-violet">
              <Sparkles className="h-5 w-5" />
            </span>
          </div>
          <div className="space-y-3">
            {cheatKeys.map((item, index) => (
              <div
                key={item}
                className="flex gap-4 rounded-lg border border-white/10 bg-base/55 p-4 transition hover:border-cyan/30 hover:bg-white/[0.06]"
              >
                <span className="font-mono text-sm font-bold text-cyan">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-sm font-semibold text-slate-100">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
