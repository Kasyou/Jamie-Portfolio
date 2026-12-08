import { Link } from 'react-router-dom';
import ScrollReveal from '../shared/ScrollReveal';
import { categoryMeta } from '../../data/projects';
import { useMouseTilt } from '../../hooks/useMouseTilt';

const techDetails: Record<string, string> = {
  frontend: 'React · TS\nTailwind · Electron\nFramer Motion',
  backend: 'Spring Boot · Python\nRabbitMQ · Redis\nMySQL · Docker',
  'cli-mcp': 'Go CLI · MCP SDK\nTypeScript · npm\nVibeView · MCPX',
  mobile: 'React Native · Expo\nAndroid Java\nCapacitor',
  embedded: 'STM32 CMSIS\nESP32-S3 RTOS\n自定义协议',
};

const domainInfo: Record<string, string> = {
  frontend: '6 个前端与全栈项目，涵盖 Next.js 全栈、Web 应用、Electron 桌面与游戏',
  backend: '2 个后端项目，企业级 SMS、量化交易系统，高可靠架构',
  'cli-mcp': '2 个 CLI/MCP 工具，框架开发 + 可视化输出，开源生态贡献',
  mobile: '3 个移动端项目，React Native/Android 原生/Electron，跨平台实战',
  embedded: '4 个嵌入式项目，ESP32/STM32/Linux，从裸机到系统级全链路',
};

function SpectrumCard({
  domainKey,
  color,
  count,
  label,
  details,
  info,
  delay,
}: {
  domainKey: string;
  color: string;
  count: number;
  label: string;
  details: string;
  info: string;
  delay: number;
}) {
  const { ref, onMouseMove, onMouseLeave } = useMouseTilt(5, 1.02);

  return (
    <ScrollReveal delay={delay}>
      <Link to={`/projects?domain=${domainKey}`} className="block h-full">
        <div
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          className="card-base group relative h-full overflow-hidden px-4 py-8 text-center"
          style={{ '--glow': color, transformStyle: 'preserve-3d' } as React.CSSProperties}
        >
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle 180px at var(--mx) var(--my), ${color}10, transparent)`,
            }}
          />
          <div className="relative z-10">
            <p className="mb-2 text-[34px] font-bold leading-none" style={{ color }}>
              {count}
            </p>
            <p className="mb-3 text-sm font-semibold" style={{ color }}>
              {label}
            </p>
            <p className="mb-4 whitespace-pre-line text-[12px] leading-relaxed text-text-secondary">
              {details}
            </p>
            <p className="text-[11px] leading-relaxed text-text-secondary/60">
              {info}
            </p>
            <p className="mt-4 font-mono text-[10px] opacity-0 transition-opacity group-hover:opacity-100" style={{ color }}>
              在 3D 目录中查看 →
            </p>
          </div>
        </div>
      </Link>
    </ScrollReveal>
  );
}

export default function TechSpectrumSection() {
  const entries = Object.entries(categoryMeta);
  return (
    <section className="border-b border-white/[0.04] px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="mb-3 text-[11px] uppercase tracking-[3px] text-text-secondary">
            技术光谱
          </p>
          <h2 className="mb-16 text-[40px] font-semibold tracking-[-1px]">
            一个开发者，<span className="text-accent">五个维度</span>
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-3 lg:grid-cols-5">
          {entries.map(([key, meta], i) => (
            <SpectrumCard
              key={key}
              domainKey={key}
              color={meta.color}
              count={meta.count}
              label={meta.label}
              details={techDetails[key]}
              info={domainInfo[key]}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
