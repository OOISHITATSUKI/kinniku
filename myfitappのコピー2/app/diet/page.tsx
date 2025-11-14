'use client';

import Nav from '@/components/Nav';
import PresetFoodPicker from '@/components/PresetFoodPicker';

export default function DietPage() {
  return (
    <div>
      <Nav />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">食事管理</h1>
        <PresetFoodPicker />
      </div>
    </div>
  );
}
