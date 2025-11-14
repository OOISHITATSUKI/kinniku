'use client';

export default function PricingTable() {
  const plans = [
    {
      name: 'Free',
      price: '¥0',
      features: [
        'プロフィール管理',
        '食材プリセット',
        'タイムライン表示',
        '7日間の無料体験',
      ],
    },
    {
      name: 'Pro',
      price: '¥980',
      period: '/月',
      features: [
        'すべての Free 機能',
        'AI 筋トレメニュー生成',
        'LINE 通知',
        'AI 姿勢推定コーチ',
      ],
      highlighted: true,
    },
    {
      name: 'Premium',
      price: '¥2,980',
      period: '/月',
      features: [
        'すべての Pro 機能',
        'AI 画像合成レポート',
        '自動 AI チャットコーチング',
        '優先サポート',
      ],
    },
  ];

  return (
    <div className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-lg shadow-lg overflow-hidden transition transform hover:scale-105 ${
              plan.highlighted ? 'ring-2 ring-blue-500 scale-105' : ''
            }`}
          >
            <div className={`p-6 ${plan.highlighted ? 'bg-blue-500 text-white' : 'bg-gray-50'}`}>
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-sm">{plan.period}</span>}
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-6 w-full py-2 rounded font-semibold transition ${
                  plan.highlighted
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {plan.name === 'Free' ? '今すぐ始める' : '購読する'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
