export interface FoodItem {
  id: string;
  name: string;
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
}

export interface DailyNutrition {
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
}

export function calculateNutrition(foods: FoodItem[]): DailyNutrition {
  return foods.reduce(
    (acc, food) => ({
      protein: acc.protein + food.protein,
      fat: acc.fat + food.fat,
      carbs: acc.carbs + food.carbs,
      calories: acc.calories + food.calories,
    }),
    { protein: 0, fat: 0, carbs: 0, calories: 0 }
  );
}

// 食材プリセット
export const FOOD_PRESETS: FoodItem[] = [
  { id: '1', name: 'チキンブレスト（100g）', protein: 31, fat: 3.6, carbs: 0, calories: 165 },
  { id: '2', name: '白米（150g）', protein: 3.75, fat: 0.3, carbs: 54.6, calories: 234 },
  { id: '3', name: '卵（1個）', protein: 6.3, fat: 5.3, carbs: 0.6, calories: 78 },
  { id: '4', name: 'ブロッコリー（100g）', protein: 2.8, fat: 0.4, carbs: 7, calories: 34 },
  { id: '5', name: 'プロテインパウダー（30g）', protein: 25, fat: 1.5, carbs: 3, calories: 120 },
];
