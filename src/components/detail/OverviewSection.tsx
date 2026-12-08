import type { Project } from '../../types/project';
import { categoryMeta } from '../../data/projects';

interface Props {
  project: Project;
}

export default function OverviewSection({ project }: Props) {
  const catColor = categoryMeta[project.category]?.color ?? '#58a6ff';

  return (
    <section className="border-b border-white/[0.04] px-6 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[3px] text-text-secondary">
            01 // 项目背景与解决方案
          </p>
          <span
            className="rounded-full px-3 py-1 font-mono text-[11px]"
            style={{
              backgroundColor: project.isHandBuilt ? 'rgba(167,139,250,0.12)' : 'rgba(88,166,255,0.12)',
              color: project.isHandBuilt ? '#a78bfa' : '#58a6ff',
            }}
          >
            {project.isHandBuilt ? '全程手写 · 零 AI 代码' : 'AI 协同全栈构建'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Problem Statement Callout */}
          <div className="lg:col-span-5">
            <div
              className="card-base relative overflow-hidden p-6 sm:p-7"
              style={{ borderLeft: `3px solid ${catColor}` }}
            >
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[2px] text-text-muted">
                PROBLEM STATEMENT // 核心痛点
              </p>
              <p className="text-lg font-semibold leading-relaxed text-text-primary sm:text-xl">
                {project.problemStatement}
              </p>
            </div>
          </div>

          {/* Right: Detailed Engineering Solution */}
          <div className="lg:col-span-7">
            <div className="card-base p-6 sm:p-8">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[2px] text-text-muted">
                SYSTEM ARCHITECTURE &amp; SOLUTION // 方案拆解
              </p>
              <div className="space-y-4 text-[15px] leading-[1.8] text-text-secondary whitespace-pre-line">
                {project.description}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
