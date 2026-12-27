import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  ABOUT_CONTENT,
  LITERATURE_SURVEY,
  PROJECT_META,
  SYNOPSIS_REFERENCES,
} from '../data/project';
import type { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function AboutPage({ onNavigate, isDark, onToggleTheme }: AboutPageProps) {
  const [litView, setLitView] = useState<'survey' | 'references'>('survey');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <PageHeader
        sectionLabel={`${PROJECT_META.department} · ${PROJECT_META.semester} · ${PROJECT_META.group} · ${PROJECT_META.formRef}`}
        title="About the project"
        description="Problem context, objectives, literature survey, and the research gap addressed by Vibra-Guide (Spot-Sense)."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      {/* Row 1: Problem statement and proposed approach */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 pb-12 rule-bottom">
        <div className="md:col-span-4">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Problem statement
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4">
          <p className="text-base sm:text-lg text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed max-w-2xl">
            {ABOUT_CONTENT.problemStatement}
          </p>
          <p className="text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed max-w-2xl">
            {ABOUT_CONTENT.solutionSummary}
          </p>
        </div>
      </section>

      {/* Row 2: 5 exact objectives from Review 1 */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-12 rule-bottom">
        <div className="md:col-span-4">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Objectives
          </h2>
          <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf] mt-1">
            Review 1 · {PROJECT_META.review1Date}
          </p>
        </div>
        <ol className="md:col-span-8 divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/20">
          {ABOUT_CONTENT.objectives.map((objective, idx) => (
            <li key={objective} className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-5">
              <span className="font-display text-xl tabular-nums text-[#0f5c5a] dark:text-[#c2c5bf] shrink-0">
                0{idx + 1}
              </span>
              <p className="text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed max-w-2xl">
                {objective}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Row 3: Two-column comparison + 3-point research gap */}
      <section className="py-12 rule-bottom space-y-8">
        <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
          Research gap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pb-8 rule-bottom">
          <div className="space-y-2 md:pr-8 md:border-r md:border-[#2b2f33]/20 dark:md:border-[#e9e9e4]/20">
            <h3 className="text-sm font-semibold text-[#4b5258] dark:text-[#c2c5bf]">
              Existing RFID tourist guides
            </h3>
            <p className="text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
              {ABOUT_CONTENT.researchGap.existing}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0f5c5a] dark:text-[#e9e9e4]">
              Proposed Vibra-Guide (Spot-Sense)
            </h3>
            <p className="text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
              {ABOUT_CONTENT.researchGap.proposed}
            </p>
          </div>
        </div>

        <ol className="divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/20">
          {ABOUT_CONTENT.researchGap.points.map((point, index) => (
            <li key={point} className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-5">
              <span className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf] shrink-0">
                ({String.fromCharCode(97 + index)})
              </span>
              <p className="text-sm sm:text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed max-w-3xl">
                {point}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Row 4: Literature survey & synopsis references */}
      <section className="py-12 rule-bottom space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
              Literature survey & references
            </h2>
            <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf] mt-1">
              Studies reviewed in {PROJECT_META.formRef} (Review 1 and Project Synopsis).
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose literature view"
            className="inline-flex items-center rule-all self-start"
          >
            <button
              type="button"
              onClick={() => setLitView('survey')}
              aria-pressed={litView === 'survey'}
              className={`min-h-[42px] px-4 text-sm font-medium whitespace-nowrap cursor-pointer ${
                litView === 'survey'
                  ? 'bg-[#0f5c5a] text-[#e9e9e4] dark:bg-[#e9e9e4] dark:text-[#2b2f33]'
                  : 'text-[#2b2f33] dark:text-[#e9e9e4]'
              }`}
            >
              Review 1 survey ({LITERATURE_SURVEY.length})
            </button>
            <button
              type="button"
              onClick={() => setLitView('references')}
              aria-pressed={litView === 'references'}
              className={`min-h-[42px] px-4 text-sm font-medium whitespace-nowrap border-l border-[#2b2f33]/22 dark:border-[#e9e9e4]/24 cursor-pointer ${
                litView === 'references'
                  ? 'bg-[#0f5c5a] text-[#e9e9e4] dark:bg-[#e9e9e4] dark:text-[#2b2f33]'
                  : 'text-[#2b2f33] dark:text-[#e9e9e4]'
              }`}
            >
              Synopsis citations ({SYNOPSIS_REFERENCES.length})
            </button>
          </div>
        </div>

        {litView === 'survey' ? (
          <ol className="divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/20">
            {LITERATURE_SURVEY.map((entry) => (
              <li
                key={`${entry.number}-${entry.authorsAndYear}`}
                className="py-5 first:pt-2 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4 space-y-0.5">
                  <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
                    ({entry.number}) {entry.authorsAndYear}
                  </p>
                </div>
                <div className="md:col-span-8 space-y-1">
                  <h3 className="font-display text-lg text-[#2b2f33] dark:text-[#e9e9e4]">
                    {entry.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
                    {entry.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/20">
            {SYNOPSIS_REFERENCES.map((ref) => (
              <li
                key={ref.number}
                className="py-4 first:pt-2 last:pb-0 flex items-baseline gap-5"
              >
                <span className="font-display text-lg tabular-nums text-[#0f5c5a] dark:text-[#c2c5bf] shrink-0">
                  {ref.number}
                </span>
                <div className="space-y-1 max-w-3xl">
                  <p className="text-sm sm:text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
                    {ref.citation}
                  </p>
                  {ref.doi && (
                    <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf] tabular-nums">
                      doi: {ref.doi}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Row 5: Keywords + Hardware compatibility note */}
      <section className="py-10 rule-bottom grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-6 space-y-2">
          <h2 className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
            Keywords
          </h2>
          <p className="text-sm sm:text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
            {ABOUT_CONTENT.keywords.join(' · ')}
          </p>
        </div>
        <div className="md:col-span-6 space-y-2 md:pl-8 md:border-l md:border-[#2b2f33]/18 dark:md:border-[#e9e9e4]/18">
          <h2 className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
            Reader compatibility note
          </h2>
          <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
            {ABOUT_CONTENT.compatibilityNote}
          </p>
        </div>
      </section>

      {/* Quiet status note */}
      <section className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf] max-w-2xl leading-relaxed">
          Status: research, workflow design, and component budgeting are complete. Hardware is not built or tested yet, so no hardware results or testimonials are listed here.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('demo')}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0f5c5a] dark:text-[#e9e9e4] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Open Live Demo
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
