import { PageHeader } from '../components/PageHeader';
import { FUTURE_SCOPE_ITEMS } from '../data/project';

interface FutureScopePageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function FutureScopePage({ isDark, onToggleTheme }: FutureScopePageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <PageHeader
        sectionLabel="Planned roadmap"
        title="Future scope"
        description="Features planned after the first ESP32 prototype is built and checked. Every item below is planned; none are built yet."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
        {FUTURE_SCOPE_ITEMS.map((item, idx) => (
          <article
            key={item.id}
            className="py-7 rule-bottom space-y-3"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-2xl tabular-nums text-[#0f5c5a] dark:text-[#c2c5bf]">
                0{idx + 1}
              </span>
              <span className="text-xs font-semibold text-[#4b5258] dark:text-[#c2c5bf]">
                {item.status}
              </span>
            </div>
            <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
              {item.title}
            </h2>
            <p className="text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
              {item.summary}
            </p>
            <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
              Intended benefit: {item.benefit}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
