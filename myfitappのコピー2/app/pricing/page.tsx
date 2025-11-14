'use client';

import Nav from '@/components/Nav';
import PricingTable from '@/components/PricingTable';

export default function PricingPage() {
  return (
    <div>
      <Nav />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">料金プラン</h1>
        <p className="text-gray-600 mb-8">
          あなたのフィットネス目標に合わせて、最適なプランを選択してください。
        </p>
        <PricingTable />
      </div>
    </div>
  );
}
