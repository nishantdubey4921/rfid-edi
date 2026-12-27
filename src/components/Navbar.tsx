import { useState } from 'react';
import {
  Compass,
  Cpu,
  Home,
  Info,
  Menu,
  Moon,
  Radio,
  Sun,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import type { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const DESKTOP_NAV_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'components', label: 'Components' },
  { id: 'future-scope', label: 'Future Scope' },
  { id: 'team', label: 'Team' },
];

const ALL_PAGES: Array<{ id: PageId; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'demo', label: 'Live Demo', icon: Radio },
  { id: 'about', label: 'About', icon: Info },
  { id: 'how-it-works', label: 'How It Works', icon: Workflow },
  { id: 'components', label: 'Components', icon: Cpu },
  { id: 'future-scope', label: 'Future Scope', icon: Compass },
  { id: 'team', label: 'Team', icon: Users },
];

export function Navbar({ activePage, onNavigate, isDark, onToggleTheme }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#e9e9e4] dark:bg-[#2b2f33] rule-bottom">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="font-display text-xl tracking-tight text-[#2b2f33] dark:text-[#e9e9e4] whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer"
          >
            Vibra-Guide
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {DESKTOP_NAV_LINKS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 min-h-[44px] text-[15px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#0f5c5a] dark:text-[#e9e9e4]'
                      : 'text-[#4b5258] dark:text-[#c2c5bf] hover:text-[#2b2f33] dark:hover:text-[#e9e9e4]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-1.5 h-[2px] bg-[#0f5c5a] dark:bg-[#e9e9e4]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleSelect('demo')}
              aria-current={activePage === 'demo' ? 'page' : undefined}
              className={`min-h-[40px] px-5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${
                activePage === 'demo'
                  ? 'bg-[#2b2f33] text-[#e9e9e4] border-[#2b2f33] dark:bg-[#e9e9e4] dark:text-[#2b2f33] dark:border-[#e9e9e4]'
                  : 'bg-[#0f5c5a] text-[#e9e9e4] border-[#0f5c5a] hover:bg-[#2b2f33] hover:border-[#2b2f33] dark:bg-[#e9e9e4] dark:text-[#2b2f33] dark:border-[#e9e9e4] dark:hover:bg-[#0f5c5a] dark:hover:text-[#e9e9e4] dark:hover:border-[#0f5c5a]'
              }`}
            >
              Live Demo
            </button>
          </div>

          <div className="flex md:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#2b2f33] dark:text-[#e9e9e4] cursor-pointer"
            >
              {isDark ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#2b2f33] dark:text-[#e9e9e4] cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#2b2f33]/60 cursor-pointer"
          />
          <div className="relative z-10 bg-[#e9e9e4] dark:bg-[#2b2f33] rule-top px-5 pt-4 pb-8">
            <div className="flex items-center justify-between pb-3 rule-bottom">
              <span className="font-display text-lg text-[#2b2f33] dark:text-[#e9e9e4]">
                Pages
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu sheet"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#2b2f33] dark:text-[#e9e9e4] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="divide-y divide-[#2b2f33]/15 dark:divide-[#e9e9e4]/15">
              {ALL_PAGES.map(({ id, label, icon: Icon }) => {
                const isActive = activePage === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelect(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center gap-3 min-h-[48px] px-1 text-left text-base cursor-pointer ${
                      isActive
                        ? 'text-[#0f5c5a] dark:text-[#e9e9e4] font-semibold'
                        : 'text-[#2b2f33] dark:text-[#c2c5bf]'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[58px] pb-safe bg-[#e9e9e4] dark:bg-[#2b2f33] rule-top"
      >
        <div className="grid grid-cols-5 h-full">
          {[
            { id: 'home' as PageId, label: 'Home', icon: Home },
            { id: 'demo' as PageId, label: 'Demo', icon: Radio },
            { id: 'how-it-works' as PageId, label: 'Flow', icon: Workflow },
            { id: 'components' as PageId, label: 'Budget', icon: Cpu },
            { id: 'team' as PageId, label: 'Team', icon: Users },
          ].map(({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer ${
                  isActive
                    ? 'text-[#0f5c5a] dark:text-[#e9e9e4] font-semibold'
                    : 'text-[#4b5258] dark:text-[#c2c5bf]'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
