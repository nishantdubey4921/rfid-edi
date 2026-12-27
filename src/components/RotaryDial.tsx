import { useRef, type KeyboardEvent, type PointerEvent } from 'react';

interface RotaryDialProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  displayValue: string;
  sublabel?: string;
  size?: number;
  onChange?: (nextValue: number) => void;
  interactive?: boolean;
}

function clamp(num: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, num));
}

function roundToStep(value: number, step: number, min: number): number {
  const steps = Math.round((value - min) / step);
  return Number((min + steps * step).toFixed(4));
}

const START_ANGLE = -225;
const SWEEP_ANGLE = 270;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function RotaryDial({
  label,
  value,
  min,
  max,
  step = 1,
  displayValue,
  sublabel,
  size = 104,
  onChange,
  interactive = false,
}: RotaryDialProps) {
  const dialRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const ratio = max > min ? clamp((value - min) / (max - min), 0, 1) : 0;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.39;
  const strokeWidth = 3;
  const currentAngle = START_ANGLE + SWEEP_ANGLE * ratio;

  const trackPath = describeArc(cx, cy, radius, START_ANGLE, START_ANGLE + SWEEP_ANGLE);
  const valuePath =
    ratio > 0.005 ? describeArc(cx, cy, radius, START_ANGLE, currentAngle) : null;
  const knobPos = polarToCartesian(cx, cy, radius, currentAngle);

  const updateFromPointer = (clientX: number, clientY: number, isInitialDown = false) => {
    if (!dialRef.current || !onChange) return;
    const rect = dialRef.current.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    if (isInitialDown && Math.hypot(dx, dy) < radius * 0.5) {
      return;
    }
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    let relative = deg - START_ANGLE;
    while (relative < 0) relative += 360;
    if (relative > SWEEP_ANGLE) {
      const distToEnd = relative - SWEEP_ANGLE;
      const distToStart = 360 - relative;
      relative = distToEnd < distToStart ? SWEEP_ANGLE : 0;
    }
    const nextRatio = clamp(relative / SWEEP_ANGLE, 0, 1);
    const nextValue = clamp(roundToStep(min + nextRatio * (max - min), step, min), min, max);
    onChange(nextValue);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !onChange) return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event.clientX, event.clientY, true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !interactive) return;
    updateFromPointer(event.clientX, event.clientY);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore release errors
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || !onChange) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      onChange(clamp(roundToStep(value + step, step, min), min, max));
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      onChange(clamp(roundToStep(value - step, step, min), min, max));
    } else if (event.key === 'Home') {
      event.preventDefault();
      onChange(min);
    } else if (event.key === 'End') {
      event.preventDefault();
      onChange(max);
    }
  };

  const tickIndices = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="flex flex-col items-center gap-1 select-none">
      <div
        ref={dialRef}
        role={interactive ? 'slider' : 'img'}
        tabIndex={interactive ? 0 : undefined}
        aria-label={label}
        aria-valuemin={interactive ? min : undefined}
        aria-valuemax={interactive ? max : undefined}
        aria-valuenow={interactive ? value : undefined}
        aria-valuetext={interactive ? displayValue : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`relative rounded-full flex items-center justify-center ${
          interactive ? 'cursor-grab active:cursor-grabbing touch-none' : ''
        }`}
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible"
          aria-hidden="true"
        >
          {/* Thin outer printed hairline ring */}
          <circle
            cx={cx}
            cy={cy}
            r={radius + 10}
            fill="none"
            strokeWidth="1"
            className="stroke-[#2b2f33]/18 dark:stroke-[#e9e9e4]/20"
          />

          {tickIndices.map((t) => {
            const angle = START_ANGLE + SWEEP_ANGLE * t;
            const inner = polarToCartesian(cx, cy, radius + 4, angle);
            const outer = polarToCartesian(cx, cy, radius + 9, angle);
            return (
              <line
                key={t}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                strokeWidth="1"
                className="stroke-[#2b2f33]/45 dark:stroke-[#e9e9e4]/45"
              />
            );
          })}

          <path
            d={trackPath}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="butt"
            className="stroke-[#2b2f33]/20 dark:stroke-[#e9e9e4]/22"
          />

          {valuePath && (
            <path
              d={valuePath}
              fill="none"
              strokeWidth={strokeWidth}
              strokeLinecap="butt"
              className="stroke-[#0f5c5a] dark:stroke-[#e9e9e4]"
            />
          )}

          <circle
            cx={knobPos.x}
            cy={knobPos.y}
            r={4.5}
            className="fill-[#0f5c5a] stroke-[#e9e9e4] dark:fill-[#e9e9e4] dark:stroke-[#2b2f33]"
            strokeWidth="1.5"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center pt-1">
          <span className="text-sm font-semibold tabular-nums text-[#2b2f33] dark:text-[#e9e9e4] leading-none">
            {displayValue}
          </span>
          {sublabel && (
            <span className="text-[11px] text-[#4b5258] dark:text-[#c2c5bf] mt-1 leading-none">
              {sublabel}
            </span>
          )}
        </div>
      </div>

      <span className="text-xs font-medium text-[#2b2f33] dark:text-[#e9e9e4]">{label}</span>
    </div>
  );
}
