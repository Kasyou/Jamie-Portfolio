import { Link, useOutletContext } from 'react-router-dom';
import StatNumber from '../ui/StatNumber';
import ScrollReveal from '../shared/ScrollReveal';
import HeroCanvas from './HeroCanvas';

interface LayoutContext {
  openCard?: () => void;
}

export default function HeroSection() {
  const ctx = useOutletContext<LayoutContext | null>();

  return (
    <section className="relative min-h-[90vh] px-8 flex items-center justify-center border-b border-white/[0.04] overflow-hidden">
      <HeroCanvas />
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-void/45 via-transparent to-void" />
      <div className="absolute top-0 right-0 w-[900px] h-[900px] rounded-full -translate-y-1/2 translate-x-1/4 z-0" style={{ background: 'radial-gradient(circle, rgba(88,166,255,0.12) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full translate-y-1/3 -translate-x-1/4 z-0" style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)' }} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full z-0 opacity-25" style={{ background: 'radial-gradient(circle, rgba(126,231,135,0.06) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <ScrollReveal><p className="text-frontend text-[11px] tracking-[4px] uppercase mb-6 font-semibold">全栈开发者 &middot; AI 原生构建者</p></ScrollReveal>
        <ScrollReveal delay={0.1}><h1 className="text-[72px] sm:text-[88px] font-bold tracking-[-2px] leading-[0.95] mb-6 max-w-5xl mx-auto">把想法变成{' '}<span className="text-accent">落地产品</span></h1></ScrollReveal>
        <ScrollReveal delay={0.2}><p className="text-text-secondary text-[18px] max-w-[600px] mx-auto mb-12 leading-relaxed">不只是前端。不只是后端。<br /><strong className="text-text-primary font-medium">Next.js 企业级 CRM · Electron · Spring Boot · Go CLI · Android · 嵌入式</strong><br /><span className="text-[15px]">从商业闭环到芯片寄存器，横跨整个技术光谱。</span></p></ScrollReveal>
        <ScrollReveal delay={0.3}><div className="flex justify-center gap-16 sm:gap-20 flex-wrap mb-12"><StatNumber value="17" label="已交付" color="#58a6ff" /><StatNumber value="5" label="领域" color="#e6edf3" /><StatNumber value="6" label="语言" color="#e6edf3" /><StatNumber value="12m" label="VibeCoding" color="#79c0ff" /></div></ScrollReveal>

        <ScrollReveal delay={0.38}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-frontend px-6 py-2.5 text-xs font-semibold tracking-wide text-[#06080c] transition-all hover:brightness-110"
            >
              <span>探索 3D 项目目录</span>
              <span>→</span>
            </Link>
            <button
              type="button"
              onClick={() => ctx?.openCard?.()}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-xs font-medium tracking-wide text-text-primary backdrop-blur-sm transition-colors hover:border-frontend/50 hover:text-frontend"
            >
              <span>联系我 / 个人名片</span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
