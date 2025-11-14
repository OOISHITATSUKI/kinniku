# SpartaX - AI 筋トレコーチアプリ

あなた専用の AI パーソナルトレーナー。毎日のフィットネス目標をサポートします。

## 🚀 クイックスタート

### インストール
```bash

cat > README.md << 'EOF'
# SpartaX - AI 筋トレコーチアプリ

あなた専用の AI パーソナルトレーナー。毎日のフィットネス目標をサポートします。

## 🚀 クイックスタート

### インストール
```bash
# リポジトリをクローン
git clone <repository-url>
cd myfitapp

# 依存パッケージをインストール
npm install

# 環境変数を設定
cp .env.example .env.local
# .env.local を編集して、API キーを設定
```

### 開発サーバー起動
```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

---

## 📋 主な機能

- ✅ **プロフィール管理** - 身長、体重、目標を設定
- ✅ **食事管理** - 栄養バランスを計算
- ✅ **進捗タイムライン** - トレーニング記録を表示
- ✅ **AI フォームコーチ** - 姿勢をチェック
- ✅ **料金プラン** - Free/Pro/Premium

---

## 🛠️ 技術スタック

- **フロントエンド：** Next.js 16, React 19, TypeScript, Tailwind CSS
- **バックエンド：** Next.js API Routes
- **データベース：** Supabase (PostgreSQL)
- **支払い：** Stripe
- **通知：** LINE Messaging API

---

## 📁 プロジェクト構造
```
app/              # ページとAPI ルート
├── page.tsx      # ホーム
├── diet/         # 食事管理
├── timeline/     # タイムライン
├── coach/        # フォームコーチ
├── pricing/      # 料金表
└── api/          # API ルート

src/
├── components/   # React コンポーネント
├── lib/          # ユーティリティ・ライブラリ
└── lib/domain/   # ビジネスロジック
```

---

## 🔐 環境変数

`.env.local` ファイルを作成して、以下を設定してください：
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
LINE_CHANNEL_ACCESS_TOKEN=
```

詳細は `PROJECT_DOCUMENTATION.md` を参照してください。

---

## 📝 利用可能なコマンド

| コマンド | 説明 |
|---|---|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | 本番ビルド |
| `npm start` | 本番サーバー起動 |
| `npm run lint` | ESLint 実行 |

---

## 🧪 API テスト
```bash
# 食材プリセット取得
curl http://localhost:3000/api/presets/foods

# ユーザープラン取得
curl http://localhost:3000/api/users/user123/plan
```

---

## 📚 ドキュメント

詳細なプロジェクトドキュメントは `PROJECT_DOCUMENTATION.md` を参照してください。

---

## 🤝 貢献

このプロジェクトはオープンな開発です。改善提案やバグ報告は Issue で承り付けます。

---

## 📄 ライセンス

MIT License

---

## 👤 開発者

オオイシタツキ (2025年11月)

