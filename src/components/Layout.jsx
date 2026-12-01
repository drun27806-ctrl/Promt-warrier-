import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Activity,
  Bot,
  Building2,
  ChevronRight,
  Crosshair,
  Info,
  LayoutDashboard,
  Map,
  Menu,
  Radio,
  Route,
  Satellite,
  ScanEye,
  ShieldAlert,
  X,
} from 'lucide-react';
import { cx, DemoChip } from './ui.jsx';

export const navSections = [
  {
    label: 'Operations',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/uav', label: 'UAV Analysis', icon: ScanEye },
      { to: '/map', label: 'Map View', icon: Map },
      { to: '/damage', label: 'Damage Assessment', icon: Building2 },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { to: '/agents', label: 'AI Agents', icon: Bot },
      { to: '/response', label: 'Response Plan', icon: Route },
      { to: '/georef', label: 'Georeferencing', icon: Crosshair },
    ],
  },
  {
    label: 'System',
    items: [{ to: '/about', label: 'About ResQ-AI', icon: Info }],
  },
];

const pageMeta = {
  '/': { title: 'Situation Overview', subtitle: 'Chennai flood response · SITREP-07' },
  '/uav': { title: 'UAV Video Analysis', subtitle: 'Edge vision · TRK stream 07' },
  '/map': { title: 'Map View', subtitle: 'Multi-layer geospatial common operating picture' },
  '/damage': { title: 'Damage Assessment', subtitle: 'Before / after change detection' },
  '/agents': { title: 'AI Agents', subtitle: 'Agentic analysis pipeline' },
  '/response': { title: 'Response Plan', subtitle: 'Explainable prioritisation & tasking' },
  '/georef': { title: 'Georeferencing Accuracy', subtitle: 'Pixel → ground truth validation' },
  '/about': { title: 'About ResQ-AI', subtitle: 'System architecture & mission context' },
};

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.06] px-5">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 text-ink-950 shadow-[0_0_28px_rgba(34,211,238,0.25)]">
          <Satellite size={21} strokeWidth={2.2} />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink-900 bg-orange-400" />
        </div>
        <div className="min-w-0">
          <div className="font-display text-[17px] font-bold tracking-tight text-white">
            ResQ<span className="text-cyan-400">-AI</span>
          </div>
          <div className="text-[8px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Disaster intelligence
          </div>
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="rounded-xl border border-red-400/15 bg-gradient-to-br from-red-500/[0.09] to-transparent px-3.5 py-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-red-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
              Active incident
            </span>
            <ShieldAlert size={13} className="text-red-400" />
          </div>
          <div className="mt-2 text-[13px] font-semibold text-white">Chennai Flood · 2026</div>
          <div className="mt-0.5 text-[10px] text-slate-400">Adyar–Velachery corridor</div>
          <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2 text-[9px] text-slate-500">
            <span>29 NOV 2026</span>
            <span className="font-mono text-orange-300">SEV-1</span>
          </div>
        </div>
      </div>

      <nav className="scroll-area mt-4 flex-1 px-3 pb-4">
        {navSections.map((section) => (
          <div key={section.label} className="mb-5">
            <div className="mb-2 px-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-600">
              {section.label}
            </div>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cx(
                        'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12.5px] font-medium transition',
                        isActive
                          ? 'bg-gradient-to-r from-cyan-400/[0.12] to-transparent text-white'
                          : 'text-slate-400 hover:bg-white/[0.035] hover:text-slate-100'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={cx(
                            'absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-cyan-400 transition',
                            isActive ? 'opacity-100' : 'opacity-0'
                          )}
                        />
                        <Icon
                          size={16}
                          strokeWidth={1.9}
                          className={cx(isActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-300')}
                        />
                        <span className="flex-1">{item.label}</span>
                        <ChevronRight
                          size={13}
                          className={cx(
                            'transition',
                            isActive ? 'text-cyan-400/70' : 'text-transparent group-hover:text-slate-600'
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-4">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-slate-500">Edge node</span>
            <span className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              ONLINE
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-400">
            <Activity size={12} className="text-cyan-400" />
            Jetson Orin · TensorRT INT8
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[9px] text-slate-600">
            <span>42 FPS</span>
            <span>42°C</span>
            <span>11.2 W</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <DemoChip />
          <span className="font-mono text-[9px] text-slate-600">v1.0.0</span>
        </div>
      </div>
    </div>
  );
}

export default function Layout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const meta = pageMeta[location.pathname] || pageMeta['/'];

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-ink-950 bg-radial-glow">
      {/* Subtle fixed grid backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-60" />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-white/[0.07] bg-ink-900/95 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <div
        className={cx(
          'fixed inset-0 z-50 lg:hidden',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={cx(
            'absolute inset-0 bg-black/65 backdrop-blur-sm transition-opacity',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
        />
        <aside
          className={cx(
            'absolute inset-y-0 left-0 w-[280px] border-r border-white/10 bg-ink-900 transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute right-3 top-4 icon-btn z-10"
            aria-label="Close navigation"
          >
            <X size={17} />
          </button>
          <SidebarContent onNavigate={() => setMobileOpen(false)} />
        </aside>
      </div>

      {/* Main column */}
      <div className="relative z-10 lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl">
          <div className="flex h-[76px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="icon-btn lg:hidden"
                aria-label="Open navigation"
              >
                <Menu size={18} />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-display text-[15px] font-semibold text-white sm:text-base">
                    {meta.title}
                  </h2>
                  <Radio size={12} className="hidden shrink-0 text-emerald-400 sm:block" />
                </div>
                <p className="truncate text-[10px] text-slate-500 sm:text-[11px]">{meta.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-2 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.06] px-2.5 py-1.5 md:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.7)]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                  Data link secure
                </span>
              </div>
              <div className="hidden text-right sm:block">
                <div className="font-mono text-[10px] font-medium text-slate-300">29 NOV 2026</div>
                <div className="font-mono text-[9px] text-slate-600">07:42:18 IST</div>
              </div>
              <DemoChip className="hidden xl:inline-flex" />
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] font-mono text-[10px] font-bold text-cyan-300">
                DC
              </div>
            </div>
          </div>
        </header>

        <main className="relative px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
          <Outlet />
          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.05] py-5 text-[10px] text-slate-600 sm:flex-row">
            <span>ResQ-AI · PromptWars × TechSpark · ISRO Disaster Management theme</span>
            <span className="font-mono">DEMO DATA · NOT FOR OPERATIONAL USE</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
