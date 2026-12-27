import { Moon, Sun } from 'lucide-react';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  description: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function PageHeader({
  sectionLabel,
  title,
  description,
  isDark,
  onToggleTheme,
}: PageHeaderProps) {
  return (
    <div className="rule-bottom pb-7 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-2xl space-y-2">
        <p className="text-sm text-[#0f5c5a] dark:text-[#c2c5bf] font-medium">
          {sectionLabel}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl leading-[1.12] text-[#2b2f33] dark:text-[#e9e9e4]">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="hidden md:inline-flex items-center gap-2 min-h-[40px] px-4 rule-all text-xs font-medium text-[#2b2f33] dark:text-[#e9e9e4] whitespace-nowrap shrink-0 cursor-pointer"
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
  );
}
