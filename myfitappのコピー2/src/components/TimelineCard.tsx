'use client';

import { TimelineEntry } from '@/lib/domain/timeline';

interface TimelineCardProps {
  entry: TimelineEntry;
}

export default function TimelineCard({ entry }: TimelineCardProps) {
  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      workout: 'ワークアウト',
      progress: '進捗',
      milestone: 'マイルストーン',
    };
    return labels[type] || type;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      workout: 'bg-blue-100 text-blue-800',
      progress: 'bg-green-100 text-green-800',
      milestone: 'bg-yellow-100 text-yellow-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white border-l-4 border-blue-500 p-4 rounded shadow mb-4">
      <div className="flex justify-between items-start">
        <div>
          <span className={`inline-block px-2 py-1 rounded text-sm font-semibold ${getTypeColor(entry.type)}`}>
            {getTypeLabel(entry.type)}
          </span>
          <h3 className="text-lg font-bold mt-2">{entry.title}</h3>
          <p className="text-gray-600 text-sm">{entry.date}</p>
        </div>
      </div>
      <p className="text-gray-700 mt-3">{entry.description}</p>

      {/* 画像表示 */}
      {entry.imageUrl && (
        <img src={entry.imageUrl} alt={entry.title} className="mt-3 rounded w-full max-h-64 object-cover" />
      )}

      {/* Before/After 比較 */}
      {entry.beforeImageUrl && entry.afterImageUrl && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <p className="text-xs text-gray-500">Before</p>
            <img src={entry.beforeImageUrl} alt="Before" className="rounded" />
          </div>
          <div>
            <p className="text-xs text-gray-500">After</p>
            <img src={entry.afterImageUrl} alt="After" className="rounded" />
          </div>
        </div>
      )}
    </div>
  );
}
