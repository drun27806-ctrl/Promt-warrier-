// Browser-side export helpers. No backend required.

function downloadBlob(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function csvCell(value) {
  const text = String(value ?? '');
  return `"${text.replaceAll('"', '""')}"`;
}

export function downloadDetectionsCsv(detections) {
  const headers = ['class', 'bbox', 'lat', 'lon', 'timestamp', 'confidence', 'track_id', 'zone'];
  const rows = detections.map((detection) =>
    [
      detection.class,
      detection.bbox.join(' '),
      detection.lat,
      detection.lng,
      detection.timestamp,
      detection.confidence,
      detection.trackId,
      detection.zone,
    ]
      .map(csvCell)
      .join(',')
  );

  const csv = [`${headers.map(csvCell).join(',')}`, ...rows].join('\r\n');
  downloadBlob('resq-ai-detections.csv', csv, 'text/csv;charset=utf-8');
}

export function downloadDetectionsGeoJson(detections) {
  const featureCollection = {
    type: 'FeatureCollection',
    name: 'ResQ-AI UAV detections (demo)',
    crs: { type: 'name', properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' } },
    features: detections.map((detection) => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [detection.lng, detection.lat],
      },
      properties: {
        id: detection.id,
        class: detection.class,
        confidence: detection.confidence,
        track_id: detection.trackId,
        bbox_px: detection.bbox,
        timestamp: detection.timestamp,
        zone: detection.zone,
        source: 'UAV-07 / demo',
      },
    })),
  };

  downloadBlob(
    'resq-ai-detections.geojson',
    JSON.stringify(featureCollection, null, 2),
    'application/geo+json;charset=utf-8'
  );
}
