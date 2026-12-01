import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Ambulance,
  CheckCircle2,
  Clock,
  Droplets,
  LifeBuoy,
  Map,
  MapPin,
  Navigation,
  Package,
  Route as RouteIcon,
  ShieldCheck,
  Stethoscope,
  Truck,
  Users,
} from 'lucide-react';
import data from '../data/mockData.json';
import DisasterMap from '../components/DisasterMap.jsx';
import { Badge, PageHeader, Panel, ProgressBar, RiskRing, StatCard } from '../components/ui.jsx';

const zoneColors = ['#f87171', '#fb923c', '#fbbf24', '#22d3ee', '#4ade80'];

const factorMeta = [
  { key: 'life', label: 'Human life', color: 'bg-red-400', weight: '45%' },
  { key: 'damage', label: 'Damage severity', color: 'bg-orange-400', weight: '25%' },
  { key: 'access', label: 'Access constraint', color: 'bg-amber-400', weight: '20%' },
  { key: 'exposure', label: 'Exposure', color: 'bg-cyan-400', weight: '10%' },
];

const resourceIcons = {
  'Rescue boats': LifeBuoy,
  'Medical teams': Stethoscope,
  Ambulances: Ambulance,
  'NDRF teams': ShieldCheck,
  'Relief kits': Package,
  'Water tankers': Droplets,
};

const statusTone = {
  'en route': 'warning',
  'on scene': 'success',
  staged: 'neutral',
};

const mapLayers = {
  detections: false,
  flood: true,
  buildings: false,
  roads: true,
  hospitals: true,
  shelters: true,
  zones: true,
  routes: true,
};

