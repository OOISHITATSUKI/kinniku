'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Nav() {
  const [language, setLanguage] = useState('ja');

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ロゴ */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-400">
              SpartaX
            </Link>
          </div>

          {/* メニュー */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-blue-400 transition">
              {language === 'ja' ? 'ホーム' : 'Home'}
            </Link>
            <Link href="/diet" className="hover:text-blue-400 transition">
              {language === 'ja' ? '食事管理' : 'Diet'}
            </Link>
            <Link href="/timeline" className="hover:text-blue-400 transition">
              {language === 'ja' ? 'タイムライン' : 'Timeline'}
            </Link>
            <Link href="/coach" className="hover:text-blue-400 transition">
              {language === 'ja' ? 'フォームコーチ' : 'Coach'}
            </Link>
            <Link href="/pricing" className="hover:text-blue-400 transition">
              {language === 'ja' ? '料金' : 'Pricing'}
            </Link>
          </div>

          {/* 言語切り替え */}
          <div className="flex space-x-2">
            <button
              onClick={() => setLanguage('ja')}
              className={`px-3 py-1 rounded ${language === 'ja' ? 'bg-blue-500' : 'bg-gray-700'}`}
            >
              日本語
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded ${language === 'en' ? 'bg-blue-500' : 'bg-gray-700'}`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
