import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  Building2,
  Car,
  CheckCircle2,
  Crosshair,
  Map,
  Route as RouteIcon,
  Siren,
  Users,
  Waves,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import data from '../data/mockData.json';
import DisasterMap from '../components/DisasterMap.jsx';
import { Badge, PageHeader, Panel, ProgressBar, RiskRing, StatCard } from '../components/ui.jsx';

const tooltipStyle = {
  backgroundColor: '#0b1527',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '10px',
  fontSize: '11px',
  color: '#e2e8f0',
};

const alertStyles = {
  critical: { tone: 'critical', icon: Siren, color: 'text-red-400', bg: 'bg-red-400/10' },
  warning: { tone: 'warning', icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  info: { tone: 'info', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
};

const zoneColors = ['#f87171', '#fb923c', '#fbbf24', '#22d3ee', '#4ade80'];

export default function Dashboard() {
  const classCounts = ['person', 'vehicle', 'building'].map((className) => ({
    name: className,
    value: data.detections.filter((detection) => detection.class === className).length,
    color: className === 'person' ? '#f87171' : className === 'vehicle' ? '#fbbf24' : '#a78bfa',
  }));

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Common operating picture · 29 NOV 2026"
        title="Chennai Flood — Situation Overview"
        description="Satellite SAR, UAV imagery and geospatial data fused into one actionable picture. All values are simulated demo data for the Adyar–Velachery flood scenario."
        actions={
          <>
            <Link to="/map" className="btn-secondary">
              <Map size={15} /> Open map
            </Link>
            <Link to="/agents" className="btn-primary">
              <Bot size={15} /> Run analysis
            </Link>
          </>
        }
      />

      {/* Headline metrics */}
      <div className="animate-stagger grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="People detected"
          value={data.summary.peopleDetected}
          suffix="tracks"
          icon={Users}
          accent="red"
          hint="14 in priority Zone 3"
          trend="+5 in 2 h"
          trendUp={false}
        />
        <StatCard
          label="Vehicles detected"
          value={data.summary.vehiclesDetected}
          suffix="tracks"
          icon={Car}
          accent="amber"
          hint="3 stranded / submerged"
          trend="+2"
          trendUp={false}
        />
        <StatCard
          label="Buildings damaged"
          value={data.summary.buildingsDamaged}
          suffix={`/ ${data.summary.buildingsAssessed}`}
          icon={Building2}
          accent="orange"
          hint="6 destroyed · 7 major"
          trend="+4"
          trendUp={false}
        />
        <StatCard
          label="Flooded area"
          value={data.summary.floodedAreaKm2}
          suffix="km²"
          icon={Waves}
          accent="cyan"
          hint="SAR extent at 06:18 IST"
          trend="+2.1 km²"
          trendUp={false}
        />
        <StatCard
          label="Priority zones"
          value={data.summary.priorityZones}
          suffix="active"
          icon={Siren}
          accent="violet"
          hint="1 critical · 2 high"
          trend="Ranked"
        />
        <StatCard
          label="Mean geo-error"
          value={data.summary.meanGeorefErrorM}
          suffix="m"
          icon={Crosshair}
          accent="green"
          hint="Target ≤ 10 m · PASS"
          trend="94% within target"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Main situational map */}
        <Panel className="overflow-hidden xl:col-span-8">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">Live situational map</h3>
                <Badge tone="info" dot>
                  Fused
                </Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Velachery · Perungudi · Pallikaranai · Adyar corridor
              </p>
            </div>
            <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.12em] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" /> People
              </span>
              <span className="hidden items-center gap-1.5 sm:flex">
                <span className="h-2 w-2 rounded-full bg-amber-400" /> Vehicles
              </span>
              <span className="hidden items-center gap-1.5 sm:flex">
                <span className="h-2 w-2 rounded-full bg-sky-400" /> Flood
              </span>
            </div>
          </div>
          <DisasterMap height={390} compact />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] px-5 py-3 text-[10px] text-slate-500">
            <span className="font-mono">
              {data.meta.satellitePass} · {data.meta.uavFlight}
            </span>
            <span>
              Data confidence <span className="font-mono text-cyan-300">{Math.round(data.summary.confidence * 100)}%</span>
            </span>
          </div>
        </Panel>

        {/* Priority queue */}
        <Panel className="xl:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Priority queue</h3>
              <p className="mt-1 text-[11px] text-slate-500">Human-life weighted risk ranking</p>
            </div>
            <Badge tone="critical">{data.priorityZones.length} zones</Badge>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {data.priorityZones.map((zone, index) => (
              <div key={zone.id} className="flex items-center gap-3 px-4 py-3 transition hover:bg-white/[0.02]">
                <RiskRing
                  score={zone.riskScore}
                  size={54}
                  color={zoneColors[index]}
                  label={`#${zone.rank}`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-slate-500">{zone.id}</span>
                    <span className="truncate text-[12px] font-semibold text-white">{zone.name}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1 text-red-300">
                      <Users size={10} /> {zone.people}
                    </span>
                    <span>·</span>
                    <span>{zone.buildingsFloodedPct}% flooded</span>
                    <span>·</span>
                    <span className="font-mono">{zone.floodDepthM} m</span>
                  </div>
                  <div className="mt-1.5">
                    <ProgressBar
                      value={zone.riskScore}
                      height="h-1"
                      color={index === 0 ? 'bg-red-400' : index === 1 ? 'bg-orange-400' : 'bg-amber-400'}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/response"
            className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3 text-[11px] font-semibold text-cyan-300 transition hover:bg-cyan-400/[0.05]"
          >
            View explainable response plan
            <ArrowRight size={14} />
          </Link>
        </Panel>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Flood progression chart */}
        <Panel className="lg:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Flood progression</h3>
              <p className="mt-1 text-[11px] text-slate-500">Extent km² · last 15 hours</p>
            </div>
            <Badge tone="warning">Rising</Badge>
          </div>
          <div className="h-[196px] px-2 pb-2 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.floodTimeline} margin={{ top: 5, right: 12, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="floodFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.34} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.09)" vertical={false} />
                <XAxis
                  dataKey="time"
                  tick={{ fill: '#64748b', fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  labelStyle={{ color: '#94a3b8' }}
                  formatter={(value) => [`${value} km²`, 'Flood extent']}
                />
                <Area
                  type="monotone"
                  dataKey="extent"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  fill="url(#floodFill)"
                  dot={{ r: 2, fill: '#22d3ee', strokeWidth: 0 }}
                  activeDot={{ r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Damage donut */}
        <Panel className="lg:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Building damage</h3>
              <p className="mt-1 text-[11px] text-slate-500">24 structures assessed by AI</p>
            </div>
            <Badge tone="orange">Change detection</Badge>
          </div>
          <div className="flex items-center gap-2 p-4">
            <div className="relative h-[170px] w-[170px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.damageStats.buildingClasses}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={74}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {data.damageStats.buildingClasses.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-semibold text-white">
                  {data.summary.buildingsDamaged}
                </span>
                <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  damaged
                </span>
              </div>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              {data.damageStats.buildingClasses.map((entry) => (
                <div key={entry.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: entry.color }} />
                    {entry.name}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-200">{entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        {/* Alerts */}
        <Panel className="lg:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Incident feed</h3>
              <p className="mt-1 text-[11px] text-slate-500">Auto-generated by agents</p>
            </div>
            <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live
            </span>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {data.alerts.map((alert) => {
              const style = alertStyles[alert.severity] || alertStyles.info;
              const Icon = style.icon;
              return (
                <div key={alert.id} className="flex gap-3 px-4 py-2.5">
                  <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${style.bg}`}>
                    <Icon size={13} className={style.color} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[11px] font-semibold text-slate-200">{alert.title}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-500">{alert.detail}</p>
                  </div>
                  <span className="ml-auto shrink-0 font-mono text-[8px] text-slate-600">{alert.time}</span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      {/* Agent pipeline strip */}
      <Panel className="mt-4 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-white/[0.06] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
              <Bot size={15} />
            </span>
            <div>
              <h3 className="text-[12px] font-semibold text-white">Agent pipeline status</h3>
              <p className="text-[10px] text-slate-500">Last full analysis · 07:38 IST · 4.79 s</p>
            </div>
          </div>
          <Link to="/agents" className="flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300 hover:text-cyan-200">
            Inspect reasoning <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-2 divide-y divide-white/[0.04] sm:grid-cols-3 sm:divide-y-0 lg:grid-cols-6 lg:divide-x">
          {data.agents.map((agent) => (
            <div key={agent.id} className="flex items-center gap-2.5 px-4 py-3">
              <span className="h-6 w-1 rounded-full" style={{ backgroundColor: agent.color }} />
              <div className="min-w-0">
                <div className="truncate text-[10px] font-semibold text-slate-200">{agent.short} agent</div>
                <div className="mt-0.5 flex items-center gap-1 text-[9px] text-emerald-400">
                  <CheckCircle2 size={9} /> {(agent.runtimeMs / 1000).toFixed(2)} s
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2 text-[10px] text-slate-500">
          <RouteIcon size={13} className="text-orange-400" />
          Route B recommended for priority Zone 3 · ETA 18 min
        </div>
        <Link to="/response" className="text-[10px] font-semibold text-orange-300 hover:text-orange-200">
          Details →
        </Link>
      </div>
    </div>
  );
}
