'use client';

import { FOOD_PRESETS, calculateNutrition } from '@/lib/domain/diet';
import { useState } from 'react';

export default function PresetFoodPicker() {
  const [selectedFoods, setSelectedFoods] = useState<typeof FOOD_PRESETS>([]);

  const handleAddFood = (food: typeof FOOD_PRESETS[0]) => {
    setSelectedFoods([...selectedFoods, food]);
  };

  const handleRemoveFood = (id: string) => {
    setSelectedFoods(selectedFoods.filter((f) => f.id !== id));
  };

  const nutrition = calculateNutrition(selectedFoods);

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* プリセット一覧 */}
      <div>
        <h3 className="text-lg font-bold mb-4">食材プリセット</h3>
        <div className="space-y-2">
          {FOOD_PRESETS.map((food) => (
            <button
              key={food.id}
              onClick={() => handleAddFood(food)}
              className="w-full text-left p-3 bg-gray-100 hover:bg-blue-100 rounded transition"
            >
              {food.name}
              <span className="text-sm text-gray-600 ml-2">
                ({food.calories} kcal)
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 選択済み食材と栄養情報 */}
      <div>
        <h3 className="text-lg font-bold mb-4">本日の栄養</h3>
        <div className="bg-white border-2 border-gray-200 p-4 rounded">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">タンパク質</p>
              <p className="text-2xl font-bold">{nutrition.protein.toFixed(1)}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">脂質</p>
              <p className="text-2xl font-bold">{nutrition.fat.toFixed(1)}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">炭水化物</p>
              <p className="text-2xl font-bold">{nutrition.carbs.toFixed(1)}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">カロリー</p>
              <p className="text-2xl font-bold">{nutrition.calories.toFixed(0)} kcal</p>
            </div>
          </div>

          {/* 選択済み食材リスト */}
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              選択済み：{selectedFoods.length}件
            </p>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {selectedFoods.map((food, index) => (
                <div
                  key={index}
                  className="flex justify-between text-sm p-2 bg-gray-50 rounded"
                >
                  <span>{food.name}</span>
                  <button
                    onClick={() => handleRemoveFood(food.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    削除
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
