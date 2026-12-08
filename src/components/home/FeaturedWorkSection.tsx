import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { featuredProjects, categoryMeta } from '../../data/projects';
import { getDiskById } from '../../data/disks';
import { useMouseTilt } from '../../hooks/useMouseTilt';
import Tag from '../ui/Tag';
import ScrollReveal from '../shared/ScrollReveal';

function FeaturedCard({ project, color }: { project: Project; color: string }) {
  const { ref, onMouseMove, onMouseLeave } = useMouseTilt(4, 1.02);
  const previewSrc =
    getDiskById(project.id)?.image ??
    project.heroImage ??
    project.screenshot ??
    project.logo;

  return (
    <Link to={`/projects/${project.id}`} className="block h-full">
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="card-base group relative flex h-full flex-col overflow-hidden"
        style={{ '--glow': color, transformStyle: 'preserve-3d' } as React.CSSProperties}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 280px at var(--mx) var(--my), ${color}12, transparent)`,
          }}
        />

        {/* Large 16:10 Project UI Preview */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[#06090f]">
          {previewSrc && (
            <img
              src={previewSrc}
              alt={project.name}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,8,12,0.18) 0%, rgba(6,8,12,0.02) 45%, rgba(6,8,12,0.72) 100%)',
            }}
          />
          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
            <Tag color={color}>
              {categoryMeta[project.category]?.label ?? project.category}
            </Tag>
            {project.isHandBuilt && (
              <span className="rounded-full bg-cli/20 px-2 py-0.5 text-[10px] font-medium text-cli backdrop-blur-sm">
                手写
              </span>
            )}
          </div>
        </div>

        {/* Card Content */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="mb-1.5 text-lg font-semibold text-text-primary transition-colors group-hover:text-frontend">
                {project.name}
              </h3>
              <span className="shrink-0 font-mono text-[10px] text-text-muted">
                {project.meta.timeline}
              </span>
            </div>
            <p className="mb-4 line-clamp-2 text-[13px] leading-relaxed text-text-secondary">
              {project.tagline}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="rounded bg-elevated px-2 py-0.5 text-[10px] text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
            {project.links.live && (
              <p className="mt-3 text-[11px] font-medium text-frontend">
                在线演示 →
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function FeaturedWorkSection() {
  return (
    <section className="border-b border-white/[0.04] px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="mb-3 text-[11px] uppercase tracking-[3px] text-text-secondary">
            精选项目
          </p>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[40px] font-semibold tracking-[-1px]">
              代表作品
            </h2>
            <Link
              to="/projects"
              className="text-xs font-medium text-frontend transition-colors hover:text-text-primary"
            >
              进入 3D 球面与全部项目 →
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ScrollReveal key={project.id} delay={0.05}>
              <FeaturedCard
                project={project}
                color={categoryMeta[project.category]?.color ?? '#58a6ff'}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
