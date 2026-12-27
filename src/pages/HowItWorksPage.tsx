import { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Radio,
  Vibrate,
  Volume2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  ABOUT_CONTENT,
  FLOW_STEPS,
  METHODOLOGY_STEPS,
  SOFTWARE_TOOLING,
} from '../data/project';
import type { PageId } from '../types';

interface HowItWorksPageProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HowItWorksPage({ onNavigate, isDark, onToggleTheme }: HowItWorksPageProps) {
  const [branchView, setBranchView] = useState<'valid' | 'invalid'>('valid');
  const [selectedStepId, setSelectedStepId] = useState<'tag' | 'reader' | 'esp32' | 'valid' | 'invalid'>('esp32');

  const activeStep = FLOW_STEPS.find((step) => step.id === selectedStepId) ?? FLOW_STEPS[2];

  const handleBranchSwitch = (branch: 'valid' | 'invalid') => {
    setBranchView(branch);
    setSelectedStepId(branch);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <PageHeader
        sectionLabel="Proposed system workflow & methodology"
        title="How it works"
        description="From a passive RFID tag mounted at a spot to audio narration, vibration alert, or a clear error message."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 rule-bottom">
        <div
          role="group"
          aria-label="Inspect scan outcome path"
          className="inline-flex items-center rule-all"
        >
          <button
            type="button"
            onClick={() => handleBranchSwitch('valid')}
            aria-pressed={branchView === 'valid'}
            className={`min-h-[44px] px-4 text-sm font-medium whitespace-nowrap cursor-pointer ${
              branchView === 'valid'
                ? 'bg-[#0f5c5a] text-[#e9e9e4] dark:bg-[#e9e9e4] dark:text-[#2b2f33]'
                : 'text-[#2b2f33] dark:text-[#e9e9e4]'
            }`}
          >
            Valid tag path
          </button>
          <button
            type="button"
            onClick={() => handleBranchSwitch('invalid')}
            aria-pressed={branchView === 'invalid'}
            className={`min-h-[44px] px-4 text-sm font-medium whitespace-nowrap border-l border-[#2b2f33]/22 dark:border-[#e9e9e4]/24 cursor-pointer ${
              branchView === 'invalid'
                ? 'bg-[#9e2a2b] text-[#e9e9e4] dark:bg-[#f28482] dark:text-[#2b2f33]'
                : 'text-[#2b2f33] dark:text-[#e9e9e4]'
            }`}
          >
            Invalid tag path
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('demo')}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#0f5c5a] text-[#e9e9e4] dark:bg-[#e9e9e4] dark:text-[#2b2f33] text-sm font-semibold whitespace-nowrap cursor-pointer"
        >
          Try in Live Demo
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Stepped horizontal diagram (vertical on mobile) */}
      <section aria-label="RFID scan flow diagram" className="py-10 rule-bottom space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3 md:gap-4">
          {[
            { id: 'tag' as const, icon: Radio, num: '01', title: 'Tag in range', sub: 'Passive RFID tag' },
            { id: 'reader' as const, icon: Radio, num: '02', title: 'Reader sends ID', sub: 'Compatible RFID module' },
            { id: 'esp32' as const, icon: Cpu, num: '03', title: 'ESP32 matches ID', sub: 'Local lookup' },
          ].map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedStepId === node.id;
            return (
              <div key={node.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedStepId(node.id)}
                  className={`text-left p-5 min-h-[104px] flex flex-col justify-between rule-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0f5c5a] text-[#e9e9e4] border-[#0f5c5a] dark:bg-[#e9e9e4] dark:text-[#2b2f33] dark:border-[#e9e9e4]'
                      : 'text-[#2b2f33] dark:text-[#e9e9e4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tabular-nums opacity-85">
                      {node.num}
                    </span>
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                  <div className="mt-4">
                    <p className="font-display text-xl">{node.title}</p>
                    <p className="text-xs opacity-80 mt-0.5">{node.sub}</p>
                  </div>
                </button>

                {index < 2 && (
                  <div
                    className="flex items-center justify-center text-[#2b2f33]/60 dark:text-[#e9e9e4]/60"
                    aria-hidden="true"
                  >
                    <ArrowRight className="hidden md:block w-5 h-5" />
                    <ArrowDown className="md:hidden w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-center text-[#2b2f33]/60 dark:text-[#e9e9e4]/60" aria-hidden="true">
          <ArrowDown className="w-5 h-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            type="button"
            onClick={() => handleBranchSwitch('valid')}
            className={`text-left p-6 rule-all cursor-pointer ${
              selectedStepId === 'valid' || branchView === 'valid'
                ? 'border-[#0f5c5a] dark:border-[#e9e9e4] bg-[#dfebe9] dark:bg-[#222c2c]'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            <div className="flex items-center gap-2 text-[#0f5c5a] dark:text-[#e9e9e4] mb-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold">Valid tag ID</span>
            </div>
            <p className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
              Audio, vibration, and info shown
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#4b5258] dark:text-[#c2c5bf]">
              <span className="inline-flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#0f5c5a] dark:text-[#e9e9e4]" aria-hidden="true" />
                Narration plays
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Vibrate className="w-4 h-4 text-[#0f5c5a] dark:text-[#e9e9e4]" aria-hidden="true" />
                Vibration alert
              </span>
              <span>Spot details and next-stop directions</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleBranchSwitch('invalid')}
            className={`text-left p-6 rule-all cursor-pointer ${
              selectedStepId === 'invalid' || branchView === 'invalid'
                ? 'border-[#9e2a2b] dark:border-[#f28482]'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            <div className="flex items-center gap-2 text-[#9e2a2b] dark:text-[#f28482] mb-2">
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold">Unknown or empty ID</span>
            </div>
            <p className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
              Clear error message shown
            </p>
            <p className="mt-4 text-sm text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
              Rejects missing or unregistered IDs instead of playing the wrong stop.
            </p>
          </button>
        </div>
      </section>

      {/* Open editorial detail band */}
      <section aria-live="polite" className="py-10 rule-bottom grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-1">
          <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
            Step {activeStep.stepNumber}
          </p>
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            {activeStep.title}
          </h2>
          <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">{activeStep.role}</p>
        </div>
        <div className="md:col-span-8 space-y-4">
          <p className="text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed max-w-2xl">
            {activeStep.detail}
          </p>
          <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed pt-4 rule-top max-w-2xl">
            Later, real microcontroller tag reads can be passed straight into{' '}
            <code className="font-semibold text-[#2b2f33] dark:text-[#e9e9e4]">
              handleTagScan(tagId)
            </code>{' '}
            without changing these screens.
          </p>
        </div>
      </section>

      {/* Exact 6-step engineering methodology from FF No. 180 */}
      <section className="py-12 rule-bottom space-y-8">
        <div className="space-y-1">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Proposed 6-step methodology
          </h2>
          <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf]">
            Implementation sequence from requirement analysis through prototype testing.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {METHODOLOGY_STEPS.map((step) => (
            <li key={step.number} className="pb-6 rule-bottom space-y-1.5">
              <p className="font-display text-xl tabular-nums text-[#0f5c5a] dark:text-[#c2c5bf]">
                {step.number}
              </p>
              <h3 className="font-display text-xl text-[#2b2f33] dark:text-[#e9e9e4]">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Planned software & testing tools */}
      <section className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-1">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Planned tools & testing
          </h2>
          <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">
            Not assembled or tested yet
          </p>
        </div>
        <div className="md:col-span-8 space-y-4">
          <ul className="divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/20">
            {SOFTWARE_TOOLING.map((item) => (
              <li
                key={item}
                className="py-3 first:pt-0 text-sm sm:text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="text-xs sm:text-sm text-[#4b5258] dark:text-[#c2c5bf] pt-2 leading-relaxed">
            {ABOUT_CONTENT.compatibilityNote}
          </p>
        </div>
      </section>
    </div>
  );
}
