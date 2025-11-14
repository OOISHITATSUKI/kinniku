'use client';

import Nav from '@/components/Nav';
import TimelineCard from '@/components/TimelineCard';
import { TimelineEntry } from '@/lib/domain/timeline';

export default function TimelinePage() {
  // モックデータ
  const mockEntries: TimelineEntry[] = [
    {
      id: '1',
      userId: 'user1',
      date: '2025-11-13T10:00:00Z',
      type: 'workout',
      title: 'チェストデイ完了！',
      description: 'ベンチプレス 5セット × 5回 を完了しました。素晴らしい成果です！',
      imageUrl: '',
      createdAt: '2025-11-13T10:00:00Z',
    },
    {
      id: '2',
      userId: 'user1',
      date: '2025-11-12T18:00:00Z',
      type: 'progress',
      title: '1週間の進捗報告',
      description: '体重: 70kg → 69.5kg (-0.5kg) | 体脂肪率: 18% → 17.5%',
      beforeImageUrl: '',
      afterImageUrl: '',
      createdAt: '2025-11-12T18:00:00Z',
    },
    {
      id: '3',
      userId: 'user1',
      date: '2025-11-10T09:00:00Z',
      type: 'milestone',
      title: '10日連続達成！',
      description: '継続は力なり！毎日のチャレンジを10日間クリアしました。',
      createdAt: '2025-11-10T09:00:00Z',
    },
  ];

  return (
    <div>
      <Nav />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">進捗タイムライン</h1>
        <div className="space-y-4">
          {mockEntries.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </div>
  );
}
