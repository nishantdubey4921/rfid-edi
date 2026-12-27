import { useState } from 'react';
import { ArrowRight, Moon, Radio, Sun } from 'lucide-react';
import { PROJECT_META } from '../data/project';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onStartDemoScan: (tagId: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HomePage({
  onNavigate,
  onStartDemoScan,
  isDark,
  onToggleTheme,
}: HomePageProps) {
  const [rippleTick, setRippleTick] = useState(0);

  const handleTagTap = () => {
    setRippleTick((prev) => prev + 1);
    onStartDemoScan('VG-PN-001');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 rule-bottom">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-sm font-medium text-[#0f5c5a] dark:text-[#c2c5bf]">
            {PROJECT_META.institution} · {PROJECT_META.department}, {PROJECT_META.semester} · {PROJECT_META.academicYear}
          </p>

          <h1 className="font-display text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.08] tracking-tight text-[#2b2f33] dark:text-[#e9e9e4] max-w-2xl">
            Walk up to a monument. It starts telling its story.
          </h1>

          <p className="text-base sm:text-lg text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed max-w-xl">
            Vibra-Guide (Spot-Sense) pairs low-cost passive RFID tags with an ESP32 handheld or wristband reader. When a visitor moves near a tag, it plays narration in their language, pulses with a vibration alert, and points to the next stop.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('demo')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#0f5c5a] text-[#e9e9e4] text-sm font-semibold hover:bg-[#2b2f33] dark:bg-[#e9e9e4] dark:text-[#2b2f33] dark:hover:bg-[#0f5c5a] dark:hover:text-[#e9e9e4] cursor-pointer"
            >
              Try the Demo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#2b2f33] dark:text-[#e9e9e4] underline underline-offset-4 decoration-[#2b2f33]/35 dark:decoration-[#e9e9e4]/35 hover:decoration-[#0f5c5a] cursor-pointer"
            >
              How it works
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="hidden md:inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#4b5258] dark:text-[#c2c5bf] hover:text-[#2b2f33] dark:hover:text-[#e9e9e4] cursor-pointer"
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

        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="relative flex flex-col items-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              {/* Static outer printed hairline rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-[#2b2f33]/25 dark:border-[#e9e9e4]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-full border border-dashed border-[#2b2f33]/30 dark:border-[#e9e9e4]/30"
              />

              {/* Scan ripple animation (the only permitted animation) */}
              <span
                key={`r1-${rippleTick}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-7 rounded-full border-2 border-[#e8a317] animate-scan-ripple"
              />
              <span
                key={`r2-${rippleTick}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-7 rounded-full border border-[#e8a317] animate-scan-ripple-delayed"
              />

              <button
                type="button"
                onClick={handleTagTap}
                aria-label="Tap RFID tag VG-PN-001 to open Live Demo and scan Shaniwar Wada"
                className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full bg-[#e8a317] text-[#2b2f33] border-2 border-[#2b2f33] dark:border-[#e9e9e4] flex flex-col items-center justify-center text-center px-5 cursor-pointer"
              >
                <Radio className="w-8 h-8 mb-2" aria-hidden="true" />
                <span className="font-display text-2xl leading-tight">Tap to scan</span>
                <span className="text-xs font-medium mt-1.5 tabular-nums">
                  Tag VG-PN-001
                </span>
                <span className="text-xs mt-0.5 leading-tight">
                  Shaniwar Wada
                </span>
              </button>
            </div>
            <p className="mt-4 text-xs text-[#4b5258] dark:text-[#c2c5bf] text-center max-w-[260px]">
              Sample passive RFID tag. Tap to open the Live Demo and scan Stop 1.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Trail notes"
        className="py-12 rule-bottom grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
      >
        <div className="space-y-2 md:pr-6 md:border-r md:border-[#2b2f33]/18 dark:md:border-[#e9e9e4]/18">
          <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">01. Project stage</p>
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Research and design complete
          </h2>
          <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
            The hardware is not built or tested yet. This site simulates the planned scan flow using sample Pune spots.
          </p>
        </div>

        <div className="space-y-2 md:pr-6 md:border-r md:border-[#2b2f33]/18 dark:md:border-[#e9e9e4]/18">
          <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">02. Feedback method</p>
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Audio plus vibration alert
          </h2>
          <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
            A tactile pulse confirms the tag read alongside spoken guidance so visitors do not need to watch a screen.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">03. Sample trail</p>
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            5 Pune stops in 3 languages
          </h2>
          <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
            Try English, Hindi, or Marathi text and browser speech playback across five linked sample stops.
          </p>
        </div>
      </section>

      <section className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
        <div className="md:col-span-4">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Ready for hardware later
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4">
          <p className="text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed max-w-2xl">
            Every spot sits in one editable JSON file, and every scan button runs through a single{' '}
            <code className="font-semibold text-[#2b2f33] dark:text-[#e9e9e4] tabular-nums">
              handleTagScan(tagId)
            </code>{' '}
            function. When the ESP32 reader is built, its tag IDs can plug straight into this function.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0f5c5a] dark:text-[#e9e9e4] underline underline-offset-4 cursor-pointer"
          >
            Read the problem statement and research gap
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
