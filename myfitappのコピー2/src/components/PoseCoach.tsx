'use client';

import { useState } from 'react';

export default function PoseCoach() {
  const [isCameraActive, setIsCameraActive] = useState(false);

  return (
    <div className="bg-white rounded shadow p-6">
      <h2 className="text-2xl font-bold mb-4">AI 姿勢コーチ</h2>

      <div className="bg-gray-900 text-white p-8 rounded text-center mb-4">
        {isCameraActive ? (
          <div>
            <p className="text-sm text-gray-400">カメラが起動しています...</p>
            <div className="mt-4 bg-gray-800 h-80 rounded flex items-center justify-center">
              <p className="text-gray-500">[カメラ映像エリア - MVP では UI 雛形]</p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-lg mb-4">カメラを使って、あなたのフォームをチェック！</p>
            <div className="bg-gray-800 h-80 rounded flex items-center justify-center mb-4">
              <p className="text-gray-500">カメラはまだ起動していません</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setIsCameraActive(!isCameraActive)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {isCameraActive ? 'カメラを停止' : 'カメラを起動'}
        </button>
      </div>

      {/* フィードバック表示（モック） */}
      <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
        <p className="font-semibold text-yellow-800">フィードバック（AI 分析予定）</p>
        <p className="text-sm text-yellow-700 mt-2">
          カメラを起動すると、リアルタイムで姿勢をチェックします。
        </p>
      </div>
    </div>
  );
}
