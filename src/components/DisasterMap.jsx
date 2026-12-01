import L from 'leaflet';
import {
  Circle,
  CircleMarker,
  MapContainer,
  Marker,
  Polygon,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
} from 'react-leaflet';
import data from '../data/mockData.json';

const DAMAGE_COLORS = {
  none: '#4ade80',
  minor: '#fbbf24',
  major: '#fb923c',
  destroyed: '#f87171',
};

const CLASS_COLORS = {
  person: '#f87171',
  vehicle: '#fbbf24',
  building: '#a78bfa',
};

const RISK_COLORS = ['#f87171', '#fb923c', '#fbbf24', '#22d3ee', '#4ade80'];

const hospitalIcon = L.divIcon({
  className: '',
  html: '<div class="map-icon" style="width:26px;height:26px;background:rgba(13,42,45,0.95);color:#5eead4;border-color:rgba(45,212,191,0.85)">H</div>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

const shelterIcon = L.divIcon({
  className: '',
  html: '<div class="map-icon" style="width:26px;height:26px;background:rgba(24,36,64,0.95);color:#93c5fd;border-color:rgba(96,165,250,0.85)">S</div>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

const defaultLayers = {
  detections: true,
  flood: true,
  buildings: true,
  roads: true,
  hospitals: true,
  shelters: true,
  zones: true,
  routes: true,
};

function formatTime(timestamp) {
  return timestamp.replace('00:00:', '00:');
}

export default function DisasterMap({
  center = data.meta.center,
  zoom = data.meta.zoom,
  layers = defaultLayers,
  height = 460,
  compact = false,
  className = '',
}) {
  const mapHeight = typeof height === 'number' ? `${height}px` : height;

  return (
    <div className={`map-shell relative overflow-hidden ${className}`} style={{ height: mapHeight }}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={!compact}
        dragging
        zoomControl={!compact}
        attributionControl={false}
        style={{ height: '100%', width: '100%' }}
      >
        {/* ISRO-style Earth observation basemap: Esri World Imagery + subtle labels */}
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Imagery © Esri, Maxar, Earthstar Geographics"
          maxZoom={19}
        />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png"
          attribution="Labels © CARTO, OpenStreetMap"
          subdomains="abcd"
          opacity={0.7}
          maxZoom={19}
        />

        {layers.flood ? (
          <>
            <Polygon
              positions={data.floodExtent.coordinates}
              pathOptions={{
                color: '#38bdf8',
                fillColor: '#0ea5e9',
                fillOpacity: 0.24,
                weight: 2,
                dashArray: '8 5',
              }}
            >
              <Tooltip sticky>
                <div className="font-semibold text-cyan-200">{data.floodExtent.name}</div>
                <div className="mt-0.5 text-[10px] text-slate-400">
                  {data.summary.floodedAreaKm2} km² · SAR-derived extent
                </div>
              </Tooltip>
            </Polygon>
            {data.secondaryFloodPatches.map((patch) => (
              <Polygon
                key={patch.name}
                positions={patch.coordinates}
                pathOptions={{
                  color: '#22d3ee',
                  fillColor: '#06b6d4',
                  fillOpacity: 0.18,
                  weight: 1.5,
                  dashArray: '4 4',
                }}
              >
                <Tooltip sticky>{patch.name}</Tooltip>
              </Polygon>
            ))}
          </>
        ) : null}

        {layers.zones
          ? data.priorityZones.map((zone, index) => (
              <Circle
                key={zone.id}
                center={zone.center}
                radius={zone.radiusM}
                pathOptions={{
                  color: RISK_COLORS[index % RISK_COLORS.length],
                  fillColor: RISK_COLORS[index % RISK_COLORS.length],
                  fillOpacity: 0.07,
                  weight: 1.4,
                  dashArray: '6 7',
                }}
              >
                <Tooltip permanent={!compact} direction="top" offset={[0, -4]}>
                  <span className="font-mono text-[10px] font-semibold text-white">
                    {zone.id} · RISK {zone.riskScore}
                  </span>
                  {!compact ? (
                    <span className="ml-1 text-[9px] text-slate-400">{zone.name}</span>
                  ) : null}
                </Tooltip>
                <Popup>
                  <div className="min-w-[180px]">
                    <div className="font-semibold text-white">
                      {zone.id} · {zone.name}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      Priority {zone.rank} · Risk {zone.riskScore}/100
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                      <span>People: {zone.people}</span>
                      <span>Flood: {zone.floodDepthM} m</span>
                      <span>Buildings: {zone.buildingsFloodedPct}%</span>
                      <span>Route: {zone.route}</span>
                    </div>
                  </div>
                </Popup>
              </Circle>
            ))
          : null}

        {layers.roads
          ? data.roads.map((road) => {
              const color = road.status === 'blocked' ? '#f87171' : '#4ade80';
              return (
                <Polyline
                  key={`${road.id}-case`}
                  positions={road.coordinates}
                  pathOptions={{ color: '#050914', weight: compact ? 7 : 9, opacity: 0.72 }}
                >
                  <Tooltip sticky>
                    <div className="font-semibold text-white">{road.name}</div>
                    <div className="mt-0.5 text-[10px] text-slate-400">
                      {road.status.toUpperCase()} · {road.depthM} m depth
                    </div>
                  </Tooltip>
                </Polyline>
              );
            })
          : null}

        {layers.roads
          ? data.roads.map((road) => {
              const color = road.status === 'blocked' ? '#f87171' : '#4ade80';
              return (
                <Polyline
                  key={road.id}
                  positions={road.coordinates}
                  pathOptions={{
                    color,
                    weight: compact ? 3 : 4,
                    opacity: 0.95,
                    dashArray: road.status === 'blocked' ? '2 7' : undefined,
                    lineCap: 'round',
                  }}
                />
              );
            })
          : null}

        {layers.routes
          ? data.routes.map((route) => (
              <Polyline
                key={`${route.id}-case`}
                positions={route.coordinates}
                pathOptions={{ color: '#050914', weight: compact ? 6 : 8, opacity: 0.65 }}
              />
            ))
          : null}

        {layers.routes
          ? data.routes.map((route) => (
              <Polyline
                key={route.id}
                positions={route.coordinates}
                pathOptions={{
                  color: route.status === 'recommended' ? '#fb923c' : '#fbbf24',
                  weight: compact ? 2.5 : 3,
                  opacity: 0.95,
                  dashArray: '10 7',
                  lineCap: 'round',
                }}
              >
                <Tooltip sticky>
                  <div className="font-semibold text-orange-200">{route.id}</div>
                  <div className="mt-0.5 text-[10px] text-slate-400">
                    {route.name} · ETA {route.etaMin} min
                  </div>
                </Tooltip>
              </Polyline>
            ))
          : null}

        {layers.buildings
          ? data.buildings.map((building) => (
              <CircleMarker
                key={building.id}
                center={[building.lat, building.lng]}
                radius={compact ? 5 : 7}
                pathOptions={{
                  color: '#f8fafc',
                  weight: 1,
                  fillColor: DAMAGE_COLORS[building.damage] || '#94a3b8',
                  fillOpacity: 0.95,
                }}
              >
                <Tooltip>
                  <div className="font-semibold text-white">{building.name}</div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-wide" style={{ color: DAMAGE_COLORS[building.damage] }}>
                    {building.damage} damage
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {building.type} · depth {building.floodDepthM} m
                  </div>
                </Tooltip>
                <Popup>
                  <div className="min-w-[180px]">
                    <div className="font-semibold text-white">{building.name}</div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      {building.type} · {building.zone}
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px]">
                      <span className="uppercase" style={{ color: DAMAGE_COLORS[building.damage] }}>
                        {building.damage}
                      </span>
                      <span className="text-slate-400">Flood depth {building.floodDepthM} m</span>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))
          : null}

        {layers.detections
          ? data.detections.map((detection) => (
              <CircleMarker
                key={detection.id}
                center={[detection.lat, detection.lng]}
                radius={compact ? 3 : 4.5}
                pathOptions={{
                  color: '#ffffff',
                  weight: 0.8,
                  fillColor: CLASS_COLORS[detection.class] || '#22d3ee',
                  fillOpacity: 0.95,
                }}
              >
                <Tooltip>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: CLASS_COLORS[detection.class] }}
                    />
                    <span className="font-semibold capitalize text-white">{detection.class}</span>
                    <span className="font-mono text-[10px] text-cyan-300">
                      {(detection.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[9px] text-slate-400">
                    {detection.trackId} · {detection.lat.toFixed(5)}, {detection.lng.toFixed(5)}
                  </div>
                  <div className="text-[9px] text-slate-500">
                    {detection.zone} · {formatTime(detection.timestamp)}
                  </div>
                </Tooltip>
              </CircleMarker>
            ))
          : null}

        {layers.hospitals
          ? data.hospitals.map((hospital) => (
              <Marker key={hospital.id} position={[hospital.lat, hospital.lng]} icon={hospitalIcon}>
                <Tooltip direction="top" offset={[0, -12]}>
                  <div className="font-semibold text-white">{hospital.name}</div>
                  <div className="text-[10px] text-slate-400">
                    {hospital.available}/{hospital.beds} beds · {hospital.traumaLevel}
                  </div>
                </Tooltip>
                <Popup>
                  <div className="min-w-[180px]">
                    <div className="font-semibold text-white">{hospital.name}</div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      {hospital.traumaLevel} · {hospital.status}
                    </div>
                    <div className="mt-2 text-[11px] text-emerald-300">
                      {hospital.available} of {hospital.beds} beds available
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))
          : null}

        {layers.shelters
          ? data.shelters.map((shelter) => (
              <Marker key={shelter.id} position={[shelter.lat, shelter.lng]} icon={shelterIcon}>
                <Tooltip direction="top" offset={[0, -12]}>
                  <div className="font-semibold text-white">{shelter.name}</div>
                  <div className="text-[10px] text-slate-400">
                    {shelter.occupancy}/{shelter.capacity} occupied · {shelter.status}
                  </div>
                </Tooltip>
                <Popup>
                  <div className="min-w-[180px]">
                    <div className="font-semibold text-white">{shelter.name}</div>
                    <div className="mt-1 text-[11px] text-slate-400">{shelter.status}</div>
                    <div className="mt-2 text-[11px] text-cyan-300">
                      {shelter.capacity - shelter.occupancy} spaces available
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))
          : null}
      </MapContainer>

      {/* Vignette keeps the imagery consistent with the dark interface */}
      <div className="pointer-events-none absolute inset-0 z-[500] shadow-[inset_0_0_100px_rgba(5,9,20,0.55)]" />
    </div>
  );
}
