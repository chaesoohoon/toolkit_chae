import { ChevronDown, Layers, Menu, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { libraryNav, primaryNav } from '../data/siteConfig.js';

const GlobalSearch = lazy(() => import('./GlobalSearch.jsx'));
const navClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const moreRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    if (moreRef.current) moreRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const close = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      if (event.type === 'keydown') setMobileOpen(false);
      if (moreRef.current && !(event.type === 'pointerdown' && moreRef.current.contains(event.target))) moreRef.current.open = false;
    };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', close);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('pointerdown', close);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-link" aria-label="채수훈 클래스 툴킷 홈">
          <span className="brand-mark"><Layers className="h-5 w-5" /></span>
          <strong>채수훈 <span>클래스 툴킷</span></strong>
        </Link>
        <nav className="main-nav" aria-label="주요 메뉴">
          {primaryNav.slice(1).map((item) => <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}
          <details className="nav-more" ref={moreRef}>
            <summary className="nav-link">전체 자료 <ChevronDown className="h-4 w-4" aria-hidden="true" /></summary>
            <div className="nav-menu">
              {libraryNav.map((group) => <div key={group.title}><p>{group.title}</p>{group.items.map((item) => <NavLink key={item.to} to={item.to} className="nav-menu-link">{item.label}</NavLink>)}</div>)}
            </div>
          </details>
        </nav>
        <div className="site-header-tools">
          <Suspense fallback={<span className="search-trigger" aria-hidden="true" />}><GlobalSearch /></Suspense>
          <button type="button" className="icon-button menu-button" onClick={() => setMobileOpen((value) => !value)} aria-expanded={mobileOpen} aria-controls="mobile-menu" aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="모바일 메뉴">
          <div className="mobile-main">{primaryNav.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navClass}>{item.label}</NavLink>)}</div>
          {libraryNav.map((group) => <div key={group.title} className="mobile-group"><p>{group.title}</p><div>{group.items.map((item) => <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}</div></div>)}
        </nav>
      )}
    </header>
  );
}
