import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { FutureScopePage } from './pages/FutureScopePage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LiveDemoPage } from './pages/LiveDemoPage';
import { TeamPage } from './pages/TeamPage';
import type { PageId } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'how-it-works',
  'demo',
  'components',
  'future-scope',
  'team',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'demo';
  const pageParam = params.get('page') as PageId | null;
  if (pageParam && VALID_PAGES.includes(pageParam)) return pageParam;
  const hash = window.location.hash.replace('#', '') as PageId;
  if (VALID_PAGES.includes(hash)) return hash;
  return 'home';
}

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = window.localStorage.getItem('vibra-guide-theme');
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return false;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [pendingScanTag, setPendingScanTag] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('vibra-guide-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(next)) {
        setActivePage(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'home' ? '' : `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}${targetHash}`,
        );
      }
      window.scrollTo({ top: 0 });
    }
  };

  const handleStartDemoScan = (tagId: string) => {
    setPendingScanTag(tagId);
    handleNavigate('demo');
  };

  const clearPendingScanTag = () => {
    setPendingScanTag(null);
  };

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="min-h-screen flex flex-col bg-[#e9e9e4] text-[#2b2f33] dark:bg-[#2b2f33] dark:text-[#e9e9e4]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onStartDemoScan={handleStartDemoScan}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}
        {activePage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}
        {activePage === 'how-it-works' && (
          <HowItWorksPage
            onNavigate={handleNavigate}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}
        {activePage === 'demo' && (
          <LiveDemoPage
            pendingScanTag={pendingScanTag}
            onPendingScanConsumed={clearPendingScanTag}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}
        {activePage === 'components' && (
          <ComponentsPage isDark={isDark} onToggleTheme={toggleTheme} />
        )}
        {activePage === 'future-scope' && (
          <FutureScopePage isDark={isDark} onToggleTheme={toggleTheme} />
        )}
        {activePage === 'team' && (
          <TeamPage isDark={isDark} onToggleTheme={toggleTheme} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
