import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CarFront,
  Droplets,
  Map,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import data from '../data/mockData.json';
import BeforeAfterMap from '../components/BeforeAfterMap.jsx';
import { Badge, PageHeader, Panel, ProgressBar, StatCard } from '../components/ui.jsx';

const tooltipStyle = {
  backgroundColor: '#0b1527',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '10px',
  fontSize: '11px',
  color: '#e2e8f0',
};

const damageMeta = {
  none: { label: 'None', tone: 'success', color: '#4ade80' },
  minor: { label: 'Minor', tone: 'warning', color: '#fbbf24' },
  major: { label: 'Major', tone: 'orange', color: '#fb923c' },
  destroyed: { label: 'Destroyed', tone: 'critical', color: '#f87171' },
};

const buildingFilters = ['all', 'destroyed', 'major', 'minor', 'none'];

export default function DamageAssessment() {
  const [buildingFilter, setBuildingFilter] = useState('all');

  const filteredBuildings = useMemo(
    () =>
      buildingFilter === 'all'
        ? data.buildings
        : data.buildings.filter((building) => building.damage === buildingFilter),
    [buildingFilter]
  );

  const averageInfrastructureImpact = Math.round(
    data.damageStats.infrastructure.reduce((sum, item) => sum + item.value, 0) /
      data.damageStats.infrastructure.length
  );

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Change detection · pre/post event analysis"
        title="Damage Assessment"
        description="Building-level damage classification from high-resolution optical and SAR imagery, with road and critical infrastructure impact. 24 structures assessed in the demo area."
        actions={
          <>
            <Link to="/map" className="btn-secondary">
              <Map size={15} /> View on map
            </Link>
            <Link to="/agents" className="btn-orange">
              <ShieldAlert size={15} /> Inspect AI evidence
            </Link>
          </>
        }
      />

      <div className="animate-stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Buildings damaged" value={data.summary.buildingsDamaged} suffix="/ 24" icon={Building2} accent="orange" hint="71% of assessed structures" />
        <StatCard label="Destroyed" value="6" suffix="buildings" icon={AlertTriangle} accent="red" hint="Structural inspection required" trend="+2" trendUp={false} />
        <StatCard label="Roads blocked" value="3" suffix="of 6" icon={CarFront} accent="amber" hint="5 access-aware routes generated" />
        <StatCard label="Infra impact" value={averageInfrastructureImpact} suffix="% avg" icon={Zap} accent="violet" hint="Power, water, telecom, sewer" />
      </div>

      {/* Before / after + summary */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="overflow-hidden xl:col-span-8">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">Before / after imagery</h3>
                <Badge tone="orange">Drag to compare</Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Optical baseline 25 Nov 2026 · post-event SAR fusion 29 Nov 2026
              </p>
            </div>
            <span className="font-mono text-[9px] text-slate-500">10 m GSD · RESQ-CHN-1129</span>
          </div>
          <div className="p-4">
            <BeforeAfterMap height={400} />
          </div>
        </Panel>

        <Panel className="xl:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Change summary</h3>
              <p className="mt-1 text-[11px] text-slate-500">Post-event minus baseline</p>
            </div>
            <Badge tone="critical">Severe</Badge>
          </div>
          <div className="space-y-4 p-4">
            {data.damageStats.beforeAfter.map((item) => {
              const delta = item.after - item.before;
              return (
                <div key={item.metric}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] text-slate-300">{item.metric}</span>
                    <span className={`font-mono text-[10px] font-semibold ${delta > 0 ? 'text-orange-300' : 'text-emerald-300'}`}>
                      {delta > 0 ? '+' : ''}
                      {delta} pp
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 text-right font-mono text-[9px] text-slate-600">{item.before}%</span>
                    <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="absolute inset-y-0 left-0 rounded-full bg-slate-500/40" style={{ width: `${item.before}%` }} />
                      <div
                        className={`absolute inset-y-0 left-0 rounded-full ${delta > 0 ? 'bg-orange-400' : 'bg-cyan-400'}`}
                        style={{ width: `${item.after}%` }}
                      />
                    </div>
                    <span className="w-10 font-mono text-[9px] text-slate-400">{item.after}%</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mx-4 mb-4 rounded-xl border border-red-400/15 bg-red-400/[0.05] p-3">
            <div className="flex items-start gap-2">
              <Droplets size={14} className="mt-0.5 shrink-0 text-cyan-400" />
              <p className="text-[10px] leading-4 text-slate-400">
                Water extent increased from <span className="font-semibold text-cyan-300">8% to 57%</span> of
                the assessed footprint. 6 structures are classified destroyed.
              </p>
            </div>
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Building classes */}
        <Panel className="lg:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Building damage classes</h3>
              <p className="mt-1 text-[11px] text-slate-500">24 structures · AI classification</p>
            </div>
            <Badge tone="info">94% conf.</Badge>
          </div>
          <div className="h-[250px] px-2 pb-2 pt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.damageStats.buildingClasses} margin={{ top: 5, right: 16, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(148,163,184,0.09)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(148,163,184,0.04)' }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={42}>
                  {data.damageStats.buildingClasses.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Land cover change */}
        <Panel className="lg:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Land-cover change</h3>
              <p className="mt-1 text-[11px] text-slate-500">Percent of assessed area</p>
            </div>
            <Badge tone="orange">Before vs after</Badge>
          </div>
          <div className="h-[250px] px-2 pb-2 pt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.damageStats.beforeAfter} margin={{ top: 5, right: 14, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(148,163,184,0.09)" vertical={false} />
                <XAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} interval={0} />
                <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(148,163,184,0.04)' }} />
                <Legend wrapperStyle={{ fontSize: 9, color: '#94a3b8' }} iconType="circle" iconSize={6} />
                <Bar dataKey="before" name="Before" fill="#475569" radius={[4, 4, 0, 0]} maxBarSize={16} />
                <Bar dataKey="after" name="After" fill="#fb923c" radius={[4, 4, 0, 0]} maxBarSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Infrastructure */}
        <Panel className="lg:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Infrastructure impact</h3>
              <p className="mt-1 text-[11px] text-slate-500">Estimated service disruption</p>
            </div>
            <Badge tone="warning">Cascading risk</Badge>
          </div>
          <div className="space-y-4 p-4">
            {data.damageStats.infrastructure.map((item) => (
              <div key={item.name}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] text-slate-300">{item.name}</span>
                  <span className="font-mono text-[10px] font-semibold text-orange-300">{item.value}%</span>
                </div>
                <ProgressBar
                  value={item.value}
                  height="h-1.5"
                  color={item.value > 75 ? 'bg-red-400' : item.value > 55 ? 'bg-orange-400' : 'bg-amber-400'}
                />
              </div>
            ))}
          </div>
          <div className="border-t border-white/[0.06] px-4 py-3 text-[9px] text-slate-500">
            <span className="text-orange-300">Sewerage</span> is the highest cascading risk due to
            standing water and pump station outages.
          </div>
        </Panel>
      </div>

      {/* Buildings register */}
      <Panel className="mt-4 overflow-hidden">
        <div className="panel-header flex-col gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-semibold text-white">Building damage register</h3>
              <Badge tone="orange">{data.summary.buildingsDamaged} damaged</Badge>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Classified from pre/post imagery and UAV roof inspection
            </p>
          </div>
          <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-white/[0.025] p-0.5">
            {buildingFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setBuildingFilter(filter)}
                className={`rounded-md px-2.5 py-1.5 text-[10px] font-semibold capitalize transition ${
                  buildingFilter === filter ? 'bg-orange-400/15 text-orange-300' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="scroll-area max-h-[380px] overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="sticky top-0 z-10 table-head">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Structure</th>
                <th className="px-4 py-2.5 font-semibold">Type</th>
                <th className="px-4 py-2.5 font-semibold">Zone</th>
                <th className="px-4 py-2.5 font-semibold">Damage</th>
                <th className="px-4 py-2.5 font-semibold">Flood depth</th>
                <th className="px-4 py-2.5 font-semibold">Occupancy</th>
                <th className="px-4 py-2.5 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {filteredBuildings.map((building) => {
                const meta = damageMeta[building.damage];
                return (
                  <tr key={building.id} className="table-row">
                    <td className="px-4 py-2.5">
                      <div className="text-[11px] font-medium text-slate-200">{building.name}</div>
                      <div className="font-mono text-[8px] text-slate-600">{building.id}</div>
                    </td>
                    <td className="px-4 py-2.5 text-[10px] text-slate-400">{building.type}</td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-cyan-300/80">{building.zone}</td>
                    <td className="px-4 py-2.5">
                      <Badge tone={meta.tone}>{meta.label}</Badge>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`font-mono text-[10px] ${building.floodDepthM >= 1.5 ? 'text-red-300' : 'text-slate-300'}`}>
                        {building.floodDepthM.toFixed(1)} m
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-slate-400">{building.occupancy}</td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-12">
                          <ProgressBar value={building.confidence * 100} height="h-1" color="bg-violet-400" />
                        </div>
                        <span className="font-mono text-[9px] text-slate-400">
                          {(building.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Roads */}
      <Panel className="mt-4 overflow-hidden">
        <div className="panel-header">
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Road & infrastructure access</h3>
            <p className="mt-1 text-[11px] text-slate-500">Field-verified with civic and NDRF reports</p>
          </div>
          <Link to="/response" className="flex items-center gap-1.5 text-[11px] font-semibold text-orange-300 hover:text-orange-200">
            View route plan <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-px bg-white/[0.05] sm:grid-cols-2 lg:grid-cols-3">
          {data.roads.map((road) => (
            <div key={road.id} className="bg-ink-850 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-slate-200">{road.name}</div>
                  <div className="mt-0.5 font-mono text-[9px] text-slate-600">
                    {road.id} · {road.zone}
                  </div>
                </div>
                <Badge tone={road.status === 'blocked' ? 'critical' : 'success'}>{road.status}</Badge>
              </div>
              <div className="mt-3 flex items-center justify-between text-[9px] text-slate-500">
                <span>Water depth</span>
                <span className={`font-mono font-semibold ${road.depthM > 0.8 ? 'text-red-300' : 'text-emerald-300'}`}>
                  {road.depthM.toFixed(1)} m
                </span>
              </div>
              <ProgressBar
                value={Math.min(100, road.depthM * 50)}
                height="h-1"
                color={road.status === 'blocked' ? 'bg-red-400' : 'bg-emerald-400'}
              />
              <p className="mt-2.5 line-clamp-2 text-[9px] leading-4 text-slate-500">{road.reason}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
