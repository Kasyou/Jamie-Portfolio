import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { categoryMeta } from '../../data/projects';
import { getDiskById } from '../../data/disks';
import ImageViewer from '../shared/ImageViewer';

interface Props {
  project: Project;
}

export default function DetailHero({ project }: Props) {
  const catColor = categoryMeta[project.category]?.color ?? '#58a6ff';
  const catLabel = categoryMeta[project.category]?.label ?? project.category;
  const statusMap: Record<string, string> = {
    Live: '在线',
    Complete: '已完成',
    Prototype: '原型',
    Paused: '暂停',
    WIP: '开发中',
  };

  const gallery = useMemo(() => {
    const diskGallery = getDiskById(project.id)?.gallery ?? [];
    const merged = [
      ...diskGallery,
      project.heroImage,
      project.screenshot,
      project.logo,
    ].filter((s): s is string => Boolean(s));
    return Array.from(new Set(merged));
  }, [project]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const activeSrc = gallery[activeIdx] ?? gallery[0] ?? '';

  return (
    <section className="relative overflow-hidden border-b border-white/[0.05] px-6 py-12 sm:px-8 sm:py-16">
      <div
        className="pointer-events-none absolute right-0 top-0 z-0 h-[620px] w-[620px] -translate-y-1/2 translate-x-1/3 rounded-full"
        style={{
          background: `radial-gradient(circle, ${catColor}14 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Back Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-xs text-text-secondary">
          <Link to="/projects" className="transition-colors hover:text-frontend">
            ← 返回 3D 项目目录
          </Link>
          <span className="text-text-muted">/</span>
          <span style={{ color: catColor }} className="font-semibold">
            {catLabel}
          </span>
          <span className="text-text-muted">·</span>
          <span>{statusMap[project.meta.status] || project.meta.status}</span>
          {project.isHandBuilt && (
            <span className="rounded-full bg-cli/15 px-2.5 py-0.5 text-[10px] font-medium text-cli">
              全程手写
            </span>
          )}
        </div>

        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Info & Metrics */}
          <div className="lg:col-span-5">
            <h1 className="text-4xl font-bold tracking-[-1.2px] leading-[1.08] text-text-primary sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-4 text-base font-light leading-relaxed text-text-secondary sm:text-lg">
              {project.tagline}
            </p>

            {/* Key Metrics Grid */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/[0.06] py-5">
              <div>
                <p className="mb-1 text-[10px] uppercase tracking-[2px] text-text-muted">
                  规模
                </p>
                <p className="text-base font-semibold text-text-primary sm:text-lg">
                  {project.meta.files}
                </p>
              </div>
              <div>
                <p className="mb-1 text-[10px] uppercase tracking-[2px] text-text-muted">
                  周期
                </p>
                <p className="text-base font-semibold text-text-primary sm:text-lg">
                  {project.meta.timeline}
                </p>
              </div>
              <div>
                <p className="mb-1 text-[10px] uppercase tracking-[2px] text-text-muted">
                  状态
                </p>
                <p
                  className="text-base font-semibold sm:text-lg"
                  style={{
                    color:
                      project.meta.status === 'Live' ? '#7ee787' : '#e6edf3',
                  }}
                >
                  {project.meta.status}
                </p>
              </div>
            </div>

            {/* Tech Stack Preview */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-[#06080c] transition-opacity hover:opacity-90"
                  style={{ backgroundColor: catColor }}
                >
                  <span>在 GitHub 中查看</span>
                  <span>↗</span>
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#7ee787]/40 bg-[#7ee787]/10 px-5 py-2.5 text-xs font-medium text-[#7ee787] transition-colors hover:bg-[#7ee787]/20"
                >
                  <span>在线演示</span>
                  <span>→</span>
                </a>
              )}
              {project.links.source && (
                <a
                  href={project.links.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  <span>源代码 →</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: Large 16:10 Multi-Screenshot Gallery Stage */}
          <div className="lg:col-span-7">
            <div
              onClick={() => activeSrc && setViewerOpen(true)}
              className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-[#070a10]"
              style={{ boxShadow: `0 20px 60px ${catColor}12` }}
            >
              {activeSrc ? (
                <img
                  src={activeSrc}
                  alt={project.name}
                  className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.015]"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg,${catColor}15,transparent 60%)`,
                  }}
                >
                  <span className="text-5xl">{project.emoji}</span>
                </div>
              )}

              {activeSrc && (
                <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-[#06080c]/85 px-3 py-1 font-mono text-[10px] text-text-secondary opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  点击放大查看 ⤢
                </span>
              )}
            </div>

            {/* Multi-Image Thumbnail Strip */}
            {gallery.length > 1 && (
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`h-14 w-24 cursor-pointer overflow-hidden rounded-lg border bg-[#070a10] transition-all ${
                      idx === activeIdx
                        ? 'border-frontend ring-1 ring-frontend/50 opacity-100'
                        : 'border-border opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${project.name} screenshot ${idx + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ImageViewer
        src={activeSrc}
        alt={project.name}
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
      />
    </section>
  );
}
