export interface TrainingSession {
  id: string;
  userId: string;
  date: string;
  exercise: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number; // 分
  notes: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  height: number; // cm
  weight: number; // kg
  targetWeight?: number; // kg
  focusMuscles: string[]; // 部位: chest, back, legs, arms など
  goal: string; // 目標
  targetDate: string; // 目標期限
}

export function calculateBMI(height: number, weight: number): number {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

export function estimateCalorieNeeds(weight: number, activityLevel: number): number {
  // Harris-Benedict Formula を使用
  const basalMetabolicRate = 10 * weight + 6.25 * 175 - 5 * 30 + 5; // 簡略化
  return basalMetabolicRate * activityLevel;
}
