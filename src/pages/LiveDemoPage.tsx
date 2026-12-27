import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Pause,
  Play,
  Radio,
  Square,
  Vibrate,
  Volume2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { RotaryDial } from '../components/RotaryDial';
import {
  LANGUAGE_LABELS,
  SPOTS,
  findPreferredVoice,
  getLocalizedSpot,
  getSpeechLangCode,
  handleTagScan,
  triggerHapticFeedback,
} from '../lib/scanner';
import type { LanguageCode, ScanResult } from '../types';

interface LiveDemoPageProps {
  pendingScanTag?: string | null;
  onPendingScanConsumed?: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

type SpeechPlaybackState = 'idle' | 'playing' | 'paused' | 'unsupported';

export function LiveDemoPage({
  pendingScanTag = null,
  onPendingScanConsumed,
  isDark,
  onToggleTheme,
}: LiveDemoPageProps) {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [manualTagInput, setManualTagInput] = useState('');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [rippleCount, setRippleCount] = useState(0);
  const [hapticStatus, setHapticStatus] = useState<'none' | 'device' | 'visual'>('none');
  const [speechRate, setSpeechRate] = useState(0.95);
  const [speechVolume, setSpeechVolume] = useState(100);
  const [speechState, setSpeechState] = useState<SpeechPlaybackState>(() =>
    typeof window !== 'undefined' && 'speechSynthesis' in window ? 'idle' : 'unsupported',
  );
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const resultSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopNarration = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechState('unsupported');
      return;
    }
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setSpeechState('idle');
  }, []);

  const playNarration = useCallback(
    (text: string, targetLanguage: LanguageCode) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setSpeechState('unsupported');
        setVoiceNote('This browser does not support Web Speech narration.');
        return;
      }

      window.speechSynthesis.cancel();
      setVoiceNote(null);

      const targetLangCode = getSpeechLangCode(targetLanguage);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLangCode;
      utterance.rate = speechRate;
      utterance.volume = Math.max(0, Math.min(1, speechVolume / 100));

      const availableVoices = voices.length ? voices : window.speechSynthesis.getVoices();
      const { voice, exactMatch } = findPreferredVoice(availableVoices, targetLangCode);
      if (voice) {
        utterance.voice = voice;
      }
      if (!exactMatch && targetLanguage !== 'en') {
        setVoiceNote(
          `No ${LANGUAGE_LABELS[targetLanguage].label} voice is installed in this browser. Text is shown in ${LANGUAGE_LABELS[targetLanguage].label}; audio may use the default system voice.`,
        );
      }

      utterance.onstart = () => setSpeechState('playing');
      utterance.onpause = () => setSpeechState('paused');
      utterance.onresume = () => setSpeechState('playing');
      utterance.onend = () => {
        utteranceRef.current = null;
        setSpeechState('idle');
      };
      utterance.onerror = () => {
        utteranceRef.current = null;
        setSpeechState('idle');
      };

      utteranceRef.current = utterance;
      try {
        setSpeechState('playing');
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeechState('idle');
        setVoiceNote('Could not start speech playback in this browser.');
      }
    },
    [speechRate, speechVolume, voices],
  );

  const handlePauseNarration = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speechState === 'playing') {
      window.speechSynthesis.pause();
      setSpeechState('paused');
    } else if (speechState === 'paused') {
      window.speechSynthesis.resume();
      setSpeechState('playing');
    }
  };

  const executeScan = useCallback(
    (rawTagId: string, scrollOnMobile = true) => {
      const result = handleTagScan(rawTagId);
      setScanResult(result);
      setRippleCount((prev) => prev + 1);
      setVoiceNote(null);

      if (result.valid) {
        const vibrated = triggerHapticFeedback();
        setHapticStatus(vibrated ? 'device' : 'visual');
        const localized = getLocalizedSpot(result.spot, language);
        playNarration(localized.narrationText, language);
      } else {
        stopNarration();
        setHapticStatus('none');
      }

      if (scrollOnMobile && typeof window !== 'undefined' && window.innerWidth < 1024) {
        resultSectionRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    },
    [language, playNarration, stopNarration],
  );

  // Consume tag tapped from the Home hero round RFID tag
  useEffect(() => {
    if (pendingScanTag) {
      setManualTagInput(pendingScanTag);
      executeScan(pendingScanTag, false);
      onPendingScanConsumed?.();
    }
  }, [pendingScanTag, executeScan, onPendingScanConsumed]);

  const handleManualSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeScan(manualTagInput);
  };

  const handleLanguageChange = (nextLanguage: LanguageCode) => {
    setLanguage(nextLanguage);
    setVoiceNote(null);
    stopNarration();
  };

  const activeSpot = scanResult?.valid ? scanResult.spot : null;
  const activeLocalized = activeSpot ? getLocalizedSpot(activeSpot, language) : null;
  const nextSpotLocalized =
    scanResult?.valid && scanResult.nextSpot
      ? getLocalizedSpot(scanResult.nextSpot, language)
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <PageHeader
        sectionLabel="Interactive trail simulator"
        title="Live Demo"
        description="Tap any stop on the Pune walking trail or enter a tag ID to hear narration, feel a vibration alert, and read directions to the next stop."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      {/* Connected 5-spot trail: horizontal on desktop, vertical spine on mobile */}
      <section aria-label="Five-stop Pune walking trail" className="pb-10 rule-bottom">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <h2 className="font-display text-xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Walking trail (5 sample stops)
          </h2>
          <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">
            Select a stop to run{' '}
            <code className="font-semibold text-[#2b2f33] dark:text-[#e9e9e4]">
              handleTagScan(tagId)
            </code>
          </p>
        </div>

        {/* Desktop horizontal connected trail */}
        <ol className="hidden md:grid grid-cols-5 gap-4 relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[19px] left-[10%] right-[10%] h-[1px] bg-[#2b2f33]/35 dark:bg-[#e9e9e4]/35"
          />
          {SPOTS.map((spot) => {
            const localized = getLocalizedSpot(spot, language);
            const isCurrent = activeSpot?.tagId === spot.tagId;
            return (
              <li key={spot.tagId} className="relative flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => {
                    setManualTagInput(spot.tagId);
                    executeScan(spot.tagId);
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Simulate RFID Scan for ${localized.name} (${spot.tagId})`}
                  className="flex flex-col items-center gap-2.5 cursor-pointer group"
                >
                  <span
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold tabular-nums border ${
                      isCurrent
                        ? 'bg-[#0f5c5a] text-[#e9e9e4] border-[#0f5c5a] dark:bg-[#e9e9e4] dark:text-[#2b2f33] dark:border-[#e9e9e4]'
                        : 'bg-[#e9e9e4] text-[#2b2f33] border-[#2b2f33]/45 dark:bg-[#2b2f33] dark:text-[#e9e9e4] dark:border-[#e9e9e4]/45'
                    }`}
                  >
                    0{spot.order}
                  </span>
                  <span className="space-y-0.5 max-w-[165px]">
                    <span className="block text-sm font-semibold leading-snug text-[#2b2f33] dark:text-[#e9e9e4]">
                      {localized.name}
                    </span>
                    <span className="block text-xs tabular-nums text-[#4b5258] dark:text-[#c2c5bf]">
                      {spot.tagId}
                    </span>
                    {isCurrent && (
                      <span className="block text-xs font-medium text-[#0f5c5a] dark:text-[#e9e9e4] underline underline-offset-4">
                        Current stop
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Mobile vertical connected trail */}
        <ol className="md:hidden relative space-y-1 pl-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-5 left-[23px] w-[1px] bg-[#2b2f33]/35 dark:bg-[#e9e9e4]/35"
          />
          {SPOTS.map((spot) => {
            const localized = getLocalizedSpot(spot, language);
            const isCurrent = activeSpot?.tagId === spot.tagId;
            return (
              <li key={spot.tagId} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setManualTagInput(spot.tagId);
                    executeScan(spot.tagId);
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Simulate RFID Scan for ${localized.name} (${spot.tagId})`}
                  className="w-full flex items-center gap-4 py-2.5 text-left cursor-pointer min-h-[48px]"
                >
                  <span
                    className={`relative z-10 w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold tabular-nums border ${
                      isCurrent
                        ? 'bg-[#0f5c5a] text-[#e9e9e4] border-[#0f5c5a] dark:bg-[#e9e9e4] dark:text-[#2b2f33] dark:border-[#e9e9e4]'
                        : 'bg-[#e9e9e4] text-[#2b2f33] border-[#2b2f33]/45 dark:bg-[#2b2f33] dark:text-[#e9e9e4] dark:border-[#e9e9e4]/45'
                    }`}
                  >
                    0{spot.order}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#2b2f33] dark:text-[#e9e9e4] truncate">
                      {localized.name}
                    </span>
                    <span className="block text-xs tabular-nums text-[#4b5258] dark:text-[#c2c5bf]">
                      {spot.tagId} · {spot.area}
                    </span>
                  </span>
                  {isCurrent && (
                    <span className="text-xs font-semibold text-[#0f5c5a] dark:text-[#e9e9e4] shrink-0">
                      Current
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Manual tag input + language bar */}
      <section
        aria-label="Tag input and language controls"
        className="py-6 rule-bottom flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <form onSubmit={handleManualSubmit} className="space-y-2 flex-1 max-w-xl" noValidate>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor="manual-tag-id"
              className="text-sm font-semibold text-[#2b2f33] dark:text-[#e9e9e4]"
            >
              Type a tag ID
            </label>
            <button
              type="button"
              onClick={() => {
                setManualTagInput('UNKNOWN-999');
                executeScan('UNKNOWN-999');
              }}
              className="text-xs text-[#9e2a2b] dark:text-[#f28482] underline underline-offset-4 cursor-pointer min-h-[32px]"
            >
              Test unknown tag
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="manual-tag-id"
              type="text"
              value={manualTagInput}
              onChange={(event) => setManualTagInput(event.target.value)}
              placeholder="VG-PN-001 to VG-PN-005"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-h-[44px] px-3.5 bg-[#e9e9e4] dark:bg-[#2b2f33] rule-all text-sm tabular-nums text-[#2b2f33] dark:text-[#e9e9e4] placeholder:text-[#4b5258]/70 dark:placeholder:text-[#c2c5bf]/60"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[#e8a317] text-[#2b2f33] border border-[#2b2f33] dark:border-[#e9e9e4] text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
              Scan Tag ID
            </button>
          </div>
        </form>

        <div className="space-y-2">
          <span className="block text-sm font-semibold text-[#2b2f33] dark:text-[#e9e9e4]">
            Language
          </span>
          <div
            role="group"
            aria-label="Select guidance language"
            className="inline-flex items-center rule-all"
          >
            {(['en', 'hi', 'mr'] as LanguageCode[]).map((code, index) => {
              const isSelected = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLanguageChange(code)}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] px-4 text-sm font-medium whitespace-nowrap cursor-pointer ${
                    index > 0 ? 'border-l border-[#2b2f33]/22 dark:border-[#e9e9e4]/24' : ''
                  } ${
                    isSelected
                      ? 'bg-[#0f5c5a] text-[#e9e9e4] dark:bg-[#e9e9e4] dark:text-[#2b2f33]'
                      : 'text-[#2b2f33] dark:text-[#e9e9e4]'
                  }`}
                >
                  {LANGUAGE_LABELS[code].native}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected spot spread: large photo on one side, text and audio controls on the other */}
      <section
        ref={resultSectionRef}
        aria-label="Selected spot details"
        aria-live="polite"
        className="pt-10 scroll-mt-16"
      >
        {!scanResult && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-sm text-[#0f5c5a] dark:text-[#c2c5bf] font-medium">
                No stop scanned yet
              </p>
              <h2 className="font-display text-3xl text-[#2b2f33] dark:text-[#e9e9e4]">
                Tap a stop on the trail to begin.
              </h2>
              <p className="text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed max-w-md">
                Each scan shows the spot photo, sample text, directions to the next stop, narration playback controls, and a visual vibration ripple.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setManualTagInput(SPOTS[0].tagId);
                    executeScan(SPOTS[0].tagId);
                  }}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 bg-[#e8a317] text-[#2b2f33] border border-[#2b2f33] dark:border-[#e9e9e4] text-sm font-semibold cursor-pointer"
                >
                  <Radio className="w-4 h-4" aria-hidden="true" />
                  Scan Shaniwar Wada (VG-PN-001)
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-around py-6 rule-top lg:border-t-0 lg:border-l lg:border-[#2b2f33]/22 dark:lg:border-[#e9e9e4]/24 lg:pl-8">
              <RotaryDial
                label="Speech speed"
                value={speechRate}
                min={0.7}
                max={1.4}
                step={0.05}
                displayValue={`${speechRate.toFixed(2)}×`}
                sublabel="Rate"
                size={112}
                interactive
                onChange={setSpeechRate}
              />
              <RotaryDial
                label="Audio volume"
                value={speechVolume}
                min={0}
                max={100}
                step={5}
                displayValue={`${speechVolume}%`}
                sublabel="Output"
                size={112}
                interactive
                onChange={setSpeechVolume}
              />
            </div>
          </div>
        )}

        {scanResult && !scanResult.valid && (
          <div
            role="alert"
            className="py-8 px-6 rule-all border-[#9e2a2b] dark:border-[#f28482] space-y-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="w-6 h-6 text-[#9e2a2b] dark:text-[#f28482] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#9e2a2b] dark:text-[#f28482]">
                  {scanResult.reason === 'EMPTY_INPUT' ? 'Missing tag ID' : 'Unknown tag ID'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#2b2f33] dark:text-[#e9e9e4]">
                  {scanResult.reason === 'EMPTY_INPUT'
                    ? 'Enter a tag ID before scanning.'
                    : `Tag ${scanResult.normalizedTagId} was not found.`}
                </h2>
                <p className="text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed max-w-2xl">
                  {scanResult.message}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {SPOTS.slice(0, 2).map((spot) => (
                <button
                  key={spot.tagId}
                  type="button"
                  onClick={() => {
                    setManualTagInput(spot.tagId);
                    executeScan(spot.tagId);
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 bg-[#e8a317] text-[#2b2f33] border border-[#2b2f33] dark:border-[#e9e9e4] text-sm font-semibold cursor-pointer"
                >
                  Scan {spot.tagId}
                </button>
              ))}
            </div>
          </div>
        )}

        {scanResult && scanResult.valid && activeSpot && activeLocalized && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <figure className="lg:col-span-6 space-y-2.5">
              <div className="relative aspect-[4/3] bg-[#ddddd6] dark:bg-[#22262a] rule-all overflow-hidden">
                <ResilientImage
                  key={activeSpot.tagId}
                  src={activeSpot.image}
                  alt={activeSpot.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeLocalized.name}
                  fallbackSubtitle="Illustrative reference image"
                />
              </div>
              <figcaption className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">
                {activeSpot.sampleNotice} Illustrative reference photo.
              </figcaption>
            </figure>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 rule-bottom">
                <div className="space-y-1.5">
                  <p className="text-sm tabular-nums text-[#0f5c5a] dark:text-[#c2c5bf]">
                    Stop 0{activeSpot.order} of 0{SPOTS.length} · {activeSpot.tagId} · {activeSpot.area}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl leading-tight text-[#2b2f33] dark:text-[#e9e9e4]">
                    {activeLocalized.name}
                  </h2>
                </div>

                {/* Vibration alert with the sole scan ripple animation */}
                <div key={`ripple-${rippleCount}`} className="flex flex-col items-center shrink-0">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#e8a317] animate-scan-ripple"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#e8a317] animate-scan-ripple-delayed"
                    />
                    <span className="relative w-10 h-10 rounded-full bg-[#e8a317] text-[#2b2f33] border border-[#2b2f33] flex items-center justify-center">
                      <Vibrate className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="text-[11px] text-[#4b5258] dark:text-[#c2c5bf] mt-1 whitespace-nowrap">
                    {hapticStatus === 'device' ? 'Vibrated' : 'Ripple alert'}
                  </span>
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
                {activeLocalized.shortDescription}
              </p>

              {/* Audio narration controls + flat printed dials */}
              <div className="py-5 rule-top rule-bottom space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2b2f33] dark:text-[#e9e9e4]">
                    <Volume2 className="w-4 h-4 text-[#0f5c5a] dark:text-[#e9e9e4]" aria-hidden="true" />
                    <span>Audio narration ({LANGUAGE_LABELS[language].label})</span>
                  </div>
                  <span className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">
                    {speechState === 'playing'
                      ? 'Speaking'
                      : speechState === 'paused'
                        ? 'Paused'
                        : speechState === 'unsupported'
                          ? 'Unavailable in this browser'
                          : 'Ready'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => playNarration(activeLocalized.narrationText, language)}
                    disabled={speechState === 'unsupported'}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 bg-[#0f5c5a] text-[#e9e9e4] dark:bg-[#e9e9e4] dark:text-[#2b2f33] disabled:opacity-50 text-sm font-semibold cursor-pointer"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    Play
                  </button>

                  <button
                    type="button"
                    onClick={handlePauseNarration}
                    disabled={speechState === 'idle' || speechState === 'unsupported'}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rule-all text-[#2b2f33] dark:text-[#e9e9e4] disabled:opacity-45 text-sm font-medium cursor-pointer"
                  >
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    {speechState === 'paused' ? 'Resume' : 'Pause'}
                  </button>

                  <button
                    type="button"
                    onClick={stopNarration}
                    disabled={speechState === 'idle' || speechState === 'unsupported'}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rule-all text-[#2b2f33] dark:text-[#e9e9e4] disabled:opacity-45 text-sm font-medium cursor-pointer"
                  >
                    <Square className="w-4 h-4" aria-hidden="true" />
                    Stop
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-8 pt-1">
                  <RotaryDial
                    label="Speech speed"
                    value={speechRate}
                    min={0.7}
                    max={1.4}
                    step={0.05}
                    displayValue={`${speechRate.toFixed(2)}×`}
                    sublabel="Rate"
                    size={96}
                    interactive
                    onChange={setSpeechRate}
                  />
                  <RotaryDial
                    label="Audio volume"
                    value={speechVolume}
                    min={0}
                    max={100}
                    step={5}
                    displayValue={`${speechVolume}%`}
                    sublabel="Output"
                    size={96}
                    interactive
                    onChange={setSpeechVolume}
                  />
                </div>

                {voiceNote && (
                  <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
                    {voiceNote}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
                  To the next stop
                </p>
                <p className="text-base text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed">
                  {activeLocalized.directionsToNext}
                </p>
                {scanResult.nextSpot && nextSpotLocalized && (
                  <button
                    type="button"
                    onClick={() => {
                      setManualTagInput(scanResult.nextSpot!.tagId);
                      executeScan(scanResult.nextSpot!.tagId);
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0f5c5a] dark:text-[#e9e9e4] underline underline-offset-4 cursor-pointer"
                  >
                    Scan next: {nextSpotLocalized.name} ({scanResult.nextSpot.tagId})
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>
        )}
      </section>
    </div>
  );
}
