import type { Project } from '../../types/project';
import { categoryMeta } from '../../data/projects';

interface Props {
  project: Project;
}

export default function HighlightsSection({ project }: Props) {
  const catColor = categoryMeta[project.category]?.color ?? '#58a6ff';

  return (
    <section className="px-6 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[3px] text-text-secondary">
              03 // ENGINEERING DEEP DIVE
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.5px] text-text-primary sm:text-3xl">
              {project.name} 核心技术亮点与实现
            </h2>
          </div>
          <span className="font-mono text-xs text-text-muted">
            {project.highlights.length} 个核心工程模块
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {project.highlights.map((hl, i) => {
            const isFullSpan =
              Boolean(hl.code) ||
              (project.highlights.length % 2 !== 0 &&
                i === project.highlights.length - 1);

            return (
              <article
                key={hl.title}
                className={`card-base flex flex-col justify-between p-6 sm:p-7 ${
                  isFullSpan ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      className="font-mono text-sm font-bold"
                      style={{ color: catColor }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-semibold text-text-primary">
                      {hl.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-text-secondary">
                    {hl.text}
                  </p>
                </div>

                {hl.code && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-white/[0.07] bg-[#06080c] p-4 font-mono text-[11px] leading-relaxed">
                    <div className="mb-2 flex items-center justify-between border-b border-white/[0.06] pb-2 text-[10px] uppercase tracking-wider text-text-muted">
                      <span>IMPLEMENTATION SNIPPET</span>
                      <span style={{ color: catColor }}>CORE LOGIC</span>
                    </div>
                    <pre className="whitespace-pre-wrap text-text-secondary">
                      {hl.code}
                    </pre>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
