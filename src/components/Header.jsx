import { Archive, ChevronDown, Heart, Mail, Menu, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { primaryNav, secondaryNav, videoNav } from '../data/siteConfig.js';

const GlobalSearch = lazy(() => import('./GlobalSearch.jsx'));

const navClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const videoActive = videoNav.some((item) => item.to === location.pathname);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="brand-link" aria-label="채수훈 클래스 툴킷 홈">
          <span className="brand-mark"><Archive className="h-5 w-5" /></span>
          <span className="min-w-0 leading-tight">
            <strong className="block truncate text-sm text-white sm:text-base">채수훈 클래스 툴킷</strong>
            <span className="hidden text-[11px] text-slate-400 sm:block">AI · Design · Video · Vibe Coding</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="주요 메뉴">
          {primaryNav.slice(1).map((item) => item.to === '/video' ? (
            <details key={item.to} className="nav-more relative">
              <summary className={`nav-link cursor-pointer list-none ${videoActive ? 'nav-link-active' : ''}`}>영상 제작 <ChevronDown className="h-4 w-4" /></summary>
              <div className="nav-menu">
                {videoNav.map((videoItem) => (
                  <NavLink key={videoItem.to} to={videoItem.to} className="nav-menu-link">{videoItem.label}</NavLink>
                ))}
              </div>
            </details>
          ) : <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}
          <details className="nav-more relative">
            <summary className="nav-link cursor-pointer list-none">더보기 <ChevronDown className="h-4 w-4" /></summary>
            <div className="nav-menu">
              {secondaryNav.slice(0, -1).map((item) => (
                <NavLink key={item.to} to={item.to} className="nav-menu-link">{item.label}</NavLink>
              ))}
              <NavLink to="/favorites" className="nav-menu-link"><Heart className="h-4 w-4" />내 학습함</NavLink>
            </div>
          </details>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-1">
          <Suspense fallback={<span className="icon-button" aria-hidden="true" />}>
            <GlobalSearch />
          </Suspense>
          <Link className="btn-primary hidden xl:inline-flex" to="/contact"><Mail className="h-4 w-4" /> 문의하기</Link>
          <button
            type="button"
            className="icon-button lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" className="mobile-menu lg:hidden" aria-label="모바일 메뉴">
          <div className="grid grid-cols-2 gap-1">
            {[...primaryNav.filter((item) => item.to !== '/video'), ...secondaryNav.slice(0, -1)].map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>
            ))}
            <NavLink to="/favorites" className={navClass}><Heart className="h-4 w-4" />내 학습함</NavLink>
          </div>
          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="px-3 text-xs font-bold text-cyan">영상 제작</p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {videoNav.map((item) => <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}
            </div>
          </div>
          <Link className="btn-primary mt-4 w-full" to="/contact"><Mail className="h-4 w-4" />채수훈에게 문의하기</Link>
        </nav>
      )}
    </header>
  );
}
