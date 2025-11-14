# SpartaX - AI 筋トレコーチアプリ MVP ドキュメント

## プロジェクト概要

SpartaX は、ストイックに身体を鍛えたい初心者から中級者のための AI 搭載筋トレコーチアプリです。

**開発完了日：** 2025年11月14日
**フェーズ：** MVP (Minimum Viable Product)
**技術スタック：** Next.js 16 + React 19 + TypeScript + Tailwind CSS + Supabase + Stripe

---

## MVP 機能一覧

### ✅ 完成した機能

1. **プロフィール管理ページ** (`app/page.tsx`)
   - 基本情報入力（身長、体重、目標体重、目標期限）
   - 鍛えたい部位の選択
   - プロフィール保存機能

2. **食事管理ページ** (`app/diet/page.tsx`)
   - 食材プリセット表示
   - 栄養計算（P/F/C/kcal）
   - 選択済み食材の管理

3. **進捗タイムラインページ** (`app/timeline/page.tsx`)
   - ワークアウト記録の時系列表示
   - 進捗レポート表示
   - マイルストーン表示

4. **AI フォームコーチページ** (`app/coach/page.tsx`)
   - カメラ起動 UI（MVP では雛形）
   - 姿勢推定フィードバック表示（モック）
   - フォーム指導メッセージ

5. **料金プランページ** (`app/pricing/page.tsx`)
   - Free/Pro/Premium の3段階プラン表示
   - プラン別機能一覧
   - 購入ボタン

6. **ナビゲーションバー** (`src/components/Nav.tsx`)
   - 各ページへのリンク
   - 言語切り替え機能（日本語/英語）

### ✅ 実装済み API

| エンドポイント | メソッド | 説明 |
|---|---|---|
| `/api/presets/foods` | GET | 食材プリセット取得 |
| `/api/timeline/regenerate` | POST | タイムライン画像再生成（モック） |
| `/api/notifications/push` | POST | LINE 通知送信（モック） |
| `/api/payments/create-checkout-session` | POST | Stripe チェックアウト作成 |
| `/api/payments/webhook` | POST | Stripe ウェブフック処理 |
| `/api/users/[uid]/plan` | GET | ユーザープラン取得 |

### ✅ ドメインロジック

- **diet.ts** - 食事管理ロジック（栄養計算）
- **training.ts** - トレーニング記録・プロフィール管理
- **timeline.ts** - タイムライン整理機能

---

## プロジェクト構造
```
myfitapp/
├── app/
│   ├── layout.tsx           # ルートレイアウト
│   ├── page.tsx             # ホーム/プロフィールページ
│   ├── diet/page.tsx        # 食事管理ページ
│   ├── timeline/page.tsx    # タイムラインページ
│   ├── coach/page.tsx       # フォームコーチページ
│   ├── pricing/page.tsx     # 料金表ページ
│   └── api/
│       ├── presets/foods/route.ts
│       ├── timeline/regenerate/route.ts
│       ├── notifications/push/route.ts
│       ├── payments/
│       │   ├── create-checkout-session/route.ts
│       │   └── webhook/route.ts
│       └── users/[uid]/plan/route.ts
├── src/
│   ├── components/
│   │   ├── Nav.tsx                 # ナビゲーション
│   │   ├── PresetFoodPicker.tsx    # 食材ピッカー
│   │   ├── TimelineCard.tsx        # タイムラインカード
│   │   ├── PoseCoach.tsx           # フォームコーチUI
│   │   └── PricingTable.tsx        # 価格表
│   └── lib/
│       ├── supabaseClient.ts       # Supabase 設定
│       ├── auth.ts                 # 認証関数
│       ├── i18n.ts                 # 国際化設定
│       ├── stripe.ts               # Stripe 設定
│       └── domain/
│           ├── diet.ts             # 食事ドメインロジック
│           ├── training.ts         # トレーニングロジック
│           └── timeline.ts         # タイムラインロジック
├── public/
│   └── locales/               # 翻訳ファイル（予定）
│       ├── ja/
│       └── en/
├── .env.local                 # 環境変数（ローカル）
├── tsconfig.json              # TypeScript 設定
├── next.config.ts             # Next.js 設定
└── package.json               # 依存パッケージ
```

---

## 環境変数設定（.env.local）

MVP では以下の環境変数が使用されます：
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# LINE Messaging API
LINE_CHANNEL_ACCESS_TOKEN=your_line_channel_access_token
LINE_CHANNEL_SECRET=your_line_channel_secret

# Payment URLs
PAYMENT_SUCCESS_URL=http://localhost:3000/success
PAYMENT_CANCEL_URL=http://localhost:3000/cancel
```

---

## 使用技術・パッケージ

### フロントエンド
- **Next.js 16** - React フレームワーク
- **React 19** - UI ライブラリ
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング

### バックエンド・外部サービス
- **Supabase** - データベース・認証
- **Stripe** - 支払い処理
- **LINE Messaging API** - プッシュ通知
- **Axios** - HTTP クライアント
- **SWR** - データ取得ライブラリ

---

## 開発サーバーの起動
```bash
npm run dev
```

ブラウザで `http://localhost:3000` にアクセスしてください。

---

## ビルド・デプロイ
```bash
npm run build
npm start
```

---

## 次のフェーズで実装予定の機能

### Phase 2: Supabase 連携
- [ ] Supabase データベーススキーマ作成
- [ ] ユーザー認証完全実装（Google/LINE ログイン）
- [ ] プロフィール・トレーニング記録 DB 保存

### Phase 3: AI 機能強化
- [ ] GPT-4 API 統合（筋トレメニュー生成）
- [ ] 画像解析 API（姿勢推定）
- [ ] LINE Bot 自動コーチング

### Phase 4: 支払い・通知完全実装
- [ ] Stripe 本番環境設定
- [ ] LINE Messaging API 完全連携
- [ ] ウェブフック処理実装

### Phase 5: デザイン・UX 改善
- [ ] CSS カスタマイズ
- [ ] レスポンシブデザイン最適化
- [ ] ダークモード対応

---

## よくある質問 (FAQ)

**Q: ローカルでテストするには？**
A: `npm run dev` で開発サーバー起動後、`http://localhost:3000` でテストしてください。

**Q: API をテストするには？**
A: Postman や curl でエンドポイントをテストできます。例：
```bash
curl http://localhost:3000/api/presets/foods
```

**Q: 環境変数の設定方法は？**
A: `.env.local` ファイルを編集して、各 API キーを設定してください。

---

## トラブルシューティング

**ページが表示されない場合：**
1. 開発サーバーが起動しているか確認（`npm run dev`）
2. ブラウザキャッシュをクリア（Cmd+Shift+Delete）
3. ターミナルエラーを確認

**API エラーが出る場合：**
1. 環境変数が正しく設定されているか確認
2. ネットワーク接続を確認
3. サーバー再起動（Ctrl+C で終了後、`npm run dev`）

---

## 連絡先・サポート

プロジェクト管理者：オオイシタツキ

