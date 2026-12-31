import { describe, expect, it } from 'vitest';
import { filterByDates, parseTimeline, totalDistanceKm } from './timeline';

describe('parseTimeline', () => {
  it('parses semantic segments with E7 coordinates', () => {
    const points = parseTimeline({
      semanticSegments: [
        {
          startTime: '2024-01-01T09:00:00Z',
          visit: {
            topCandidate: {
              placeLocation: { latitudeE7: 280000000, longitudeE7: 770000000 },
            },
          },
        },
      ],
    });

    expect(points).toHaveLength(1);
    expect(points[0].coordinate.latitude).toBe(28);
    expect(points[0].coordinate.longitude).toBe(77);
    expect(points[0].kind).toBe('visit');
  });

  it('supports legacy latitude/longitude records', () => {
    const points = parseTimeline({ locations: [{ timestamp: '2024-01-01T09:00:00Z', latitude: 28, longitude: 77 }] });
    expect(points).toHaveLength(1);
    expect(points[0].coordinate).toEqual({ latitude: 28, longitude: 77 });
  });

  it('sorts and deduplicates points', () => {
    const points = parseTimeline({
      locations: [
        { timestamp: '2024-01-02T09:00:00Z', latitude: 29, longitude: 78 },
        { timestamp: '2024-01-01T09:00:00Z', latitude: 28, longitude: 77 },
        { timestamp: '2024-01-01T09:00:00Z', latitude: 28, longitude: 77 },
      ],
    });
    expect(points).toHaveLength(2);
    expect(points[0].coordinate.latitude).toBe(28);
  });

  it('filters inclusive date boundaries', () => {
    const points = parseTimeline({
      locations: [
        { timestamp: '2024-01-01T10:00:00Z', latitude: 28, longitude: 77 },
        { timestamp: '2024-01-02T10:00:00Z', latitude: 29, longitude: 78 },
      ],
    });
    expect(filterByDates(points, '2024-01-02', '2024-01-02')).toHaveLength(1);
  });

  it('calculates reasonable travel distance', () => {
    const points = parseTimeline({
      locations: [
        { timestamp: '2024-01-01T10:00:00Z', latitude: 0, longitude: 0 },
        { timestamp: '2024-01-01T11:00:00Z', latitude: 0, longitude: 1 },
      ],
    });
    expect(totalDistanceKm(points)).toBeGreaterThan(110);
    expect(totalDistanceKm(points)).toBeLessThan(112);
  });
});
