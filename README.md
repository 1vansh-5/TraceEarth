# TraceEarth

TraceEarth turns a Google Maps Timeline JSON export into an animated map replay and a downloadable WebM video. It is designed as a single-purpose, local-first browser app: no TraceEarth login, account, server database or Timeline upload.

## User flow

1. The first screen explains how to export Location History (Timeline) as JSON with [Google Takeout](https://takeout.google.com/).
2. The user uploads the exported JSON file. Parsing happens in the browser.
3. The user chooses a date range, traveller marker and optional route/location-point display settings.
4. **Create video** starts the replay and records the map canvas. When the replay reaches the end, the browser downloads the WebM video automatically. No separate prompt or manual stop step is required.

## Features

- No login, user account, TraceEarth backend or database.
- Local JSON parsing for common Google semantic Timeline segments and legacy Timeline records, including visits and activity start/end locations.
- Date range selection and dataset-relative shortcuts.
- API-key-free OpenStreetMap street tiles rendered with MapLibre GL JS.
- Map camera controls, traveller marker, route and location-point visibility.
- Timeline playback, speed control, scrubbing and automatic WebM export.
- Approximate great-circle distance, days and point counts.

## Run locally

```bash
npm install
npm run dev
```

## Map imagery

The app uses the public OpenStreetMap raster tile service by default and does not require a map API key, account or billing setup. Map tiles are requested from OpenStreetMap, so the browser necessarily sends normal network metadata. Keep the visible OpenStreetMap attribution. The public tile service has a usage policy and is not an unlimited production CDN; review https://operations.osmfoundation.org/policies/tiles/ before deploying high-traffic usage. Satellite imagery and premium terrain styles are intentionally not included.

## Video export notes

The export is a WebM recording of the map canvas, not the surrounding controls or browser interface. It uses `canvas.captureStream()` and `MediaRecorder`; browser and device support vary. The replay automatically stops recording at its final point and triggers the download. MP4 transcoding, titles and captions are not currently included.

## Data format and limitations

Timeline export formats can vary by Google account, export date and platform. The parser handles common semantic segment and legacy structures, but should be tested against a redacted sample from the actual export before claiming universal compatibility. Distance is the sum of straight-line great-circle distances between recorded points, not road distance. Sparse or noisy records can make it differ from actual travel.

## Quality checks

```bash
npm run format:check
npm run lint
npm run test
npm run build
```

## Privacy

The selected JSON file is read using the browser File API and parsed in memory. The app has no TraceEarth backend or database. OpenStreetMap's tile service receives normal tile requests and associated network metadata.

## License

MIT for this project. Third-party map styles, imagery, terrain data and assets retain their own licenses and attribution requirements.
