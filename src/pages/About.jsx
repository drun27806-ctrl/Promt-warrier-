import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  FileText,
  Globe2,
  Layers,
  LayoutDashboard,
  Radio,
  Satellite,
  ShieldAlert,
  Sparkles,
  Target,
  Users,
  Waves,
  WifiOff,
} from 'lucide-react';
import { Badge, PageHeader, Panel } from '../components/ui.jsx';

const architecture = [
  {
    title: 'Earth observation',
    subtitle: 'Multi-source input',
    color: '#22d3ee',
    icon: Satellite,
    items: [
      'RISAT-2B SAR — all-weather flood extent',
      'Cartosat-3 — 0.25 m optical baseline',
      'HySIS — hyperspectral surface signatures',
      'UAV-07 RGB — street-level detections',
      'IMD rainfall + OSM / DEM / shelters',
    ],
  },
  {
    title: 'Edge compute',
    subtitle: 'On-site inference',
    color: '#a78bfa',
    icon: Cpu,
    items: [
      'Jetson Orin · 42 FPS INT8 inference',
      'YOLOv8-OBB + ResNet-50 change model',
      'ONNX Runtime / TensorRT engines',
      'GNSS + IMU georeferencing pipeline',
      'Store-and-forward to district EOC',
    ],
  },
  {
    title: 'Agentic reasoning',
    subtitle: 'Six cooperative agents',
    color: '#fb923c',
    icon: BrainCircuit,
    items: [
      'Image Interpretation Agent',
      'Damage Analysis Agent',
      'Spatial Reasoning Agent',
      'Prioritisation Agent',
      'Response Planning Agent',
      'Report Agent',
    ],
  },
  {
    title: 'Decision products',
    subtitle: 'Actionable outputs',
    color: '#4ade80',
    icon: LayoutDashboard,
    items: [
      'Live common operating picture',
      'GeoJSON / CSV evidence packs',
      'Ranked, explainable response plan',
      'Routes, ETA and resource tasking',
      'Auto-generated district SITREP',
    ],
  },
];

const edgeFeatures = [
  {
    icon: Cpu,
    title: 'Jetson Orin deployment',
    detail: 'Runs the full vision + change-detection stack at the edge, with no continuous cloud link.',
    metric: '42 FPS',
    metricLabel: 'inference',
  },
  {
    icon: Layers,
    title: 'ONNX / TensorRT',
    detail: 'Models exported to ONNX and optimised with TensorRT INT8 for deterministic low-latency execution.',
    metric: '3.2×',
    metricLabel: 'speed-up',
  },
  {
    icon: WifiOff,
    title: 'Disconnected operations',
    detail: 'Store-and-forward sync keeps the dashboard current even when cellular backhaul is lost.',
    metric: '< 4 W',
    metricLabel: 'idle draw',
  },
  {
    icon: ShieldAlert,
    title: 'Human-in-the-loop',
    detail: 'Every recommendation is explainable and requires EOC approval before tasking is dispatched.',
    metric: '100%',
    metricLabel: 'auditable',
  },
];

const isroSources = [
  {
    icon: Waves,
    name: 'SAR — RISAT-2B',
    tag: 'All-weather',
    detail: 'C-band synthetic aperture radar penetrates cloud and rain to map flood extent at night or during active monsoon.',
  },
  {
    icon: Sparkles,
    name: 'Hyperspectral — HySIS',
    tag: 'Material ID',
    detail: 'Fine spectral bands help distinguish turbid water, vegetation stress, debris and oil or chemical signatures.',
  },
  {
    icon: Globe2,
    name: 'High-resolution — Cartosat-3',
    tag: '0.25 m',
    detail: 'Sub-metre optical imagery supports building footprint delineation, rooftop damage grading and GCP validation.',
  },
];

const stack = [
  'React 18',
  'Vite',
  'Tailwind CSS',
  'react-leaflet',
  'Recharts',
  'Lucide icons',
  'No backend',
  'Demo JSON data',
];

