import { Archive, Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'AI', to: '/ai' },
  { label: 'Tools', to: '/tools' },
  { label: 'Sites', to: '/sites' },
  { label: 'Sources', to: '/sources' },
  { label: 'Graphic', to: '/graphic' },
  { label: 'Video', to: '/video' },
  { label: 'Prompts', to: '/prompts' },
  { label: 'Recipes', to: '/recipes' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Resources', to: '/resources' },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-base/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan shadow-glow">
            <Archive className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-black text-slate-50 sm:text-base">채수훈 클래스 툴킷</span>
            <span className="hidden text-xs text-muted sm:block">Class Archive</span>
          </span>
        </NavLink>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-semibold transition ${
                  isActive ? 'bg-white/10 text-cyan' : 'text-muted hover:bg-white/5 hover:text-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex min-w-0 flex-1 items-center gap-2 lg:hidden">
          <Menu className="h-5 w-5 shrink-0 text-muted" />
          <nav className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `shrink-0 rounded-full border px-3 py-2 text-xs font-bold transition ${
                    isActive
                      ? 'border-cyan/50 bg-cyan/15 text-cyan'
                      : 'border-white/10 bg-white/[0.03] text-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
