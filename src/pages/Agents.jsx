import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Database,
  Eye,
  FileText,
  Loader2,
  Map,
  Play,
  Route as RouteIcon,
  Sparkles,
  Target,
  Terminal,
} from 'lucide-react';
import data from '../data/mockData.json';
import { Badge, PageHeader, Panel, ProgressBar } from '../components/ui.jsx';

const agentIcons = {
  image: Eye,
  damage: Building2,
  spatial: Map,
  prioritisation: Target,
  response: RouteIcon,
  report: FileText,
};

const statusMeta = {
  done: { label: 'Complete', tone: 'success' },
  running: { label: 'Running', tone: 'warning' },
  pending: { label: 'Queued', tone: 'neutral' },
};

const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export default function Agents() {
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(data.agents.map((agent) => [agent.id, 'done']))
  );
  const [activeId, setActiveId] = useState(data.agents[0].id);
  const [running, setRunning] = useState(false);
  const [runCount, setRunCount] = useState(1);
  const aliveRef = useRef(true);

  useEffect(() => {
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const activeAgent = useMemo(
    () => data.agents.find((agent) => agent.id === activeId) || data.agents[0],
    [activeId]
  );

  const completedCount = Object.values(statuses).filter((status) => status === 'done').length;
  const progress = (completedCount / data.agents.length) * 100;
  const ActiveIcon = agentIcons[activeAgent.id] || BrainCircuit;
  const activeIndex = data.agents.findIndex((agent) => agent.id === activeAgent.id);
  const activeConfidence = (0.94 + activeIndex * 0.006).toFixed(2);

  const runAnalysis = async () => {
    if (running) return;
    aliveRef.current = true;
    setRunning(true);
    setStatuses(Object.fromEntries(data.agents.map((agent) => [agent.id, 'pending'])));

    for (const agent of data.agents) {
      if (!aliveRef.current) return;
      setActiveId(agent.id);
      setStatuses((previous) => ({ ...previous, [agent.id]: 'running' }));
      await sleep(Math.max(650, agent.runtimeMs * 0.5));
      if (!aliveRef.current) return;
      setStatuses((previous) => ({ ...previous, [agent.id]: 'done' }));
    }

    if (!aliveRef.current) return;
    setRunning(false);
    setRunCount((previous) => previous + 1);
    setActiveId('report');
  };

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Agentic orchestration · sequential reasoning"
        title="AI Agents"
        description="Six specialised agents transform raw satellite and UAV observations into an explainable, ranked response plan. Click any agent to inspect its inputs, outputs and decision log."
        actions={
          <>
            <span className="chip">
              <Clock size={12} /> Last run 4.79 s
            </span>
            <button
              type="button"
              onClick={runAnalysis}
              disabled={running}
              className="btn-primary min-w-[140px]"
            >
              {running ? <Loader2 size={15} className="animate-spin" /> : <Play size={15} />}
              {running ? 'Agents running…' : 'Run analysis'}
            </button>
          </>
        }
      />

      {/* Pipeline flow */}
      <Panel className="overflow-hidden">
        <div className="panel-header flex-col gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-semibold text-white">Agentic pipeline</h3>
              <Badge tone={running ? 'warning' : 'success'} dot>
                {running ? 'Analysis in progress' : `Run ${String(runCount).padStart(2, '0')} complete`}
              </Badge>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Satellite + UAV observation → verifiable response decision
            </p>
          </div>
          <div className="w-full sm:w-56">
            <div className="mb-1.5 flex items-center justify-between text-[9px] text-slate-500">
              <span>Pipeline progress</span>
              <span className="font-mono">{completedCount}/{data.agents.length}</span>
            </div>
            <ProgressBar value={progress} height="h-1" color={running ? 'bg-orange-400' : 'bg-emerald-400'} />
          </div>
        </div>

        <div className="relative p-4">
          <div className="pointer-events-none absolute inset-x-8 top-[70px] hidden h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent xl:block" />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
            {data.agents.map((agent, index) => {
              const Icon = agentIcons[agent.id] || BrainCircuit;
              const status = statuses[agent.id];
              const meta = statusMeta[status];
              const isActive = activeId === agent.id;
              const isDone = status === 'done';
              const isRunning = status === 'running';

              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setActiveId(agent.id)}
                  className={`group relative rounded-xl border p-3 text-left transition duration-300 ${
                    isActive
                      ? 'border-cyan-400/40 bg-cyan-400/[0.06] shadow-glow'
                      : 'border-white/[0.07] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.035]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${isRunning ? 'animate-pulse' : ''}`}
                      style={{ backgroundColor: `${agent.color}16`, color: agent.color }}
                    >
                      {isRunning ? <Loader2 size={15} className="animate-spin" /> : <Icon size={15} />}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="font-mono text-[8px] text-slate-600">{String(index + 1).padStart(2, '0')}</span>
                      {isDone ? (
                        <Check size={11} className="text-emerald-400" />
                      ) : isRunning ? (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full border border-slate-600" />
                      )}
                    </span>
                  </div>
                  <div className="mt-2.5 text-[10.5px] font-semibold leading-4 text-slate-200">{agent.name}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className={`text-[8px] font-semibold uppercase tracking-[0.1em] ${isRunning ? 'text-orange-300' : isDone ? 'text-emerald-400/80' : 'text-slate-600'}`}>
                      {meta.label}
                    </span>
                    <span className="font-mono text-[8px] text-slate-600">{(agent.runtimeMs / 1000).toFixed(2)}s</span>
                  </div>
                  {index < data.agents.length - 1 ? (
                    <ChevronRight
                      size={12}
                      className="absolute -right-[9px] top-1/2 z-10 hidden -translate-y-1/2 text-slate-600 xl:block"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/[0.06] px-4 py-3 text-[9px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2">
            <Database size={11} className="text-cyan-400" />
            Sources: RISAT-2B SAR · UAV-07 RGB · OSM road graph · 30 m DEM · shelter register
          </span>
          <span className="font-mono">
            {running ? 'INFERENCE ACTIVE' : 'PIPELINE IDLE · READY'}
          </span>
        </div>
      </Panel>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Selected agent */}
        <Panel className="xl:col-span-5">
          <div className="panel-header">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${activeAgent.color}16`, color: activeAgent.color }}
              >
                <ActiveIcon size={19} />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-white">{activeAgent.name}</h3>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500">
                  Agent {String(data.agents.findIndex((agent) => agent.id === activeAgent.id) + 1).padStart(2, '0')} · {activeAgent.short}
                </p>
              </div>
            </div>
            <Badge tone={statusMeta[statuses[activeAgent.id]].tone} dot>
              {statusMeta[statuses[activeAgent.id]].label}
            </Badge>
          </div>

          <div className="space-y-3 p-4">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                <Database size={11} className="text-cyan-400" /> Input
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-300">{activeAgent.input}</p>
            </div>

            <div className="flex justify-center">
              <ArrowDown size={14} className="text-slate-600" />
            </div>

            <div
              className="rounded-xl border p-3.5"
              style={{ borderColor: `${activeAgent.color}30`, backgroundColor: `${activeAgent.color}0c` }}
            >
              <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em]" style={{ color: activeAgent.color }}>
                <Sparkles size={11} /> Output
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-200">{activeAgent.output}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                <div className="font-mono text-sm font-semibold text-white">
                  {(activeAgent.runtimeMs / 1000).toFixed(2)}
                </div>
                <div className="mt-0.5 text-[8px] uppercase tracking-[0.1em] text-slate-600">Seconds</div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                <div className="font-mono text-sm font-semibold text-emerald-300">{activeConfidence}</div>
                <div className="mt-0.5 text-[8px] uppercase tracking-[0.1em] text-slate-600">Confidence</div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                <div className="font-mono text-sm font-semibold text-cyan-300">GPU</div>
                <div className="mt-0.5 text-[8px] uppercase tracking-[0.1em] text-slate-600">Runtime</div>
              </div>
            </div>
          </div>
        </Panel>

        {/* Reasoning log */}
        <Panel className="overflow-hidden xl:col-span-7">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Reasoning log</h3>
              <p className="mt-1 text-[11px] text-slate-500">
                Auditable chain of evidence for {activeAgent.name}
              </p>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-[9px] text-slate-500">
              <Terminal size={11} /> REASONING_TRACE
            </span>
          </div>

          <div className="p-4">
            <ol className="relative space-y-3 border-l border-white/[0.08] pl-5">
              {activeAgent.reasoning.map((step, index) => (
                <li key={step} className="relative">
                  <span
                    className="absolute -left-[26px] top-0.5 flex h-3 w-3 items-center justify-center rounded-full border bg-ink-900"
                    style={{ borderColor: activeAgent.color }}
                  >
                    <span className="h-1 w-1 rounded-full" style={{ backgroundColor: activeAgent.color }} />
                  </span>
                  <div className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-white/[0.018] px-3 py-2.5">
                    <span className="mt-0.5 shrink-0 font-mono text-[9px] text-slate-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[11px] leading-5 text-slate-300">{step}</p>
                  </div>
                </li>
              ))}
            </ol>

            {statuses[activeAgent.id] === 'running' ? (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-orange-400/20 bg-orange-400/[0.05] px-3 py-2.5 text-[10px] text-orange-300">
                <Loader2 size={12} className="animate-spin" />
                Agent is processing observation tensors and writing outputs…
              </div>
            ) : null}

            <div className="mt-4 rounded-xl border border-white/[0.07] bg-ink-950/60 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Hand-off to next stage
                </span>
                <ArrowRight size={12} className="text-cyan-400" />
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-cyan-200/80">
                {activeAgent.output}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-t border-white/[0.06] bg-white/[0.05] sm:grid-cols-4">
            {data.agents.map((agent) => (
              <div key={agent.id} className="bg-ink-850 px-3 py-2.5">
                <div className="text-[8px] uppercase tracking-[0.1em] text-slate-600">{agent.short}</div>
                <div className={`mt-0.5 flex items-center gap-1 text-[9px] font-medium ${statuses[agent.id] === 'done' ? 'text-emerald-400' : statuses[agent.id] === 'running' ? 'text-orange-300' : 'text-slate-500'}`}>
                  {statuses[agent.id] === 'done' ? <CheckCircle2 size={9} /> : statuses[agent.id] === 'running' ? <Loader2 size={9} className="animate-spin" /> : <Clock size={9} />}
                  {statusMeta[statuses[agent.id]].label}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Contracts */}
      <Panel className="mt-4 overflow-hidden">
        <div className="panel-header">
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Agent hand-off contracts</h3>
            <p className="mt-1 text-[11px] text-slate-500">Structured outputs consumed by the next reasoning stage</p>
          </div>
          <Badge tone="info">Schema-verified</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="table-head">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Stage</th>
                <th className="px-4 py-2.5 font-semibold">Agent</th>
                <th className="px-4 py-2.5 font-semibold">Produces</th>
                <th className="px-4 py-2.5 font-semibold">Runtime</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.agents.map((agent, index) => (
                <tr key={agent.id} className="table-row cursor-pointer" onClick={() => setActiveId(agent.id)}>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-slate-600">
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: agent.color }} />
                      <span className="text-[11px] font-medium text-slate-200">{agent.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[10px] text-slate-400">{agent.output}</td>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-slate-400">{(agent.runtimeMs / 1000).toFixed(2)} s</td>
                  <td className="px-4 py-2.5">
                    <Badge tone={statusMeta[statuses[agent.id]].tone}>
                      {statusMeta[statuses[agent.id]].label}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
