import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import OrbitalGlobe from '../components/mac/OrbitalGlobe';
import ScrollReveal from '../components/shared/ScrollReveal';
import { disks, domains, getDiskById, type DiskItem } from '../data/disks';
import { categoryMeta, projects } from '../data/projects';
import { useMouseTilt } from '../hooks/useMouseTilt';
import type { Category, Project } from '../types/project';
import { playSfx } from '../utils/sound';

const catOrder: Category[] = ['frontend', 'backend', 'cli-mcp', 'mobile', 'embedded'];

function isValidCategory(val: string | null): val is Category {
  return val !== null && (catOrder as string[]).includes(val);
}

function WideCard({ project }: { project: Project }) {
  const navigate = useNavigate();
  const { ref, onMouseMove, onMouseLeave } = useMouseTilt(2, 1.01);
  const cc = categoryMeta[project.category]?.color ?? '#58a6ff';
  const target = `/projects/${project.id}`;

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={() => navigate(target)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(target);
        }
      }}
      className="block cursor-pointer"
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="card-base group flex overflow-hidden"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseOver={(e) => {
          e.currentTarget.style.borderColor = `${cc}50`;
          e.currentTarget.style.boxShadow = `0 8px 30px ${cc}10`;
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.borderColor = '#222831';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <div
          className="relative min-h-[140px] w-44 flex-shrink-0 overflow-hidden border-r border-[#222831] sm:w-60"
          style={{ background: `linear-gradient(135deg,${cc}14,transparent 60%)` }}
        >
          {(getDiskById(project.id)?.image || project.screenshot || project.heroImage || project.logo) && (
            <img
              src={getDiskById(project.id)?.image || project.screenshot || project.heroImage || project.logo}
              alt={project.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-90 transition-all duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
            />
          )}
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-4 p-5">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-text-primary transition-colors group-hover:text-frontend">
                {project.name}
              </h3>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                style={{ backgroundColor: `${cc}12`, color: cc }}
              >
                {categoryMeta[project.category]?.label}
              </span>
              {project.isHandBuilt && (
                <span className="rounded-full bg-cli/15 px-2 py-0.5 text-[10px] font-medium text-cli">
                  手写
                </span>
              )}
              {project.featured && (
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{ backgroundColor: `${cc}12`, color: cc }}
                >
                  精选
                </span>
              )}
            </div>
            <p className="mb-2 text-[13px] leading-relaxed text-text-secondary">
              {project.tagline}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded bg-elevated px-2 py-0.5 text-[10px] text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
            {project.links.live && (
              <p className="mt-2 text-[11px] font-medium text-frontend">
                在线演示 →
              </p>
            )}
          </div>
          <div className="flex flex-shrink-0 flex-col items-end text-right">
            <p className="text-[10px] text-text-muted">{project.meta.timeline}</p>
            <p
              className="mt-0.5 text-xs font-medium"
              style={{
                color: project.meta.status === 'Live' ? '#7ee787' : '#8b949e',
              }}
            >
              {project.meta.status}
            </p>
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-1.5 text-[10px] font-medium transition-colors hover:underline"
                style={{ color: cc }}
              >
                在 Github 中查看 →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const domainParam = searchParams.get('domain');
  const activeDomain: Category | 'all' = isValidCategory(domainParam)
    ? domainParam
    : 'all';

  const [hoveredDisk, setHoveredDisk] = useState<DiskItem | null>(null);
  const [selectedDisk, setSelectedDisk] = useState<DiskItem | null>(null);

  const selectDomain = (next: Category | 'all') => {
    playSfx('select');
    if (next === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ domain: next }, { replace: true });
    }
  };

  useEffect(() => {
    if (!selectedDisk) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDisk(null);
      if (e.key === 'ArrowLeft') {
        const prev =
          disks[(selectedDisk.index - 1 + disks.length) % disks.length];
        playSfx('select');
        setSelectedDisk(prev);
      }
      if (e.key === 'ArrowRight') {
        const next = disks[(selectedDisk.index + 1) % disks.length];
        playSfx('select');
        setSelectedDisk(next);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedDisk]);

  const handleOpenDisk = (disk: DiskItem) => {
    playSfx('insert');
    setSelectedDisk(null);
    navigate(`/projects/${disk.project.id}`);
  };

  const visibleCategories =
    activeDomain === 'all' ? catOrder : [activeDomain];

  return (
    <>
      {/* 3D Orbital Globe Stage */}
      <section className="relative mx-auto max-w-7xl px-8 pt-6 pb-8">
        <div className="overflow-hidden rounded-2xl border border-[#222831] bg-[#0a0f18] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          {/* Synced Filter Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222831] bg-[#0d1117]/90 px-5 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectDomain('all')}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  activeDomain === 'all'
                    ? 'bg-[#58a6ff] font-semibold text-[#0d1117]'
                    : 'border border-[#222831] bg-[#161b22] text-text-secondary hover:text-text-primary'
                }`}
              >
                ALL ({projects.length})
              </button>

              {domains.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => selectDomain(d.key)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                    activeDomain === d.key
                      ? 'bg-[#58a6ff] font-semibold text-[#0d1117]'
                      : 'border border-[#222831] bg-[#161b22] text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <span className="font-mono text-[11px] text-text-muted">
              拖拽旋转 3D 球面 · 点击任意卡片快速预览
            </span>
          </div>

          {/* Three.js WebGL Globe */}
          <div
            className="relative h-[540px] w-full sm:h-[600px]"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, #152538 0%, #0b111c 58%, #07090e 100%)',
            }}
          >
            <OrbitalGlobe
              activeDomain={activeDomain}
              onHoverDisk={setHoveredDisk}
              onSelectDisk={(disk) => {
                playSfx('select');
                setSelectedDisk(disk);
              }}
            />

            {hoveredDisk && !selectedDisk && (
              <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#30363d] bg-[#0d1117]/90 px-4 py-1.5 shadow-xl backdrop-blur-md">
                <span className="font-mono text-[11px] font-semibold text-[#58a6ff]">
                  {hoveredDisk.diskNo}
                </span>
                <span className="text-sm font-semibold text-text-primary">
                  {hoveredDisk.project.name}
                </span>
                <span className="hidden text-xs text-text-secondary sm:inline">
                  — {hoveredDisk.shortPitch}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Synced Categorized WideCard Directory */}
      <section className="px-8 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="section-divider mb-10" />
          {visibleCategories.map((key) => {
            let cp = projects.filter((p) => p.category === key);
            if (key === 'frontend') {
              const c = cp.find((p) => p.id === 'crossborder-workflow');
              if (c) {
                cp = [c, ...cp.filter((p) => p.id !== 'crossborder-workflow')];
              }
            }
            if (!cp.length) return null;
            const m = categoryMeta[key];
            return (
              <ScrollReveal key={key}>
                <div className="mb-12">
                  <div className="mb-4 flex items-baseline gap-3">
                    <div
                      className="h-3 w-3 rounded-sm"
                      style={{ backgroundColor: m.color }}
                    />
                    <h2 className="text-xl font-semibold" style={{ color: m.color }}>
                      {m.label}
                    </h2>
                    <span className="font-mono text-xs text-text-muted">
                      {m.count} 个项目
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {cp.map((p) => (
                      <WideCard key={p.id} project={p} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Quick-Inspect Modal */}
      {selectedDisk && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDisk(null)}
          className="fixed inset-0 z-[210] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-[#30363d] bg-[#0d1117] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#222831] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#58a6ff]">
                  {selectedDisk.diskNo}
                </span>
                <span className="text-lg font-semibold text-text-primary">
                  {selectedDisk.project.name}
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('select');
                    setSelectedDisk(
                      disks[(selectedDisk.index - 1 + disks.length) % disks.length],
                    );
                  }}
                  className="cursor-pointer rounded border border-[#30363d] bg-[#161b22] px-2.5 py-1 text-text-secondary hover:text-text-primary"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('select');
                    setSelectedDisk(disks[(selectedDisk.index + 1) % disks.length]);
                  }}
                  className="cursor-pointer rounded border border-[#30363d] bg-[#161b22] px-2.5 py-1 text-text-secondary hover:text-text-primary"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDisk(null)}
                  className="cursor-pointer rounded border border-[#30363d] bg-[#161b22] px-2.5 py-1 text-text-secondary hover:text-text-primary"
                >
                  ESC ✕
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#06090f] p-3">
              <img
                src={selectedDisk.image}
                alt={selectedDisk.project.name}
                className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#222831] px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text-primary">
                  {selectedDisk.shortPitch}
                </p>
                <p className="mt-1 font-mono text-[11px] text-text-muted">
                  {selectedDisk.project.techStack.slice(0, 5).join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenDisk(selectedDisk)}
                  className="cursor-pointer rounded-lg bg-[#58a6ff] px-4 py-2 font-mono text-xs font-semibold text-[#0d1117] transition-opacity hover:opacity-90"
                >
                  查看项目详情 →
                </button>
                <a
                  href={selectedDisk.project.links.github || 'https://github.com/Kasyou'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('coin')}
                  className="rounded-lg border border-[#30363d] bg-[#161b22] px-4 py-2 font-mono text-xs text-text-primary hover:border-[#58a6ff]"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
