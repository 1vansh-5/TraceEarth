import type { StyleSpecification } from 'maplibre-gl';

export type MapStyleOption = {
  id: 'streets';
  label: string;
  description: string;
  style: StyleSpecification;
};

// API-key-free OpenStreetMap raster tiles rendered by MapLibre.
// Keep visible attribution and follow the public tile server usage policy.
export const mapStyles: MapStyleOption[] = [
  {
    id: 'streets',
    label: 'OpenStreetMap',
    description: 'Free community street map',
    style: {
      version: 8,
      sources: {
        'openstreetmap-raster': {
          type: 'raster',
          tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
        },
      },
      layers: [
        {
          id: 'openstreetmap-raster-layer',
          type: 'raster',
          source: 'openstreetmap-raster',
          minzoom: 0,
          maxzoom: 19,
        },
      ],
    },
  },
];
