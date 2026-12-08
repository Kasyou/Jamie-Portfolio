import type { Category, Project } from '../types/project';
import { projects } from './projects';

export interface DomainMeta {
  key: Category;
  volCode: string;
  label: string;
  en: string;
  shellColor: string;
  shellDark: string;
  count: number;
}

export const domainOrder: Category[] = [
  'frontend',
  'backend',
  'cli-mcp',
  'mobile',
  'embedded',
];

const domainConfig: Record<Category, Omit<DomainMeta, 'key' | 'count'>> = {
  frontend: {
    volCode: 'VOL-1',
    label: '前端 / 桌面',
    en: 'FRONTEND',
    shellColor: '#3B6EA5',
    shellDark: '#1E3C5E',
  },
  backend: {
    volCode: 'VOL-2',
    label: '后端架构',
    en: 'BACKEND',
    shellColor: '#2E7D5B',
    shellDark: '#164531',
  },
  'cli-mcp': {
    volCode: 'VOL-3',
    label: 'CLI / MCP',
    en: 'TOOLING',
    shellColor: '#6949B8',
    shellDark: '#3A2570',
  },
  mobile: {
    volCode: 'VOL-4',
    label: '移动端',
    en: 'MOBILE',
    shellColor: '#C45B3B',
    shellDark: '#6E2D1A',
  },
  embedded: {
    volCode: 'VOL-5',
    label: '嵌入式硬件',
    en: 'EMBEDDED',
    shellColor: '#B57428',
    shellDark: '#633C10',
  },
};

export const domains: DomainMeta[] = domainOrder.map((key) => ({
  key,
  ...domainConfig[key],
  count: projects.filter((p) => p.category === key).length,
}));

// Flagship disks ordered first for instant recruiter impact
const diskOrder = [
  'atlas-crm',
  'crossborder-workflow',
  'asynsms',
  'mcpx',
  'digital-photo-frame',
  'coboard',
  'tinyrobot',
  'aiwaifu',
  'weather-report',
  'financial-system',
  'vibeview',
  'iot-monitor',
  'ccmonitor',
  'expense-tracker',
  'trafficlight',
  'music-player',
  'russiablock',
] as const;

const goldSet = new Set<string>([
  'atlas-crm',
  'crossborder-workflow',
  'asynsms',
  'mcpx',
  'digital-photo-frame',
]);

const shortPitchMap: Record<string, string> = {
  'atlas-crm': 'Next.js 15 + Prisma 企业级销售与财务全闭环 CRM',
  'crossborder-workflow': '五平台跨境电商桌面引擎 · 103 文件 · 249 单测',
  asynsms: 'RabbitMQ 死信队列 + Redis Lua 限流短信中台',
  mcpx: '“MCP 界的 Next.js” · 111 行核心减少 60% 样板代码',
  'digital-photo-frame': '零 AI 纯手写 ARM Linux Framebuffer 触控相册',
  coboard: '跨部门协作看板 · 四级纯函数权限 · 动效落地页',
  tinyrobot: '成本 80 元 ESP32-S3 双核 RTOS 桌面机器人',
  aiwaifu: 'SSE 流式多模态动漫伴侣 · Web + Android APK 双端',
  'weather-report': '62 个 Java 文件纯手写 Android MVVM 天气应用',
  'financial-system': 'Python A 股事件驱动量化回测系统（真实税费模型）',
  vibeview: '12MB Go 单二进制 · Claude Code 实时可视化白板',
  'iot-monitor': 'STM32 + FreeRTOS + 自制双版 PCB 物联网监控',
  ccmonitor: 'WPF 像素猫咪桌面伴侣 · DPAPI 加密 DeepSeek 看板',
  'expense-tracker': 'React Native + Expo 本地 SQLite 记账本（Excel 导出）',
  trafficlight: 'STM32 裸机寄存器编程 + 手写链接脚本（无 HAL）',
  'music-player': 'Electron 33 + React 19 安全隔离本地音乐播放器',
  russiablock: 'HTML5 Canvas 游戏引擎 · Electron 便携/安装双包',
};

const extraScreenshots: Record<string, string[]> = {
  'atlas-crm': [
    '/screenshots/atlas-crm/02-dashboard.png',
    '/screenshots/atlas-crm/06-quote-detail.png',
    '/screenshots/atlas-crm/09-receivables.png',
    '/screenshots/atlas-crm/10-approvals.png',
  ],
  aiwaifu: ['/screenshots/aiwaifu/aiwaifu-main.png', '/screenshots/aiwaifu/aiwaifu.png'],
  asynsms: ['/screenshots/asynsms/asynsms-main.png', '/screenshots/asynsms/asynsms.png'],
  ccmonitor: [
    '/screenshots/ccmonitor/ccmonitor-main.png',
    '/screenshots/ccmonitor/ccmonitor-menu.png',
    '/screenshots/ccmonitor/ccmonitor.png',
  ],
  coboard: ['/screenshots/coboard/coboard-main.png', '/screenshots/coboard/coboard-menu.png'],
  'financial-system': [
    '/screenshots/financial-system/financial-system-main.png',
    '/screenshots/financial-system/financial-system.png',
  ],
  'music-player': [
    '/screenshots/music-player/music-player-main.png',
    '/screenshots/music-player/music-player.png',
  ],
  russiablock: [
    '/screenshots/russiablock/russiablock-main.png',
    '/screenshots/russiablock/russiablock.png',
  ],
  'weather-report': [
    '/screenshots/weather-report/weather-report-main.png',
    '/screenshots/weather-report/MVVM架构图.jpg',
    '/screenshots/weather-report/城市增删页面.jpg',
  ],
};

export interface DiskItem {
  project: Project;
  index: number;
  diskNo: string; // DISK 01..16
  domain: DomainMeta;
  isGold: boolean;
  shellColor: string;
  shellDark: string;
  image: string;
  gallery: string[];
  shortPitch: string;
}

export const disks: DiskItem[] = diskOrder.map((id, idx) => {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown disk project: ${id}`);

  const domain = domains.find((d) => d.key === project.category)!;
  const isGold = goldSet.has(id);
  const gallery = extraScreenshots[project.id] ?? [
    project.heroImage || `/screenshots/${project.id}/${project.id}-main.png`,
  ];
  const mainImg = gallery[0] ?? `/screenshots/${project.id}/${project.id}-main.png`;

  return {
    project,
    index: idx,
    diskNo: `DISK ${String(idx + 1).padStart(2, '0')}`,
    domain,
    isGold,
    shellColor: isGold ? '#B88D3B' : domain.shellColor,
    shellDark: isGold ? '#6E5118' : domain.shellDark,
    image: mainImg,
    gallery,
    shortPitch: shortPitchMap[project.id] ?? project.tagline,
  };
});

export function getDiskById(id: string | undefined): DiskItem | undefined {
  return disks.find((d) => d.project.id === id);
}

export function getAdjacentDisks(id: string) {
  const idx = disks.findIndex((d) => d.project.id === id);
  if (idx === -1) return { prev: disks[disks.length - 1], next: disks[0] };
  return {
    prev: disks[(idx - 1 + disks.length) % disks.length],
    next: disks[(idx + 1) % disks.length],
  };
}
