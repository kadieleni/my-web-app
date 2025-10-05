export interface DurationBucket {
  label: string;
  minDays: number;
  maxDays: number;
}

export const DURATION_BUCKETS: DurationBucket[] = [
  { label: '< 1 day', minDays: 0, maxDays: 1 },
  { label: '< week', minDays: 1, maxDays: 7 },
  { label: '1 – 2 weeks', minDays: 7, maxDays: 15 },
  { label: '2 – 4 weeks', minDays: 15, maxDays: 31 },
  { label: '1 - 6 months', minDays: 31, maxDays: 183 },
  { label: '> 6 months', minDays: 183, maxDays: Infinity }
];