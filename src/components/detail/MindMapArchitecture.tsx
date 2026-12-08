import type { Project } from '../../types/project';

interface Props {
  project: Project;
}

interface ArchLayer {
  name: string;
  items: string[];
  color: string;
}

const layerRules: { name: string; color: string; words: string[] }[] = [
  {
    name: 'UI 与交互层',
    color: '#58a6ff',
    words: [
      'React', 'Vue', 'Svelte', 'Next.js', 'WPF', 'XAML', 'Thymeleaf',
      'Bootstrap', 'Ant Design', 'ECharts', 'Recharts', 'Tailwind',
      'HTML5 Canvas', 'MVVM', 'ViewBinding', 'Radix', 'Framer Motion',
      '@dnd-kit', 'Lucide', 'TanStack', 'Canvas',
    ],
  },
  {
    name: '状态、表单与数据层',
    color: '#7ee787',
    words: [
      'Zustand', 'Redux', 'Context', 'electron-store', 'SQLite',
      'better-sqlite3', 'MySQL', 'PostgreSQL', 'Prisma', 'Room',
      'LiveData', 'MMKV', 'Zod', 'React Hook Form', 'sql.js',
    ],
  },
  {
    name: '服务端、认证与基础设施',
    color: '#a78bfa',
    words: [
      'Spring Boot', 'Auth.js', 'NextAuth', 'RabbitMQ', 'Redis', 'Docker',
      'akshare', 'pandas', 'MCP', 'REST', 'OkHttp', 'Retrofit', 'Gson',
      'SSE', 'WebSocket', 'DeepSeek', 'Baidu', 'QWeather', '和风天气', '百度地图',
    ],
  },
  {
    name: '语言与运行时',
    color: '#79c0ff',
    words: ['TypeScript', 'JavaScript', 'Java', 'Python', 'Go', 'C#', 'C++', 'C', 'Node.js', 'RxJava', 'Kotlin'],
  },
  {
    name: '平台、构建与测试工程',
    color: '#ff6b35',
    words: [
      'Electron', 'Capacitor', 'Expo', 'React Native', 'Android', '.NET',
      'Vite', 'electron-builder', 'Keil', 'Makefile', 'PlatformIO', 'Gradle',
      'Vitest', 'Playwright', 'Commander', 'Chokidar', 'Mermaid',
    ],
  },
  {
    name: '硬件与嵌入式底层',
    color: '#ffa657',
    words: [
      'ESP32', 'STM32', 'FreeRTOS', 'CMSIS', 'ESP8266', 'PCB', 'DHT11',
      'MQ-4', 'MPU6050', 'ST7789', 'TCP', 'WiFi', 'Linux', 'Framebuffer',
      'ARM', 'BMP', 'mplayer', 'FIFO', '巴法云',
    ],
  },
];

function deriveLayers(techStack: string[]): ArchLayer[] {
  const assigned = new Set<string>();
  const layers: ArchLayer[] = [];

  for (const rule of layerRules) {
    const matched = techStack.filter(
      (t) =>
        !assigned.has(t) &&
        rule.words.some((w) => t.toLowerCase().includes(w.toLowerCase())),
    );
    if (matched.length > 0) {
      matched.forEach((m) => assigned.add(m));
      layers.push({ name: rule.name, items: matched, color: rule.color });
    }
  }

  const remaining = techStack.filter((t) => !assigned.has(t));
  if (remaining.length > 0) {
    layers.push({ name: '其他技术组件', items: remaining, color: '#8b949e' });
  }

  return layers;
}

export default function MindMapArchitecture({ project }: Props) {
  const layers = deriveLayers(project.techStack);

  return (
    <section className="border-b border-white/[0.04] px-6 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[3px] text-text-secondary">
              02 // ARCHITECTURE MATRIX
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.5px] text-text-primary sm:text-3xl">
              技术分层架构
            </h2>
          </div>
          <span className="font-mono text-xs text-text-muted">
            {project.techStack.length} 项核心技术栈 · 分层视图
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {layers.map((layer) => (
            <div key={layer.name} className="card-base p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: layer.color }}
                />
                <h3
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: layer.color }}
                >
                  {layer.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.07] bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
