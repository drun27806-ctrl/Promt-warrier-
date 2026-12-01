import { useState } from 'react';
import {
  Building2,
  Cross,
  Crosshair,
  Eye,
  EyeOff,
  Home,
  Layers,
  Navigation,
  RotateCcw,
  Route as RouteIcon,
  Siren,
  Waves,
} from 'lucide-react';
import data from '../data/mockData.json';
import DisasterMap from '../components/DisasterMap.jsx';
import BeforeAfterMap from '../components/BeforeAfterMap.jsx';
import { Badge, PageHeader, Panel } from '../components/ui.jsx';

const layerDefinitions = [
  { key: 'detections', label: 'AI detections', detail: '48 objects', color: '#f87171', icon: Crosshair },
  { key: 'flood', label: 'Flood extent', detail: '18.4 km²', color: '#38bdf8', icon: Waves },
  { key: 'buildings', label: 'Damaged buildings', detail: '24 assessed', color: '#fb923c', icon: Building2 },
  { key: 'roads', label: 'Road network', detail: '6 segments', color: '#4ade80', icon: RouteIcon },
  { key: 'hospitals', label: 'Hospitals', detail: '3 facilities', color: '#2dd4bf', icon: Cross },
  { key: 'shelters', label: 'Shelters', detail: '4 sites', color: '#60a5fa', icon: Home },
  { key: 'zones', label: 'Priority zones', detail: '5 zones', color: '#a78bfa', icon: Siren },
  { key: 'routes', label: 'Resource routes', detail: '5 routes', color: '#fbbf24', icon: Navigation },
];

const initialLayers = Object.fromEntries(layerDefinitions.map((layer) => [layer.key, true]));

export default function MapPage() {
  const [visibleLayers, setVisibleLayers] = useState(initialLayers);

  const toggleLayer = (key) => {
    setVisibleLayers((previous) => ({ ...previous, [key]: !previous[key] }));
  };

  const activeLayerCount = Object.values(visibleLayers).filter(Boolean).length;

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Common operating picture · multi-source fusion"
        title="Geospatial Map View"
        description="Toggle satellite detections, SAR flood extent, damage classes, passable roads, emergency facilities and AI-recommended resource routes. Basemap imagery © Esri."
        actions={
          <>
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {activeLayerCount} layers active
            </span>
            <button
              type="button"
              onClick={() => setVisibleLayers(initialLayers)}
              className="btn-secondary"
            >
              <RotateCcw size={14} /> Reset layers
            </button>
          </>
        }
      />

      {/* Quick stats */}
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Flood extent', value: '18.4 km²', detail: 'RISAT-2B SAR · 06:18 IST', color: 'text-sky-300' },
          { label: 'Access status', value: '3 / 6 blocked', detail: '5 access-aware routes generated', color: 'text-orange-300' },
          { label: 'Shelter capacity', value: '610 free', detail: '1,020 of 1,630 occupied', color: 'text-cyan-300' },
          { label: 'Hospital beds', value: '183 free', detail: '3 facilities operational', color: 'text-emerald-300' },
        ].map((stat) => (
          <div key={stat.label} className="panel px-4 py-3.5">
            <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              {stat.label}
            </div>
            <div className={`mt-1.5 font-display text-lg font-semibold ${stat.color}`}>{stat.value}</div>
            <div className="mt-0.5 truncate text-[9px] text-slate-600">{stat.detail}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
        {/* Map */}
        <Panel className="overflow-hidden">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">Fused disaster map</h3>
                <Badge tone="info" dot>
                  Live layers
                </Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Chennai · Adyar–Velachery–Pallikaranai · WGS84
              </p>
            </div>
            <div className="hidden items-center gap-2 text-[9px] text-slate-500 sm:flex">
              <Layers size={12} className="text-cyan-400" />
              Click features for details
            </div>
          </div>

          <div className="p-3">
            <DisasterMap layers={visibleLayers} height={570} className="rounded-xl" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] px-4 py-2.5 text-[9px] text-slate-500">
            <span className="font-mono">CENTER 13.0025°N, 80.2305°E · ZOOM 14</span>
            <span>Imagery © Esri, Maxar · Labels © CARTO / OSM · Demo data</span>
          </div>
        </Panel>

        {/* Layer control */}
        <Panel className="h-fit overflow-hidden">
          <div className="panel-header">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Map layers</h3>
              <p className="mt-1 text-[11px] text-slate-500">Toggle visibility</p>
            </div>
            <Badge tone="neutral">{activeLayerCount}/8</Badge>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {layerDefinitions.map((layer) => {
              const Icon = layer.icon;
              const active = visibleLayers[layer.key];
              return (
                <button
                  key={layer.key}
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() => toggleLayer(layer.key)}
                  className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition hover:bg-white/[0.025]"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${layer.color}18`, color: layer.color }}
                  >
                    <Icon size={13} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-[11px] font-medium ${active ? 'text-slate-200' : 'text-slate-500'}`}>
                      {layer.label}
                    </span>
                    <span className="block text-[9px] text-slate-600">{layer.detail}</span>
                  </span>
                  {active ? (
                    <Eye size={13} className="shrink-0 text-cyan-400" />
                  ) : (
                    <EyeOff size={13} className="shrink-0 text-slate-600" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/[0.06] p-3.5">
            <div className="eyebrow mb-2.5">Damage legend</div>
            <div className="grid grid-cols-2 gap-y-2">
              {[
                { label: 'None', color: '#4ade80' },
                { label: 'Minor', color: '#fbbf24' },
                { label: 'Major', color: '#fb923c' },
                { label: 'Destroyed', color: '#f87171' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5 text-[9px] text-slate-400">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-white/[0.05] pt-2.5">
              <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
                <span className="h-0.5 w-4 bg-emerald-400" /> Road passable
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-slate-400">
                <span className="h-0.5 w-4 border-t border-dashed border-red-400" /> Road blocked
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-slate-400">
                <span className="h-0.5 w-4 border-t border-dashed border-orange-400" /> Resource route
              </div>
            </div>
          </div>
        </Panel>
      </div>

      {/* Before / after */}
      <Panel className="mt-4 overflow-hidden">
        <div className="panel-header">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-semibold text-white">Before / after satellite comparison</h3>
              <Badge tone="orange">Change detection</Badge>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Pre-event optical basemap vs post-event SAR-fused flood overlay
            </p>
          </div>
          <span className="hidden font-mono text-[9px] text-slate-500 sm:block">
            DRAG SLIDER TO COMPARE
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_260px]">
          <BeforeAfterMap height={390} />
          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                Observed change
              </div>
              <div className="mt-3 space-y-3">
                {[
                  { label: 'New water extent', value: '+10.4 km²', color: 'text-cyan-300' },
                  { label: 'Roads submerged', value: '3 segments', color: 'text-red-300' },
                  { label: 'Structures affected', value: '17 of 24', color: 'text-orange-300' },
                  { label: 'People at risk', value: '18 tracks', color: 'text-amber-300' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-white/[0.05] pb-2 last:border-0 last:pb-0">
                    <span className="text-[10px] text-slate-400">{item.label}</span>
                    <span className={`font-mono text-[11px] font-semibold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-orange-400/15 bg-orange-400/[0.04] p-4">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-orange-300">
                Analyst note
              </div>
              <p className="mt-2 text-[10px] leading-5 text-slate-400">
                Flood extent expanded south-east along the Adyar floodplain. Velachery West shows
                the strongest built-up exposure and is the top rescue priority.
              </p>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
