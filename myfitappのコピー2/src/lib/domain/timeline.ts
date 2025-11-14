export interface TimelineEntry {
  id: string;
  userId: string;
  date: string;
  type: 'workout' | 'progress' | 'milestone';
  title: string;
  description: string;
  imageUrl?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  createdAt: string;
}

export interface ProgressReport {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  weightChange: number;
  bodyFatChange?: number;
  achievements: string[];
  generatedAt: string;
}

export function groupTimelineByDate(entries: TimelineEntry[]): Record<string, TimelineEntry[]> {
  return entries.reduce(
    (acc, entry) => {
      const date = entry.date.split('T')[0];
      if (!acc[date]) acc[date] = [];
      acc[date].push(entry);
      return acc;
    },
    {} as Record<string, TimelineEntry[]>
  );
}
