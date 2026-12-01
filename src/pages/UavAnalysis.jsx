import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Download,
  FileJson,
  FileSpreadsheet,
  Pause,
  Play,
  RotateCcw,
  Search,
  Upload,
  Video,
} from 'lucide-react';
import data from '../data/mockData.json';
import { Badge, PageHeader, Panel, ProgressBar, StatCard } from '../components/ui.jsx';
import { downloadDetectionsCsv, downloadDetectionsGeoJson } from '../utils/export.js';

const STREAM_DURATION = 24;

const classStyles = {
  person: {
    border: 'border-red-400',
    text: 'text-red-300',
    bg: 'bg-red-950/75',
    dot: 'bg-red-400',
  },
  vehicle: {
    border: 'border-amber-400',
    text: 'text-amber-300',
    bg: 'bg-amber-950/75',
    dot: 'bg-amber-400',
  },
  building: {
    border: 'border-violet-400',
    text: 'text-violet-300',
    bg: 'bg-violet-950/75',
    dot: 'bg-violet-400',
  },
};

function formatClock(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const tenths = Math.floor((seconds % 1) * 10);
  return `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

const classFilters = [
  { key: 'all', label: 'All objects' },
  { key: 'person', label: 'People' },
  { key: 'vehicle', label: 'Vehicles' },
  { key: 'building', label: 'Buildings' },
];

export default function UavAnalysis() {
  const [playing, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(4.2);
  const [speed, setSpeed] = useState(1);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoName, setVideoName] = useState('');
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  // Simulated sample-video playback. Uploaded video elements use their own clock.
  useEffect(() => {
    if (!playing || videoUrl) return undefined;
    const timer = window.setInterval(() => {
      setCurrentTime((previous) => (previous + 0.1 * speed >= STREAM_DURATION ? 0 : previous + 0.1 * speed));
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, speed, videoUrl]);

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [videoUrl]);

  const visibleDetections = useMemo(
    () =>
      data.detections
        .filter((detection) => Math.abs(detection.seconds - currentTime) < 1.7)
        .sort((a, b) => b.confidence - a.confidence)
        .slice(0, 8),
    [currentTime]
  );

  const filteredDetections = useMemo(() => {
    const query = search.trim().toLowerCase();
    return data.detections.filter((detection) => {
      const matchClass = filter === 'all' || detection.class === filter;
      const matchSearch =
        !query ||
        detection.id.toLowerCase().includes(query) ||
        detection.trackId.toLowerCase().includes(query) ||
        detection.zone.toLowerCase().includes(query) ||
        detection.class.toLowerCase().includes(query);
      return matchClass && matchSearch;
    });
  }, [filter, search]);

  const meanConfidence =
    data.detections.reduce((sum, detection) => sum + detection.confidence, 0) / data.detections.length;

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setVideoName(file.name);
    setCurrentTime(0);
    setPlaying(false);
  };

  const resetSample = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(null);
    setVideoName('');
    setCurrentTime(0);
    setPlaying(true);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow="Edge vision · UAV-07 · 1,284 frames"
        title="UAV Video Analysis"
        description="Onboard detection of people, vehicles and damaged buildings with georeferenced tracks. Bounding boxes are projected to ground coordinates using camera pose and terrain intersection."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadDetectionsGeoJson(data.detections)}
              className="btn-secondary"
            >
              <FileJson size={15} /> GeoJSON
            </button>
            <button
              type="button"
              onClick={() => downloadDetectionsCsv(data.detections)}
              className="btn-primary"
            >
              <FileSpreadsheet size={15} /> Download CSV
            </button>
          </>
        }
      />

      <div className="animate-stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Objects tracked" value={data.detections.length} suffix="detections" icon={Camera} accent="cyan" hint="18 people · 13 vehicles" />
        <StatCard label="People detected" value={data.summary.peopleDetected} suffix="tracks" icon={Camera} accent="red" hint="14 inside Zone 3" />
        <StatCard label="Mean confidence" value={(meanConfidence * 100).toFixed(1)} suffix="%" icon={CheckCircle2} accent="green" hint="Threshold ≥ 55%" />
        <StatCard label="Inference speed" value="42" suffix="FPS" icon={Video} accent="violet" hint="Jetson Orin · INT8" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Video panel */}
        <Panel className="overflow-hidden xl:col-span-8">
          <div className="panel-header">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">UAV camera feed</h3>
                <Badge tone="orange" dot>
                  Simulated sample
                </Badge>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                {videoUrl ? videoName : 'UAV-07 · Velachery transect · 118 m AGL'} · 1280×720
              </p>
            </div>
            <div className="text-right font-mono text-[9px] leading-4 text-slate-500">
              <div className="text-emerald-400">● REC</div>
              <div>CAM-07 / RGB</div>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden bg-ink-950">
            {videoUrl ? (
              <video
                ref={videoRef}
                src={videoUrl}
                controls
                autoPlay
                loop
                muted
                onTimeUpdate={(event) =>
                  setCurrentTime(event.currentTarget.currentTime % STREAM_DURATION)
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-150 ease-linear"
                style={{
                  backgroundImage: "url('/uav-feed.svg')",
                  transform: `scale(${1.03 + Math.sin(currentTime / 9) * 0.012}) translate(${Math.sin(currentTime / 18) * 0.35}%, ${Math.cos(currentTime / 15) * 0.25}%)`,
                }}
              />
            )}

            {/* UAV HUD overlay */}
            <div className="pointer-events-none absolute inset-0 uav-grid opacity-35" />
            <div className="scan-line" />
            <div className="pointer-events-none absolute inset-3 border border-cyan-300/15">
              <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-cyan-300/70" />
              <span className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-cyan-300/70" />
              <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-cyan-300/70" />
              <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-cyan-300/70" />
            </div>

            {/* Crosshair */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="h-7 w-px bg-cyan-300/40" />
              <div className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 -translate-y-1/2 bg-cyan-300/40" />
            </div>

            {/* Detections */}
            {visibleDetections.map((detection) => {
              const style = classStyles[detection.class];
              const [x, y, width, height] = detection.bbox;
              return (
                <div
                  key={detection.id}
                  className={`pointer-events-none absolute border-[1.5px] ${style.border}`}
                  style={{
                    left: `${(x / 1280) * 100}%`,
                    top: `${(y / 720) * 100}%`,
                    width: `${(width / 1280) * 100}%`,
                    height: `${(height / 720) * 100}%`,
                  }}
                >
                  <div
                    className={`absolute -top-[18px] left-0 flex max-w-[220px] items-center gap-1 whitespace-nowrap rounded-sm border ${style.border} ${style.bg} px-1.5 py-[2px] backdrop-blur-sm`}
                  >
                    <span className={`h-1 w-1 rounded-full ${style.dot}`} />
                    <span className={`text-[8px] font-bold uppercase tracking-wide ${style.text}`}>
                      {detection.class} · {(detection.confidence * 100).toFixed(0)}%
                    </span>
                    <span className="font-mono text-[7px] text-slate-300">· {detection.trackId}</span>
                  </div>
                  <div className={`absolute bottom-0 left-0 ${style.bg} px-1 py-[1px] font-mono text-[6px] text-slate-300 backdrop-blur-sm`}>
                    {detection.lat.toFixed(5)}, {detection.lng.toFixed(5)}
                  </div>
                </div>
              );
            })}

            {/* HUD readouts */}
            <div className="pointer-events-none absolute left-5 top-5 rounded-md border border-cyan-300/20 bg-ink-950/70 px-2.5 py-1.5 font-mono text-[8px] leading-4 text-cyan-200 backdrop-blur">
              <div>UAV-07 // VELACHERY</div>
              <div className="text-slate-400">ALT 118 m · HDG 214°</div>
            </div>
            <div className="pointer-events-none absolute right-5 top-5 rounded-md border border-white/10 bg-ink-950/70 px-2.5 py-1.5 text-right font-mono text-[8px] leading-4 text-slate-300 backdrop-blur">
              <div>29 NOV 2026</div>
              <div className="text-orange-300">DEMO / NOT LIVE</div>
            </div>
            <div className="pointer-events-none absolute bottom-5 right-5 rounded-md border border-white/10 bg-ink-950/70 px-2.5 py-1.5 font-mono text-[8px] text-slate-300 backdrop-blur">
              LAT 13.0025 · LON 80.2305
            </div>
          </div>

          {/* Playback controls */}
          <div className="border-t border-white/[0.06] px-4 py-3">
            {videoUrl ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  Uploaded video — bounding boxes are demo detections, not inferred from this file.
                </span>
                <button type="button" onClick={resetSample} className="btn-secondary !px-3 !py-2 text-[11px]">
                  <RotateCcw size={13} /> Use sample feed
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPlaying((previous) => !previous)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400 text-ink-950 transition hover:bg-cyan-300"
                    aria-label={playing ? 'Pause sample video' : 'Play sample video'}
                  >
                    {playing ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
                  </button>
                  <span className="font-mono text-[10px] font-medium text-cyan-300">
                    {formatClock(currentTime)}
                  </span>
                  <input
                    aria-label="Video timeline"
                    type="range"
                    min="0"
                    max={STREAM_DURATION}
                    step="0.1"
                    value={currentTime}
                    onChange={(event) => setCurrentTime(Number(event.target.value))}
                    className="resq-range min-w-[120px] flex-1"
                  />
                  <span className="font-mono text-[10px] text-slate-500">{formatClock(STREAM_DURATION)}</span>
                  <select
                    value={speed}
                    onChange={(event) => setSpeed(Number(event.target.value))}
                    className="rounded-lg border border-white/10 bg-ink-800 px-2 py-1.5 font-mono text-[10px] text-slate-300 outline-none"
                  >
                    <option value={0.5}>0.5×</option>
                    <option value={1}>1×</option>
                    <option value={2}>2×</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-secondary !px-3 !py-2 text-[11px]"
                  >
                    <Upload size={13} /> Upload
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFile}
                    className="hidden"
                  />
                </div>
                <p className="mt-2 text-[9px] text-slate-600">
                  Sample feed is a simulated UAV pass. Upload your own video to overlay the same demo detections.
                </p>
              </>
            )}
          </div>
        </Panel>

        {/* Right summary */}
        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <div className="panel-header">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Track summary</h3>
                <p className="mt-1 text-[11px] text-slate-500">Current stream · 24 s sample</p>
              </div>
              <Badge tone="success" dot>
                Onboard
              </Badge>
            </div>
            <div className="space-y-4 p-4">
              {[
                { label: 'People', value: 18, total: 18, color: 'bg-red-400', text: 'text-red-300' },
                { label: 'Vehicles', value: 13, total: 18, color: 'bg-amber-400', text: 'text-amber-300' },
                { label: 'Buildings', value: 17, total: 18, color: 'bg-violet-400', text: 'text-violet-300' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">{item.label}</span>
                    <span className={`font-mono text-[11px] font-semibold ${item.text}`}>{item.value}</span>
                  </div>
                  <ProgressBar value={(item.value / item.total) * 100} color={item.color} />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-px border-t border-white/[0.06] bg-white/[0.03]">
              <div className="bg-ink-850 px-4 py-3">
                <div className="text-[9px] uppercase tracking-[0.12em] text-slate-500">Mean conf.</div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">{(meanConfidence * 100).toFixed(1)}%</div>
              </div>
              <div className="bg-ink-850 px-4 py-3">
                <div className="text-[9px] uppercase tracking-[0.12em] text-slate-500">Frames</div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">1,284</div>
              </div>
            </div>
          </Panel>

          <Panel>
            <div className="panel-header">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Export evidence pack</h3>
                <p className="mt-1 text-[11px] text-slate-500">All 48 georeferenced detections</p>
              </div>
              <Download size={16} className="text-slate-500" />
            </div>
            <div className="space-y-2 p-4">
              <button
                type="button"
                onClick={() => downloadDetectionsGeoJson(data.detections)}
                className="flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3 text-left transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
              >
                <FileJson size={18} className="text-cyan-300" />
                <div className="flex-1">
                  <div className="text-[11px] font-semibold text-white">GeoJSON</div>
                  <div className="text-[9px] text-slate-500">Point features · WGS84 · bbox + track metadata</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => downloadDetectionsCsv(data.detections)}
                className="flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3 text-left transition hover:border-orange-400/30 hover:bg-orange-400/[0.04]"
              >
                <FileSpreadsheet size={18} className="text-orange-300" />
                <div className="flex-1">
                  <div className="text-[11px] font-semibold text-white">CSV</div>
                  <div className="text-[9px] text-slate-500">class, bbox, lat, lon, timestamp, confidence</div>
                </div>
              </button>
            </div>
          </Panel>
        </div>
      </div>

      {/* Detections table */}
      <Panel className="mt-4 overflow-hidden">
        <div className="panel-header flex-col gap-3 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-semibold text-white">Detection register</h3>
              <Badge tone="info">{filteredDetections.length} records</Badge>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Bounding boxes in pixels relative to 1280×720 frames. Coordinates in WGS84.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-lg border border-white/10 bg-white/[0.025] p-0.5">
              {classFilters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`rounded-md px-2.5 py-1.5 text-[10px] font-semibold transition ${
                    filter === item.key ? 'bg-cyan-400/15 text-cyan-300' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search track or zone…"
                className="h-9 w-44 rounded-lg border border-white/10 bg-white/[0.025] pl-8 pr-3 text-[11px] text-slate-200 outline-none placeholder:text-slate-600 focus:border-cyan-400/30"
              />
            </div>
          </div>
        </div>

        <div className="scroll-area max-h-[430px] overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead className="sticky top-0 z-10 table-head">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Track</th>
                <th className="px-4 py-2.5 font-semibold">Class</th>
                <th className="px-4 py-2.5 font-semibold">Timestamp</th>
                <th className="px-4 py-2.5 font-semibold">Confidence</th>
                <th className="px-4 py-2.5 font-semibold">BBox (px)</th>
                <th className="px-4 py-2.5 font-semibold">Latitude</th>
                <th className="px-4 py-2.5 font-semibold">Longitude</th>
                <th className="px-4 py-2.5 font-semibold">Zone</th>
              </tr>
            </thead>
            <tbody>
              {filteredDetections.map((detection) => {
                const style = classStyles[detection.class];
                return (
                  <tr key={detection.id} className="table-row">
                    <td className="px-4 py-2.5">
                      <div className="font-mono text-[10px] font-semibold text-slate-200">{detection.trackId}</div>
                      <div className="font-mono text-[8px] text-slate-600">{detection.id}</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide ${style.text}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {detection.class}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-slate-400">{detection.timestamp}</td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-14">
                          <ProgressBar
                            value={detection.confidence * 100}
                            height="h-1"
                            color={detection.confidence > 0.9 ? 'bg-emerald-400' : 'bg-amber-400'}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-slate-300">
                          {(detection.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[9px] text-slate-500">
                      [{detection.bbox.join(', ')}]
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-slate-300">{detection.lat.toFixed(5)}</td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-slate-300">{detection.lng.toFixed(5)}</td>
                    <td className="px-4 py-2.5 font-mono text-[10px] text-cyan-300/80">{detection.zone}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5 text-[9px] text-slate-600">
          <span>Showing {filteredDetections.length} of {data.detections.length} detections</span>
          <span>Demo data · not for operational use</span>
        </div>
      </Panel>
    </div>
  );
}
