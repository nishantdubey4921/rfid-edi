import { PageHeader } from '../components/PageHeader';
import { PROGRESS_REVIEWS, PROJECT_META, TEAM_MEMBERS } from '../data/project';

interface TeamPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function TeamPage({ isDark, onToggleTheme }: TeamPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <PageHeader
        sectionLabel={`${PROJECT_META.institution} · ${PROJECT_META.academicYear}`}
        title="Team & review log"
        description={`${PROJECT_META.group} · ${PROJECT_META.department}, ${PROJECT_META.semester} · ${PROJECT_META.formRef}`}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      {/* Project registration summary (no personal IDs or contact details) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 pb-10 rule-bottom items-baseline">
        <div className="md:col-span-4">
          <p className="text-sm font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
            Project guide
          </p>
        </div>
        <div className="md:col-span-8 space-y-2">
          <h2 className="font-display text-3xl text-[#2b2f33] dark:text-[#e9e9e4]">
            {PROJECT_META.guide}
          </h2>
          <p className="text-base text-[#4b5258] dark:text-[#c2c5bf]">
            {PROJECT_META.institution} · {PROJECT_META.department}
          </p>
          <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf] pt-1">
            Project area: {PROJECT_META.projectArea}.
          </p>
        </div>
      </section>

      {/* Group 11 members */}
      <section
        aria-label="Student team members"
        className="py-10 rule-bottom grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10"
      >
        <div className="md:col-span-4">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Group 11 members
          </h2>
          <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf] mt-1">
            CS-AIML-C · {PROJECT_META.semester}
          </p>
        </div>

        <ol className="md:col-span-8 divide-y divide-[#2b2f33]/18 dark:divide-[#e9e9e4]/20">
          {TEAM_MEMBERS.map((member, index) => (
            <li
              key={member.name}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-lg tabular-nums text-[#0f5c5a] dark:text-[#c2c5bf] shrink-0">
                  0{index + 1}
                </span>
                <span className="font-display text-xl text-[#2b2f33] dark:text-[#e9e9e4]">
                  {member.name}
                </span>
              </div>
              <span className="text-sm text-[#4b5258] dark:text-[#c2c5bf] pl-9 sm:pl-0">
                {member.focus}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Progress Review Log from FF No. 180 */}
      <section aria-label="Progress review log" className="pt-10 space-y-8">
        <div className="space-y-1">
          <h2 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
            Progress review log
          </h2>
          <p className="text-sm text-[#4b5258] dark:text-[#c2c5bf]">
            Recorded milestones from {PROJECT_META.formRef} (Issue 01 · Rev 00).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROGRESS_REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className={`space-y-4 ${
                index === 0
                  ? 'md:pr-8 md:border-r md:border-[#2b2f33]/20 dark:md:border-[#e9e9e4]/20 pb-8 md:pb-0 rule-bottom md:border-b-0'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 rule-bottom">
                <div>
                  <h3 className="font-display text-2xl text-[#2b2f33] dark:text-[#e9e9e4]">
                    {review.label}
                  </h3>
                  <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf]">
                    {review.schedule}
                    {review.date ? ` · ${review.date}` : ''}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#0f5c5a] dark:text-[#e9e9e4]">
                  {review.status}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#2b2f33] dark:text-[#e9e9e4] leading-relaxed">
                {review.summary}
              </p>

              <ul className="space-y-2 text-sm text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed list-disc pl-5">
                {review.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {review.inProgress && review.inProgress.length > 0 && (
                <div className="pt-3 rule-top space-y-2">
                  <p className="text-xs font-semibold text-[#0f5c5a] dark:text-[#c2c5bf]">
                    Currently in progress
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#4b5258] dark:text-[#c2c5bf] leading-relaxed list-disc pl-5">
                    {review.inProgress.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <p className="mt-10 pt-6 rule-top text-xs text-[#4b5258] dark:text-[#c2c5bf]">
        For privacy, no phone numbers, email IDs, roll numbers, or G.R. registration numbers from the submitted form are shown or linked on this site.
      </p>
    </div>
  );
}
