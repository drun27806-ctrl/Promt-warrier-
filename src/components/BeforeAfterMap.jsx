import { useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { CircleMarker, MapContainer, Polygon, TileLayer, useMap } from 'react-leaflet';
import data from '../data/mockData.json';

function MapSync({ mapRef, otherRef }) {
  const map = useMap();

  useEffect(() => {
    mapRef.current = map;

    const syncView = () => {
      const other = otherRef.current;
      if (!other) return;

      const center = map.getCenter();
      const zoom = map.getZoom();
      const otherCenter = other.getCenter();

      if (other.getZoom() !== zoom || otherCenter.distanceTo(center) > 3) {
        other.setView(center, zoom, { animate: false });
      }
    };

    map.on('moveend', syncView);
    return () => {
      map.off('moveend', syncView);
      mapRef.current = null;
    };
  }, [map, mapRef, otherRef]);

  return null;
}

const DAMAGE_COLORS = {
  none: '#4ade80',
  minor: '#fbbf24',
  major: '#fb923c',
  destroyed: '#f87171',
};

export default function BeforeAfterMap({ height = 380, center = data.meta.center, zoom = 14 }) {
  const [split, setSplit] = useState(52);
  const beforeRef = useRef(null);
  const afterRef = useRef(null);

  return (
    <div className="map-shell relative overflow-hidden rounded-xl border border-white/[0.08]" style={{ height }}>
      {/* Before imagery */}
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        attributionControl={false}
        scrollWheelZoom={false}
        className="compare-map"
        style={{ height, width: '100%' }}
      >
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxZoom={19}
        />
        <MapSync mapRef={beforeRef} otherRef={afterRef} />
      </MapContainer>

      {/* After imagery, clipped to the slider split */}
      <div
        className="absolute inset-0 z-10"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      >
        <MapContainer
          center={center}
          zoom={zoom}
          zoomControl={false}
          attributionControl={false}
          scrollWheelZoom={false}
          className="compare-map"
          style={{ height, width: '100%' }}
        >
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            maxZoom={19}
          />
          <Polygon
            positions={data.floodExtent.coordinates}
            pathOptions={{
              color: '#38bdf8',
              fillColor: '#0ea5e9',
              fillOpacity: 0.38,
              weight: 2,
            }}
          />
          {data.buildings
            .filter((building) => building.damage !== 'none')
            .map((building) => (
              <CircleMarker
                key={building.id}
                center={[building.lat, building.lng]}
                radius={6}
                pathOptions={{
                  color: '#fff',
                  weight: 1,
                  fillColor: DAMAGE_COLORS[building.damage],
                  fillOpacity: 0.95,
                }}
              />
            ))}
          <MapSync mapRef={afterRef} otherRef={beforeRef} />
        </MapContainer>
      </div>

      {/* Split handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-px bg-white/90 shadow-[0_0_18px_rgba(255,255,255,0.55)]"
        style={{ left: `${split}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-ink-900/90 text-white shadow-xl">
          <ChevronsLeftRight size={15} />
        </div>
      </div>

      {/* Date labels */}
      <div className="pointer-events-none absolute left-3 top-3 z-30 rounded-lg border border-white/15 bg-ink-950/80 px-2.5 py-1.5 backdrop-blur">
        <div className="text-[8px] font-bold uppercase tracking-[0.18em] text-slate-500">Before</div>
        <div className="font-mono text-[10px] font-semibold text-slate-200">25 NOV 2026 · 06:20 IST</div>
      </div>
      <div className="pointer-events-none absolute right-3 top-3 z-30 rounded-lg border border-orange-400/25 bg-ink-950/80 px-2.5 py-1.5 backdrop-blur">
        <div className="text-[8px] font-bold uppercase tracking-[0.18em] text-orange-400/80">After</div>
        <div className="font-mono text-[10px] font-semibold text-white">29 NOV 2026 · 06:18 IST</div>
      </div>

      {/* Slider control */}
      <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-ink-950/95 to-transparent px-5 pb-4 pt-10">
        <input
          aria-label="Before and after satellite comparison slider"
          type="range"
          min="8"
          max="92"
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          className="resq-range w-full"
        />
        <div className="mt-2 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.14em] text-slate-500">
          <span>Baseline · optical</span>
          <span className="text-cyan-400">Drag to compare</span>
          <span>Post-event · SAR fused</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-16 left-3 z-30 rounded-md border border-white/10 bg-ink-950/75 px-2 py-1 text-[9px] text-slate-400 backdrop-blur">
        Flood overlay + damaged structures shown on right
      </div>
    </div>
  );
}