export default function ResponsePlan() {
  const [selectedId, setSelectedId] = useState(data.priorityZones[0].id);
  const [approved, setApproved] = useState(false);

  const selected = data.priorityZones.find((zone) => zone.id === selectedId) || data.priorityZones[0];
  const selectedAssignments = data.assignments.filter((assignment) => assignment.zone === selected.id);
  const totalEta = data.routes.reduce((sum, route) => sum + route.etaMin, 0);
  const averageEta = Math.round(totalEta / data.routes.length);

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Explainable tasking · human-in-the-loop"
        title="Response Plan"
        description="Priority zones ranked by risk, with transparent reasoning, resource assignments and access-aware routes. Recommendations are generated from the latest agent pipeline run."
        actions={
          <>
            <Link to="/map" className="btn-secondary">
              <Map size={15} /> View routes
            </Link>
            <button
              type="button"
              onClick={() => setApproved(true)}
              disabled={approved}
              className={approved ? 'btn-secondary border-emerald-400/25 text-emerald-300' : 'btn-primary'}
            >
              {approved ? <CheckCircle2 size={15} /> : <ShieldCheck size={15} />}
              {approved ? 'Tasking approved' : 'Approve tasking'}
            </button>
          </>
        }
      />

      {approved ? (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-[11px] text-emerald-300">
          <CheckCircle2 size={15} />
          Demo tasking dispatched to 5 teams. This action is simulated and does not contact emergency services.
        </div>
      ) : null}

      <div className="animate-stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Priority zones" value={data.priorityZones.length} suffix="ranked" icon={AlertTriangle} accent="red" hint="1 critical · 2 high" />
        <StatCard label="Boats available" value="7" suffix="of 12" icon={LifeBuoy} accent="cyan" hint="3 allocated in this plan" />
        <StatCard label="Medical teams" value="4" suffix="available" icon={Stethoscope} accent="green" hint="2 assigned to priority zones" />
        <StatCard label="Mean route ETA" value={averageEta} suffix="min" icon={Clock} accent="orange" hint="Access-aware travel time" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Ranking */}
        <Panel className="xl:col-span-7">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">Ranked priority zones</h3>
                <Badge tone="critical">Risk-weighted</Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Click a zone to inspect its explanation</p>
            </div>
            <span className="font-mono text-[9px] text-slate-500">SCORE / 100</span>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {data.priorityZones.map((zone, index) => {
              const isSelected = zone.id === selectedId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedId(zone.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                    isSelected ? 'bg-cyan-400/[0.05]' : 'hover:bg-white/[0.025]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold ${
                      index === 0 ? 'bg-red-400/15 text-red-300' : 'bg-white/[0.05] text-slate-500'
                    }`}
                  >
                    {zone.rank}
                  </span>
                  <RiskRing score={zone.riskScore} size={50} color={zoneColors[index]} label="risk" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-semibold text-white">{zone.name}</span>
                      <span className="font-mono text-[9px] text-slate-500">{zone.id}</span>
                      {zone.rank === 1 ? <Badge tone="critical">Priority 1</Badge> : null}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-slate-500">
                      <span className="flex items-center gap-1"><Users size={9} className="text-red-300" /> {zone.people} people</span>
                      <span>{zone.buildingsFloodedPct}% buildings flooded</span>
                      <span className="font-mono">{zone.floodDepthM} m depth</span>
                      <span className="flex items-center gap-1 text-orange-300"><Navigation size={9} /> {zone.route}</span>
                    </div>
                  </div>
                  <span className={`font-mono text-[16px] font-semibold ${isSelected ? 'text-cyan-300' : 'text-slate-500'}`}>
                    {zone.riskScore}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/[0.06] p-4">
            <div className="rounded-xl border border-orange-400/20 bg-orange-400/[0.045] p-4">
              <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-orange-300">
                <RouteIcon size={12} /> Why this rank
              </div>
              <p className="mt-2 text-[12px] leading-6 text-slate-200">{selected.recommendation}</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
              {factorMeta.map((factor) => {
                const value = selected.factors[factor.key];
                return (
                  <div key={factor.key}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <span className={`h-1.5 w-1.5 rounded-full ${factor.color}`} />
                        {factor.label}
                        <span className="text-[8px] text-slate-600">({factor.weight})</span>
                      </span>
                      <span className="font-mono text-[9px] font-semibold text-slate-300">{value} pts</span>
                    </div>
                    <ProgressBar value={(value / 50) * 100} height="h-1" color={factor.color} />
                  </div>
                );
              })}
            </div>

            {selectedAssignments.length ? (
              <div className="mt-4 border-t border-white/[0.06] pt-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Assigned tasking
                  </span>
                  <span className="font-mono text-[9px] text-orange-300">
                    {selectedAssignments[0].route} · ETA {selectedAssignments[0].etaMin} min
                  </span>
                </div>
                <div className="space-y-1.5">
                  {selectedAssignments.map((assignment) => (
                    <div key={assignment.team} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span className="text-[10px] font-medium text-slate-200">{assignment.team}</span>
                        <span className="text-[9px] text-slate-500">· {assignment.asset}</span>
                      </div>
                      <Badge tone={statusTone[assignment.status] || 'neutral'}>{assignment.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </Panel>

        {/* Access map */}
        <Panel className="overflow-hidden xl:col-span-5">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Access-aware routes</h3>
              <p className="mt-1 text-[11px] text-slate-500">Blocked roads avoided · ETA validated</p>
            </div>
            <Badge tone="orange" dot>
              {data.routes.length} routes
            </Badge>
          </div>
          <div className="p-3">
            <DisasterMap layers={mapLayers} height={318} compact className="rounded-xl" />
          </div>
          <div className="divide-y divide-white/[0.05] border-t border-white/[0.06]">
            {data.routes.map((route) => (
              <div key={route.id} className="flex items-center gap-3 px-4 py-2.5">
                <span className={`h-1.5 w-1.5 rounded-full ${route.status === 'recommended' ? 'bg-orange-400' : route.status === 'active' ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[10px] font-medium text-slate-200">{route.name}</div>
                  <div className="font-mono text-[8px] text-slate-600">
                    {route.id} · {route.distanceKm} km
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] font-semibold text-cyan-300">{route.etaMin} min</div>
                  <div className="text-[8px] capitalize text-slate-600">{route.status}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Resources */}
        <Panel className="xl:col-span-5">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Available resources</h3>
              <p className="mt-1 text-[11px] text-slate-500">State captured 07:42 IST · demo</p>
            </div>
            <Badge tone="info">Live inventory</Badge>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {data.resources.map((resource) => {
              const Icon = resourceIcons[resource.category] || Package;
              return (
                <div key={resource.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/[0.08] text-cyan-300">
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-slate-200">{resource.category}</span>
                      <span className="font-mono text-[10px] text-slate-300">
                        {resource.available}
                        <span className="text-slate-600"> / {resource.total} {resource.unit}</span>
                      </span>
                    </div>
                    <div className="mt-1.5">
                      <ProgressBar
                        value={(resource.available / resource.total) * 100}
                        height="h-1"
                        color={resource.available / resource.total < 0.4 ? 'bg-orange-400' : 'bg-cyan-400'}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="border-t border-white/[0.06] px-4 py-3 text-[9px] leading-4 text-slate-500">
            <span className="text-amber-300">Constraint:</span> 5 boats are deployed and 2 medical teams are
            committed. Remaining units are held for contingency.
          </div>
        </Panel>

        {/* Assignments */}
        <Panel className="overflow-hidden xl:col-span-7">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">Team assignments</h3>
                <Badge tone="success">{data.assignments.length} active</Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Assets, destinations, routes and ETA generated by the Response Planning Agent
              </p>
            </div>
            <Truck size={16} className="text-slate-500" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="table-head">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Team</th>
                  <th className="px-4 py-2.5 font-semibold">Asset</th>
                  <th className="px-4 py-2.5 font-semibold">Zone</th>
                  <th className="px-4 py-2.5 font-semibold">Route</th>
                  <th className="px-4 py-2.5 font-semibold">ETA</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.assignments.map((assignment) => (
                  <tr key={assignment.team} className="table-row">
                    <td className="px-4 py-3">
                      <div className="text-[11px] font-medium text-slate-200">{assignment.team}</div>
                      <div className="font-mono text-[8px] text-slate-600">{assignment.personnel} personnel</div>
                    </td>
                    <td className="px-4 py-3 text-[10px] text-slate-400">{assignment.asset}</td>
                    <td className="px-4 py-3 font-mono text-[10px] text-cyan-300/80">{assignment.zone}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-orange-300">
                        <MapPin size={10} /> {assignment.route}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[10px] font-semibold text-slate-300">{assignment.etaMin} min</td>
                    <td className="px-4 py-3">
                      <Badge tone={statusTone[assignment.status] || 'neutral'}>{assignment.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/[0.06] px-4 py-3 text-[9px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-1.5">
              <Navigation size={11} className="text-orange-400" /> Route B is recommended for the highest-risk zone.
            </span>
            <span className="font-mono">PLAN · RESP-07 · DEMO</span>
          </div>
        </Panel>
      </div>
    </div>
  );
}
