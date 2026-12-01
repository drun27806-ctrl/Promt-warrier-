import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

// Tiny classname helper used across the app.
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const accentStyles = {
  cyan: {
    icon: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/20',
    bar: 'from-cyan-400/80 to-teal-300/20',
    value: 'text-cyan-100',
  },
  orange: {
    icon: 'bg-orange-400/10 text-orange-300 ring-orange-400/20',
    bar: 'from-orange-400/80 to-amber-300/20',
    value: 'text-orange-100',
  },
  red: {
    icon: 'bg-red-400/10 text-red-300 ring-red-400/20',
    bar: 'from-red-400/80 to-orange-300/20',
    value: 'text-red-100',
  },
  green: {
    icon: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
    bar: 'from-emerald-400/80 to-teal-300/20',
    value: 'text-emerald-100',
  },
  violet: {
    icon: 'bg-violet-400/10 text-violet-300 ring-violet-400/20',
    bar: 'from-violet-400/80 to-cyan-300/20',
    value: 'text-violet-100',
  },
  amber: {
    icon: 'bg-amber-400/10 text-amber-300 ring-amber-400/20',
    bar: 'from-amber-400/80 to-orange-300/20',
    value: 'text-amber-100',
  },
};

export function Panel({ children, className = '', ...props }) {
  return (
    <section className={cx('panel', className)} {...props}>
      {children}
    </section>
  );
}

export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        {eyebrow ? <div className="eyebrow mb-2 text-cyan-400/80">{eyebrow}</div> : null}
        <h1 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Badge({ children, tone = 'neutral', dot = false, className = '' }) {
  const tones = {
    neutral: 'border-white/10 bg-white/[0.04] text-slate-300',
    info: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-300',
    success: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
    warning: 'border-amber-400/20 bg-amber-400/10 text-amber-300',
    critical: 'border-red-400/20 bg-red-400/10 text-red-300',
    orange: 'border-orange-400/20 bg-orange-400/10 text-orange-300',
    violet: 'border-violet-400/20 bg-violet-400/10 text-violet-300',
  };
  const dotTones = {
    neutral: 'bg-slate-400',
    info: 'bg-cyan-400',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    critical: 'bg-red-400',
    orange: 'bg-orange-400',
    violet: 'bg-violet-400',
  };

  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]',
        tones[tone] || tones.neutral,
        className
      )}
    >
      {dot ? <span className={cx('h-1.5 w-1.5 rounded-full', dotTones[tone] || dotTones.neutral)} /> : null}
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  suffix,
  icon: Icon,
  accent = 'cyan',
  hint,
  trend,
  trendUp = true,
  className = '',
}) {
  const style = accentStyles[accent] || accentStyles.cyan;

  return (
    <Panel
      className={cx(
        'group relative overflow-hidden p-5 transition duration-300 hover:border-white/[0.14]',
        className
      )}
    >
      <div className={cx('absolute inset-x-0 top-0 h-px bg-gradient-to-r', style.bar)} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="label">{label}</p>
          <div className="mt-2 flex items-end gap-1.5">
            <span className={cx('font-display text-3xl font-semibold leading-none tracking-tight', style.value)}>
              {value}
            </span>
            {suffix ? <span className="pb-0.5 text-xs font-medium text-slate-500">{suffix}</span> : null}
          </div>
        </div>
        {Icon ? (
          <span className={cx('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1', style.icon)}>
            <Icon size={18} strokeWidth={1.8} />
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="truncate text-[11px] text-slate-500">{hint}</span>
        {trend ? (
          <span
            className={cx(
              'inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold',
              trendUp ? 'text-emerald-400' : 'text-orange-400'
            )}
          >
            {trendUp ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
            {trend}
          </span>
        ) : null}
      </div>
    </Panel>
  );
}

export function ProgressBar({ value, color = 'bg-cyan-400', track = 'bg-white/[0.07]', height = 'h-1.5' }) {
  return (
    <div className={cx('w-full overflow-hidden rounded-full', track, height)}>
      <div
        className={cx('h-full rounded-full transition-all duration-700', color)}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function RiskRing({ score, size = 72, color = '#fb923c', label = 'RISK' }) {
  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(${color} ${score * 3.6}deg, rgba(148,163,184,0.12) 0deg)`,
      }}
    >
      <div className="absolute inset-[5px] flex flex-col items-center justify-center rounded-full bg-ink-850">
        <span className="font-display text-xl font-semibold leading-none text-white">{score}</span>
        <span className="mt-0.5 text-[8px] font-semibold tracking-[0.18em] text-slate-500">{label}</span>
      </div>
    </div>
  );
}

export function DemoChip({ className = '' }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border border-orange-400/25 bg-orange-400/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-orange-300',
        className
      )}
    >
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
      Demo data
    </span>
  );
}

export function MiniStat({ label, value, color = 'text-slate-100' }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.12em] text-slate-500">{label}</div>
      <div className={cx('mt-1 font-mono text-sm font-semibold', color)}>{value}</div>
    </div>
  );
}
