import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { RotaryDial } from '../components/RotaryDial';
import { BUDGET_COMPONENTS } from '../data/project';
import { calculateBudgetRange, formatInr } from '../lib/scanner';

interface ComponentsPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function ComponentsPage({ isDark, onToggleTheme }: ComponentsPageProps) {
  const { lowTotal, highTotal } = calculateBudgetRange(BUDGET_COMPONENTS);
  const [selectedId, setSelectedId] = useState<string>(BUDGET_COMPONENTS[0].id);

  const selectedItem =
    BUDGET_COMPONENTS.find((item) => item.id === selectedId) ?? BUDGET_COMPONENTS[0];
  const selectedSharePercent = Math.round((selectedItem.highInr / highTotal) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <PageHeader
        sectionLabel="Planned bill of materials · FF No. 180"
        title="Components and budget"
        description="Estimated low-to-high prototype cost ranges in Indian Rupees from our project synopsis. Select a row to view its share of the maximum estimate."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      {/* Open summary strip with flat printed dial */}
      <section className="pb-10 mb-8 rule-bottom grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-2">
          <p className="text-sm font-medium text-[#0f5c5a] dark:text-[#c2c5bf]">
            Estimated prototype total
          </p>
          <p className="font-display text-4xl sm:text-5xl tabular-nums text-[#2b2f33] dark:text-[#e9e9e4]">
            {formatInr(lowTotal)} – {formatInr(highTotal)}
          </p>
          <p className="text-sm sm:text-base text-[#4b5258] dark:text-[#c2c5bf] max-w-xl leading-relaxed">
            No parts have been bought or assembled yet. Exact RFID frequency and reader interface must match the selected tags and microcontroller.
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col sm:flex-row items-center md:justify-end gap-6 pt-6 md:pt-0 rule-top md:border-t-0 md:border-l md:border-[#2b2f33]/20 dark:md:border-[#e9e9e4]/20 md:pl-8">
          <RotaryDial
            label="Share of max estimate"
            value={selectedSharePercent}
            min={0}
            max={100}
            displayValue={`${selectedSharePercent}%`}
            sublabel={formatInr(selectedItem.highInr)}
            size={112}
          />
          <div className="text-center sm:text-left space-y-1 max-w-[200px]">
            <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">Selected part</p>
            <p className="font-display text-lg text-[#2b2f33] dark:text-[#e9e9e4] leading-snug">
              {selectedItem.name}
            </p>
            <p className="text-sm font-semibold tabular-nums text-[#0f5c5a] dark:text-[#e9e9e4]">
              {formatInr(selectedItem.lowInr)} – {formatInr(selectedItem.highInr)}
            </p>
          </div>
        </div>
      </section>

      {/* Open ruled ledger table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="rule-bottom text-sm font-semibold text-[#4b5258] dark:text-[#c2c5bf]">
              <th className="py-3.5 pr-4">Component</th>
              <th className="py-3.5 px-4">Intended role</th>
              <th className="py-3.5 px-4 text-right">Low est.</th>
              <th className="py-3.5 px-4 text-right">High est.</th>
              <th className="py-3.5 pl-4 text-right w-28">Share of max</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/18 text-sm sm:text-base">
            {BUDGET_COMPONENTS.map((item) => {
              const sharePercent = Math.round((item.highInr / highTotal) * 100);
              const isSelected = item.id === selectedId;
              return (
                <tr
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`align-top cursor-pointer ${
                    isSelected ? 'bg-[#0f5c5a]/8 dark:bg-[#e9e9e4]/8' : ''
                  }`}
                >
                  <td className="py-4 pr-4">
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className="text-left font-semibold text-[#2b2f33] dark:text-[#e9e9e4] cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <p className="text-xs sm:text-sm text-[#4b5258] dark:text-[#c2c5bf] mt-1 max-w-sm leading-relaxed">
                      {item.notes}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-[#2b2f33] dark:text-[#e9e9e4]">
                    {item.role}
                  </td>
                  <td className="py-4 px-4 text-right tabular-nums text-[#4b5258] dark:text-[#c2c5bf] whitespace-nowrap">
                    {formatInr(item.lowInr)}
                  </td>
                  <td className="py-4 px-4 text-right tabular-nums font-semibold text-[#2b2f33] dark:text-[#e9e9e4] whitespace-nowrap">
                    {formatInr(item.highInr)}
                  </td>
                  <td className="py-4 pl-4 text-right tabular-nums text-[#0f5c5a] dark:text-[#e9e9e4] whitespace-nowrap">
                    {sharePercent}%
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-[#2b2f33] dark:border-[#e9e9e4] font-semibold">
              <td className="py-4 pr-4 text-[#2b2f33] dark:text-[#e9e9e4]" colSpan={2}>
                Estimated total (single unit)
              </td>
              <td className="py-4 px-4 text-right tabular-nums text-[#2b2f33] dark:text-[#e9e9e4] whitespace-nowrap">
                {formatInr(lowTotal)}
              </td>
              <td className="py-4 px-4 text-right tabular-nums text-[#0f5c5a] dark:text-[#e9e9e4] whitespace-nowrap">
                {formatInr(highTotal)}
              </td>
              <td className="py-4 pl-4 text-right tabular-nums text-[#4b5258] dark:text-[#c2c5bf]">
                100%
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
