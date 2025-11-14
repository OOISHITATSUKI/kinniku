'use client';

import Nav from '@/components/Nav';
import { useState } from 'react';

export default function Home() {
  const [profile, setProfile] = useState({
    name: '',
    height: '',
    weight: '',
    targetWeight: '',
    goal: '',
    targetDate: '',
    focusMuscles: [] as string[],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleMuscleToggle = (muscle: string) => {
    setProfile({
      ...profile,
      focusMuscles: profile.focusMuscles.includes(muscle)
        ? profile.focusMuscles.filter((m) => m !== muscle)
        : [...profile.focusMuscles, muscle],
    });
  };

  return (
    <div>
      <Nav />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">SpartaX へようこそ！</h1>

        <div className="grid grid-cols-2 gap-8">
          {/* プロフィール入力 */}
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">プロフィール設定</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">名前</label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleInputChange}
                  className="w-full border rounded px-3 py-2"
                  placeholder="あなたの名前"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">身長 (cm)</label>
                  <input
                    type="number"
                    name="height"
                    value={profile.height}
                    onChange={handleInputChange}
                    className="w-full border rounded px-3 py-2"
                    placeholder="170"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">体重 (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    value={profile.weight}
                    onChange={handleInputChange}
                    className="w-full border rounded px-3 py-2"
                    placeholder="70"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">目標体重 (kg)</label>
                <input
                  type="number"
                  name="targetWeight"
                  value={profile.targetWeight}
                  onChange={handleInputChange}
                  className="w-full border rounded px-3 py-2"
                  placeholder="65"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">目標</label>
                <input
                  type="text"
                  name="goal"
                  value={profile.goal}
                  onChange={handleInputChange}
                  className="w-full border rounded px-3 py-2"
                  placeholder="1年で体重-10kg & 腹筋を割る"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">目標期限</label>
                <input
                  type="date"
                  name="targetDate"
                  value={profile.targetDate}
                  onChange={handleInputChange}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <button className="w-full bg-blue-500 text-white py-2 rounded font-semibold hover:bg-blue-600">
                プロフィールを保存
              </button>
            </div>
          </div>

          {/* フォーカス部位選択 */}
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">鍛えたい部位</h2>

            <div className="grid grid-cols-2 gap-3">
              {['胸', '背中', '肩', '腕', '脚', '腹筋'].map((muscle) => (
                <button
                  key={muscle}
                  onClick={() => handleMuscleToggle(muscle)}
                  className={`py-3 rounded font-semibold transition ${
                    profile.focusMuscles.includes(muscle)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {muscle}
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded">
              <p className="text-sm font-semibold text-gray-700">選択済み部位:</p>
              <p className="text-lg text-blue-600 font-bold">
                {profile.focusMuscles.join(', ') || 'なし'}
              </p>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded">
              <p className="text-sm font-semibold text-green-700">✓ プロフィールを入力することで、</p>
              <p className="text-sm font-semibold text-green-700">AI があなた専用のメニューを生成します！</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