export default function About() {
  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="PromptWars × TechSpark · ISRO Disaster Management theme"
        title="About ResQ-AI"
        description="An agentic disaster assessment and response system that turns satellite, UAV and geospatial data into prioritised, explainable emergency action."
        actions={<Badge tone="orange" dot>Demo prototype</Badge>}
      />

      {/* Hero */}
      <Panel className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.16),transparent_38%),radial-gradient(circle_at_88%_25%,rgba(251,146,60,0.10),transparent_32%)]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "url('/uav-feed.svg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(0.7)',
          }}
        />
        <div className="relative grid grid-cols-1 gap-8 border border-white/[0.05] p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr] lg:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="info" dot>Mission-ready prototype</Badge>
              <Badge tone="orange">Demo data</Badge>
              <span className="chip">Chennai flood · 2026</span>
            </div>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
              When every second matters, <span className="text-gradient">intelligence must be actionable.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[13px] leading-6 text-slate-400">
              ResQ-AI compresses hours of satellite analysis into a four-minute agentic workflow. It detects
              people and damage, reasons over terrain and access, ranks rescue priorities and produces a
              field-ready response plan — with full traceability for commanders.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3">
            {[
              { icon: Satellite, label: 'Satellite + UAV fusion', value: '5 sources' },
              { icon: BrainCircuit, label: 'Specialised AI agents', value: '6 agents' },
              { icon: Target, label: 'Georeferencing target', value: '≤ 10 m' },
              { icon: FileText, label: 'Analysis-to-SITREP time', value: '4.79 s' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-xl border border-white/[0.09] bg-ink-950/55 px-3.5 py-3 backdrop-blur">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/[0.08] text-cyan-300">
                    <Icon size={16} />
                  </span>
                  <div className="flex-1">
                    <div className="text-[9px] uppercase tracking-[0.12em] text-slate-500">{item.label}</div>
                    <div className="font-display text-sm font-semibold text-white">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Panel>

      {/* Problem statement */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-400/[0.09] text-red-300">
            <ShieldAlert size={17} />
          </div>
          <h3 className="mt-3 font-display text-base font-semibold text-white">The problem</h3>
          <p className="mt-2 text-[11px] leading-5 text-slate-400">
            Flood response teams receive imagery faster than they can interpret it. Disconnected GIS files,
            manual damage surveys and unclear road access delay life-saving decisions during the critical
            first 24 hours.
          </p>
        </Panel>
        <Panel className="p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/[0.09] text-cyan-300">
            <Sparkles size={17} />
          </div>
          <h3 className="mt-3 font-display text-base font-semibold text-white">The approach</h3>
          <p className="mt-2 text-[11px] leading-5 text-slate-400">
            A chain of specialised agents converts pixels into decisions. Each agent has a narrow,
            auditable role and passes structured evidence to the next stage — vision, damage, spatial
            reasoning, prioritisation, planning and reporting.
          </p>
        </Panel>
        <Panel className="p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/[0.09] text-emerald-300">
            <CheckCircle2 size={17} />
          </div>
          <h3 className="mt-3 font-display text-base font-semibold text-white">The outcome</h3>
          <p className="mt-2 text-[11px] leading-5 text-slate-400">
            A district commander sees where people are trapped, which roads are passable, what resources
            are available and exactly why a zone is ranked first — with routes, ETAs and exportable
            evidence for field teams.
          </p>
        </Panel>
      </div>

      {/* Architecture */}
      <Panel className="mt-4 overflow-hidden">
        <div className="panel-header">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-semibold text-white">System architecture</h3>
              <Badge tone="info">End-to-end</Badge>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Observation → edge inference → agentic reasoning → response products
            </p>
          </div>
          <span className="hidden font-mono text-[9px] text-slate-500 md:block">RESQ-ARCH-01</span>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
            {architecture.map((layer, index) => {
              const Icon = layer.icon;
              return (
                <div key={layer.title} className="relative">
                  <div className="h-full rounded-xl border border-white/[0.08] bg-white/[0.022] p-4">
                    <div className="flex items-start justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${layer.color}14`, color: layer.color }}
                      >
                        <Icon size={17} />
                      </span>
                      <span className="font-mono text-[9px] text-slate-600">0{index + 1}</span>
                    </div>
                    <h4 className="mt-3 text-[12px] font-semibold text-white">{layer.title}</h4>
                    <div className="text-[9px] uppercase tracking-[0.12em] text-slate-600">{layer.subtitle}</div>
                    <ul className="mt-3 space-y-1.5 border-t border-white/[0.05] pt-3">
                      {layer.items.map((item) => (
                        <li key={item} className="flex gap-1.5 text-[9.5px] leading-4 text-slate-400">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: layer.color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {index < architecture.length - 1 ? (
                    <div className="absolute -bottom-2 left-1/2 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-ink-850 text-slate-500 lg:-right-2 lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0">
                      <ArrowRight size={9} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border border-dashed border-cyan-400/15 bg-cyan-400/[0.025] px-4 py-3">
            <div className="flex flex-col gap-2 text-[9px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-2">
                <Database size={12} className="text-cyan-400" />
                Shared evidence bus: detections.geojson · damage.json · flood_extent.geojson · roads.graph · resources.json
              </span>
              <span className="font-mono text-cyan-300/70">SCHEMA-VALIDATED</span>
            </div>
          </div>
        </div>
      </Panel>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Edge deployment */}
        <Panel className="xl:col-span-7">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">Edge deployment</h3>
                <Badge tone="violet">Field-ready</Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Jetson Orin · ONNX / TensorRT · offline-first</p>
            </div>
            <Cpu size={17} className="text-violet-300" />
          </div>
          <div className="grid grid-cols-1 gap-px bg-white/[0.05] sm:grid-cols-2">
            {edgeFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-ink-850 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-400/[0.09] text-violet-300">
                      <Icon size={15} />
                    </span>
                    <div className="text-right">
                      <div className="font-display text-base font-semibold text-white">{feature.metric}</div>
                      <div className="text-[8px] uppercase tracking-[0.12em] text-slate-600">{feature.metricLabel}</div>
                    </div>
                  </div>
                  <h4 className="mt-3 text-[11px] font-semibold text-slate-200">{feature.title}</h4>
                  <p className="mt-1.5 text-[9.5px] leading-4 text-slate-500">{feature.detail}</p>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] px-4 py-3">
            {['INT8 quantisation', 'TensorRT engine', 'ONNX fallback', '4G / satcom sync', 'Battery backup'].map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
        </Panel>

        {/* ISRO linkage */}
        <Panel className="xl:col-span-5">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">ISRO data linkage</h3>
                <Badge tone="info">Earth observation</Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Designed for India's operational EO ecosystem</p>
            </div>
            <Satellite size={17} className="text-cyan-300" />
          </div>
          <div className="divide-y divide-white/[0.05]">
            {isroSources.map((source) => {
              const Icon = source.icon;
              return (
                <div key={source.name} className="flex gap-3 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-400/[0.08] text-cyan-300">
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-200">{source.name}</span>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[8px] text-slate-500">
                        {source.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-[9.5px] leading-4 text-slate-500">{source.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="border-t border-white/[0.06] px-4 py-3 text-[9px] leading-4 text-slate-600">
            ResQ-AI is an independent hackathon prototype and is not affiliated with ISRO. Mission and
            sensor names are used to describe intended data interfaces.
          </div>
        </Panel>
      </div>

      {/* Footer cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="p-5">
          <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-400/80">
            <Activity size={12} /> System scope
          </div>
          <p className="mt-2 text-[10px] leading-5 text-slate-400">
            This demo uses 48 UAV detections, 24 building assessments, 5 priority zones, 4 shelters, 3
            hospitals, 6 road segments and 6 resource categories for a Chennai flood scenario.
          </p>
        </Panel>
        <Panel className="p-5">
          <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-orange-400/80">
            <Cloud size={12} /> Data disclaimer
          </div>
          <p className="mt-2 text-[10px] leading-5 text-slate-400">
            All coordinates, detections, casualties, resources and facility states are synthetic. The
            interface is intended for demonstration and evaluation only — not operational use.
          </p>
        </Panel>
        <Panel className="p-5">
          <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-400/80">
            <Users size={12} /> Users
          </div>
          <p className="mt-2 text-[10px] leading-5 text-slate-400">
            District Emergency Operations Centre, NDRF and fire/rescue teams, health officials, shelter
            coordinators and GIS analysts.
          </p>
        </Panel>
      </div>

      <Panel className="mt-4 flex flex-col items-center justify-between gap-3 px-5 py-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 text-ink-950">
            <Satellite size={17} />
          </div>
          <div>
            <div className="font-display text-sm font-semibold text-white">
              ResQ<span className="text-cyan-400">-AI</span>
            </div>
            <div className="text-[9px] text-slate-500">Agentic Disaster Assessment & Response System · v1.0.0</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[9px] text-slate-500">
          <Radio size={11} className="text-emerald-400" />
          Built for PromptWars × TechSpark · ISRO Disaster Management theme
          <Badge tone="orange">Demo data</Badge>
        </div>
      </Panel>
    </div>
  );
}
