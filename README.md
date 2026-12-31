# TraceEarth

TraceEarth turns a Google Maps Timeline JSON export into an animated map replay and downloadable WebM video.

## Run locally

```bash
npm install
npm run dev
```

The app uses API-key-free OpenStreetMap street tiles with MapLibre GL JS. Timeline JSON is parsed locally in the browser; there is no TraceEarth login, backend or database. Map tiles are requested from OpenStreetMap, whose public tile service has usage limits and attribution requirements: https://operations.osmfoundation.org/policies/tiles/.

The video export records the map canvas as WebM using browser MediaRecorder support. Browser/device compatibility varies.
