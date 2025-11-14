'use client';

import Nav from '@/components/Nav';
import PoseCoach from '@/components/PoseCoach';

export default function CoachPage() {
  return (
    <div>
      <Nav />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">AI フォームコーチ</h1>
        <PoseCoach />
      </div>
    </div>
  );
}
