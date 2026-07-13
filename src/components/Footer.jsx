import { Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, primaryNav, secondaryNav } from '../data/siteConfig.js';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <p className="text-xl font-extrabold text-white">채수훈 클래스 툴킷</p>
          <p className="mt-2 text-sm font-semibold text-blue-300">AI · Design · Video · Vibe Coding</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">수업에서 배운 내용을 실제 작업으로 연결하고, 혼자 다시 만들 수 있도록 정리한 실전 교육 아카이브입니다.</p>
        </div>
        <div>
          <h2 className="footer-title">주요 메뉴</h2>
          <div className="mt-4 grid gap-2">
            {primaryNav.slice(0, 4).map((item) => <Link key={item.to} className="footer-link" to={item.to}>{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="footer-title">실전 자료</h2>
          <div className="mt-4 grid gap-2">
            {[primaryNav[4], primaryNav[5], secondaryNav[0], secondaryNav[1], secondaryNav[2]].map((item) => <Link key={item.to} className="footer-link" to={item.to}>{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="footer-title">교육 및 프로젝트 문의</h2>
          <a className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-300" href={`mailto:${CONTACT_EMAIL}`}>
            <Mail className="h-4 w-4" />{CONTACT_EMAIL}
          </a>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn-state" type="button" onClick={copyEmail}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? '복사됨' : '이메일 복사'}
            </button>
            <Link className="btn-state" to="/contact">문의 페이지</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs leading-6 text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Chae Soo Hoon Class Toolkit.</p>
          <p>표시된 제품명과 상표의 권리는 각 회사에 있습니다.</p>
        </div>
      </div>
    </footer>
  );
}
