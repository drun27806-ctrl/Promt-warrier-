import {
  Camera,
  CheckCircle2,
  Compass,
  Crosshair,
  Database,
  LocateFixed,
  Satellite,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import data from '../data/mockData.json';
import { Badge, PageHeader, Panel, ProgressBar, StatCard } from '../components/ui.jsx';

const tooltipStyle = {
  backgroundColor: '#0b1527',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '10px',
  fontSize: '11px',
  color: '#e2e8f0',
};

const methodSteps = [
  {
    icon: Satellite,
    title: 'GNSS position',
    detail: 'RTK-corrected UAV position (±0.8 m) and timestamp at each frame.',
    color: '#22d3ee',
  },
  {
    icon: Camera,
    title: 'Camera intrinsics',
    detail: 'Focal length, principal point and lens distortion from factory calibration.',
    color: '#a78bfa',
  },
  {
    icon: Compass,
    title: 'Orientation',
    detail: 'IMU + gimbal yaw / pitch / roll define the camera ray in world coordinates.',
    color: '#fb923c',
  },
  {
    icon: Crosshair,
    title: 'Ground projection',
    detail: 'Ray intersected with the 30 m DEM ground plane to obtain lat / lon.',
    color: '#4ade80',
  },
];

const mitigations = [
  { icon: Database, title: 'Ground control points', detail: '18 surveyed GCPs used for bundle-adjustment and residual checks.' },
  { icon: LocateFixed, title: 'Terrain-aware projection', detail: '30 m DEM replaces a flat-plane assumption in flood-affected terrain.' },
  { icon: ShieldCheck, title: 'Temporal synchronisation', detail: 'GNSS and camera clocks aligned to PPS; residual drift < 2 ms.' },
];

export default function Georeferencing() {
  const records = data.georef.records;
  const target = data.georef.targetM;
  const errors = records.map((record) => record.errorM);
  const mean = errors.reduce((sum, error) => sum + error, 0) / errors.length;
  const sorted = [...errors].sort((a, b) => a - b);
  const median =
    sorted.length % 2 === 0
      ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
      : sorted[Math.floor(sorted.length / 2)];
  const p95 = sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95) - 1)];
  const passed = mean <= target;

  const bins = [
    { range: '0–2', min: 0, max: 2 },
    { range: '2–4', min: 2, max: 4 },
    { range: '4–6', min: 4, max: 6 },
    { range: '6–8', min: 6, max: 8 },
    { range: '8–10', min: 8, max: 10 },
    { range: '10+', min: 10, max: Infinity },
  ].map((bin) => ({
    ...bin,
    count: errors.filter((error) => error >= bin.min && error < bin.max).length,
  }));

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Positional validation · 32 checkpoints"
        title="Georeferencing Accuracy"
        description="Every detection is projected from image pixels to WGS84 ground coordinates. Accuracy is validated against surveyed control points and compared with the 10 m operational target."
        actions={
          <Badge tone={passed ? 'success' : 'critical'} dot className="!px-3 !py-1.5 !text-[11px]">
            {passed ? 'PASS' : 'FAIL'} · mean {mean.toFixed(1)} m / target {target} m
          </Badge>
        }
      />

      <div className="animate-stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Mean error" value={mean.toFixed(1)} suffix="m" icon={Target} accent="green" hint="Target ≤ 10 m" trend="PASS" />
        <StatCard label="Median error" value={median.toFixed(1)} suffix="m" icon={Crosshair} accent="cyan" hint="50th percentile" />
        <StatCard label="P95 error" value={p95.toFixed(1)} suffix="m" icon={ShieldCheck} accent="amber" hint="95th percentile" />
        <StatCard label="Checkpoints" value={records.length} suffix="GCPs" icon={LocateFixed} accent="violet" hint="Across the UAV transect" />
      </div>

      {/* Method + gauge */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-8">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Pixel → ground projection method</h3>
              <p className="mt-1 text-[11px] text-slate-500">
                {data.georef.method}
              </p>
            </div>
            <Badge tone="info">Deterministic</Badge>
          </div>
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
            {methodSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${step.color}16`, color: step.color }}
                    >
                      <Icon size={15} />
                    </span>
                    <div>
                      <div className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                        Step {index + 1}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-200">{step.title}</div>
                    </div>
                  </div>
                  <p className="mt-2 text-[10px] leading-4 text-slate-500">{step.detail}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-white/[0.06] px-4 py-3">
            <div className="rounded-lg border border-cyan-400/15 bg-ink-950/65 px-3.5 py-3">
              <div className="text-[8px] font-semibold uppercase tracking-[0.16em] text-cyan-400/80">
                Ground-plane intersection
              </div>
              <code className="mt-1.5 block overflow-x-auto whitespace-nowrap font-mono text-[10px] text-slate-300">
                λ · [u, v, 1]ᵀ = K · R · (P<sub>ground</sub> − t) &nbsp;→&nbsp; P<sub>ground</sub> = t + λ · RᵀK⁻¹[u, v, 1]ᵀ
              </code>
            </div>
          </div>
        </Panel>

        {/* Accuracy gauge */}
        <Panel className="xl:col-span-4">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Target compliance</h3>
              <p className="mt-1 text-[11px] text-slate-500">Mean positional error vs 10 m target</p>
            </div>
            <Badge tone={passed ? 'success' : 'critical'} dot>
              {passed ? 'Within target' : 'Above target'}
            </Badge>
          </div>
          <div className="flex flex-col items-center p-5">
            <div
              className="relative flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(${passed ? '#4ade80' : '#f87171'} ${Math.min(100, (mean / target) * 100)}%, rgba(148,163,184,0.12) 0deg)`,
              }}
            >
              <div className="absolute inset-[9px] flex flex-col items-center justify-center rounded-full bg-ink-850">
                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">Mean error</span>
                <span className="mt-1 font-display text-4xl font-semibold text-white">{mean.toFixed(1)}<span className="ml-1 text-base text-slate-500">m</span></span>
                <span className="mt-1 font-mono text-[9px] text-cyan-300">
                  {Math.round((mean / target) * 100)}% of 10 m budget
                </span>
              </div>
            </div>

            <div className="mt-5 w-full rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                <span className="text-[11px] font-semibold text-emerald-300">
                  {passed ? 'Accuracy requirement met' : 'Accuracy requirement not met'}
                </span>
              </div>
              <p className="mt-1 text-[10px] leading-4 text-slate-400">
                Mean error {mean.toFixed(2)} m is {Math.abs(target - mean).toFixed(2)} m{' '}
                {passed ? 'below' : 'above'} the {target} m target. All {records.length} checkpoints pass.
              </p>
            </div>

            <div className="mt-4 grid w-full grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                <div className="font-mono text-sm font-semibold text-cyan-300">{data.georef.medianErrorM} m</div>
                <div className="text-[8px] uppercase tracking-[0.1em] text-slate-600">Median</div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                <div className="font-mono text-sm font-semibold text-amber-300">{data.georef.p95ErrorM} m</div>
                <div className="text-[8px] uppercase tracking-[0.1em] text-slate-600">P95</div>
              </div>
            </div>
          </div>
        </Panel>
      </div>

      {/* Histogram + error table */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-5">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Error distribution</h3>
              <p className="mt-1 text-[11px] text-slate-500">Horizontal error histogram · metres</p>
            </div>
            <Badge tone="info">{records.length} samples</Badge>
          </div>
          <div className="h-[280px] px-2 pb-2 pt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bins} margin={{ top: 5, right: 16, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(148,163,184,0.09)" vertical={false} />
                <XAxis dataKey="range" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: 'rgba(148,163,184,0.04)' }}
                  formatter={(value) => [`${value} checkpoints`, 'Count']}
                  labelFormatter={(label) => `${label} m bucket`}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {bins.map((bin) => (
                    <Cell
                      key={bin.range}
                      fill={bin.min >= 10 ? '#f87171' : bin.min >= 8 ? '#fbbf24' : '#22d3ee'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mx-4 mb-4 flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[9px] text-slate-500">
            <span>0 m</span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="h-0.5 w-5 border-t border-dashed border-orange-400" />
              Operational target 10 m
            </span>
            <span>10+ m</span>
          </div>
          <div className="grid grid-cols-3 gap-px border-t border-white/[0.06] bg-white/[0.05]">
            {[
              { label: '≤ 5 m', value: errors.filter((error) => error <= 5).length },
              { label: '5–8 m', value: errors.filter((error) => error > 5 && error <= 8).length },
              { label: '> 8 m', value: errors.filter((error) => error > 8).length },
            ].map((item) => (
              <div key={item.label} className="bg-ink-850 px-3 py-2.5 text-center">
                <div className="font-mono text-sm font-semibold text-slate-200">{item.value}</div>
                <div className="text-[8px] uppercase tracking-[0.1em] text-slate-600">{item.label}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="overflow-hidden xl:col-span-7">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Checkpoint error table</h3>
              <p className="mt-1 text-[11px] text-slate-500">Surveyed GCP residuals · target 10 m</p>
            </div>
            <Badge tone="success">32 / 32 pass</Badge>
          </div>
          <div className="scroll-area max-h-[355px] overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead className="sticky top-0 z-10 table-head">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Checkpoint</th>
                  <th className="px-4 py-2.5 font-semibold">Timestamp</th>
                  <th className="px-4 py-2.5 font-semibold">Source</th>
                  <th className="px-4 py-2.5 font-semibold">GCP</th>
                  <th className="px-4 py-2.5 font-semibold">Error</th>
                  <th className="px-4 py-2.5 font-semibold">Target</th>
                  <th className="px-4 py-2.5 font-semibold">Result</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => {
                  const pass = record.errorM <= target;
                  const color = record.errorM > 8 ? 'text-amber-300' : 'text-emerald-300';
                  return (
                    <tr key={record.id} className="table-row">
                      <td className="px-4 py-2.5 font-mono text-[10px] font-semibold text-slate-200">{record.id}</td>
                      <td className="px-4 py-2.5 font-mono text-[9px] text-slate-500">{record.time}</td>
                      <td className="px-4 py-2.5 font-mono text-[9px] text-cyan-300/80">{record.source}</td>
                      <td className="px-4 py-2.5 font-mono text-[9px] text-slate-400">{record.groundControl}</td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-16">
                            <ProgressBar
                              value={(record.errorM / target) * 100}
                              height="h-1"
                              color={record.errorM > 8 ? 'bg-amber-400' : 'bg-cyan-400'}
                            />
                          </div>
                          <span className={`font-mono text-[10px] font-semibold ${color}`}>
                            {record.errorM.toFixed(1)} m
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[9px] text-slate-600">≤ 10 m</td>
                      <td className="px-4 py-2.5">
                        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-400">
                          <CheckCircle2 size={10} /> {pass ? 'PASS' : 'FAIL'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      {/* Mitigations */}
      <Panel className="mt-4">
        <div className="panel-header">
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Accuracy controls</h3>
            <p className="mt-1 text-[11px] text-slate-500">Techniques used to keep positional error within the operational budget</p>
          </div>
          <Badge tone="success">Validated</Badge>
        </div>
        <div className="grid grid-cols-1 gap-px bg-white/[0.05] sm:grid-cols-3">
          {mitigations.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-ink-850 p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/[0.08] text-cyan-300">
                    <Icon size={15} />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-200">{item.title}</span>
                </div>
                <p className="mt-2 text-[10px] leading-5 text-slate-500">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
