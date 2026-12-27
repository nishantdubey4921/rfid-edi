import { Moon, Sun } from 'lucide-react';
import { PROJECT_META } from '../data/project';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ onNavigate, isDark, onToggleTheme }: FooterProps) {
  return (
    <footer className="rule-top bg-[#e9e9e4] dark:bg-[#2b2f33] mt-16 pb-20 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-lg text-[#2b2f33] dark:text-[#e9e9e4]">
              Vibra-Guide (Spot-Sense)
            </p>
            <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf]">
              {PROJECT_META.group} · {PROJECT_META.institution} · {PROJECT_META.academicYear}
            </p>
            <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">
              Research and design complete. Hardware is not built yet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {(
              [
                ['about', 'About'],
                ['how-it-works', 'How It Works'],
                ['demo', 'Live Demo'],
                ['components', 'Components'],
                ['future-scope', 'Future Scope'],
                ['team', 'Team'],
              ] as Array<[PageId, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="text-[#4b5258] dark:text-[#c2c5bf] hover:text-[#0f5c5a] dark:hover:text-[#e9e9e4] min-h-[44px] md:min-h-[36px] whitespace-nowrap cursor-pointer"
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 rule-all text-[#2b2f33] dark:text-[#e9e9e4] text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  Stone paper
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#0f5c5a]" aria-hidden="true" />
                  Basalt dark
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
