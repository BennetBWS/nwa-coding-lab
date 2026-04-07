# 🚀 NWA Coding Lab — HANDOFF (Claude Code向け引き継ぎ)

> このドキュメントは、Web版Claudeで設計・初期構築したプロジェクトをClaude Codeで継続するための引き継ぎ書です。Claude Codeで作業開始時、まずこのファイルを読み込んでください。

---

## 📌 プロジェクト概要

### What
**NWA Coding Lab** — Next World Academy（NWA）受講生向けの模写コーディング練習サイト。code-jump.com の業種特化版という位置付け。

### Why
既存の模写サイト（code-jump等）は「難易度別」のみで、業種別の整理がない。NWAの「実案件で稼げる」コンセプトに合わせて、**業種カテゴリ × 難易度マトリクス**で構成する。生徒が「このサイトを完成させれば◯◯系の案件が取れる」と明確に理解できる設計。

### Who
- **対象ユーザー**：NWA受講生（プログラミング未経験〜初学者）
- **管理者**：Tec（NWA代表、本プロジェクト発注者）

### Key Differentiator
1. クラウドワークス案件分布をカバーする業種別カタログ（28課題）
2. 各課題に「想定単価」「クライアント提案ポイント」「単価アップのコツ」を明記
3. オリジナルデザインで剽窃リスクなし
4. 将来的に nwa-lms と統合可能なNext.js + Supabase構成

---

## 🛠 技術スタック

### 確定事項
- **フレームワーク**：Next.js 14（App Router）
- **言語**：TypeScript
- **スタイリング**：Tailwind CSS
- **デプロイ**：Vercel
- **Phase 2で追加予定**：Supabase（DB）, NextAuth v5（認証）, Prisma（ORM）

### 既存LMSとの関係
Tecは既に `nwa-lms` を運用中（Next.js 14 + Prisma + NextAuth v5 + Supabase）。本プロジェクトは独立リポジトリで開始し、将来的に同じLMSに統合する可能性あり。スタックを揃えてあるので統合は容易。

---

## 📁 フォルダ構造

```
nwa-coding-lab/
├── HANDOFF.md                       ← このファイル
├── INITIAL_PROMPT.md                ← Claude Codeに最初に渡すプロンプト
├── README.md                        ← プロジェクトREADME
│
├── metadata/
│   └── challenges.json              ✅ 28課題のシングルソースオブトゥルース
│
├── practice-sites/                  ← 生徒が模写する対象サイト（HTML/CSS/JS）
│   ├── F01-morning-brew/            ✅ リファレンス実装（完成）
│   │   ├── index.html
│   │   ├── css/style.css
│   │   ├── images/README.md
│   │   └── README.md                ← 課題ブリーフ（要件 + 学習ポイント + 案件獲得）
│   │
│   └── （残り27課題は未着手）
│
└── app/                              ← Next.js 14 アプリ本体
    ├── package.json                  ✅
    ├── tsconfig.json                 ✅
    ├── next.config.js                ✅
    ├── tailwind.config.js            ✅
    ├── postcss.config.js             ✅
    └── lib/
        ├── types.ts                  ✅ 型定義
        └── data.ts                   ✅ メタデータ読み込みヘルパー
    （app/layout.tsx, app/page.tsx, components/ 等は未着手）
```

---

## 🎯 28課題カタログ

詳細は `metadata/challenges.json` を参照。

### 🍽 飲食・店舗系（5課題）案件需要★★★★★
- F01 Morning Brew（カフェ/入門）✅ 完成
- F02 酒蔵 蛍（居酒屋/初級）
- F03 Trattoria Sole（イタリアン/中級）
- F04 麺屋 雷神（ラーメン/中級）
- F05 Boulangerie Lune（ベーカリー/上級）

### 🏢 企業・コーポレート系（6課題）案件需要★★★★★
- C01 Bennet Tech（IT/初級）
- C02 匠工務店（建設/初級）
- C03 山田税理士事務所（士業/中級）
- C04 Aoyama Clinic（医療/中級）
- C05 Sakura不動産（不動産/上級）
- C06 株式会社モノづくり（製造/上級）

### 🛒 EC・通販系（5課題）案件需要★★★★
- E01 TOTE & CO（アパレル/初級）
- E02 Forest Tea（お茶通販/中級）
- E03 HOME LIVING（家具/中級）
- E04 GLOW Serum（化粧品D2C/上級）
- E05 Craft Beer Box（サブスク/上級）

### 📰 メディア・ブログ系（4課題）案件需要★★★
- M01 Daily Note（個人ブログ/初級）
- M02 TRIP LOG（旅行ブログ/中級）
- M03 TECH PRESS（ITニュース/上級）
- M04 Recipe Box（レシピ/上級）

### 💄 サービス・美容系（4課題）案件需要★★★★
- S01 hair salon LUNA（美容室/初級）
- S02 PILATES STUDIO（フィットネス/中級）
- S03 Wedding Belle（結婚式場/上級）
- S04 Eikaiwa First（英会話/上級）

### 🎨 ポートフォリオ・LP系（4課題）案件需要★★★
- P01 My Profile（自己紹介/入門）
- P02 Lens Gallery（フォト/入門）
- P03 Designer Folio（デザイナー/中級）
- P04 Seminar 2026（イベントLP/中級）

---

## 🎨 デザイン哲学

### Practice Sites（HTML/CSS課題）
- **オリジナルデザイン**で剽窃リスクなし
- **業種に合った世界観**を毎回作る（カフェなら温かみ、士業なら信頼感、D2Cなら洗練）
- **初学者でも完成できる難易度**を保ちつつ、**ポートフォリオに使える品質**を目指す
- **CSS変数でカラー管理**、**Google Fontsで日本語+英語**、**モバイルファーストレスポンシブ**

### Next.js App（NWA Coding Lab本体）
- **ダークモード基調**（NWAブランド：#0A0A0F ベース、#00E5A0 アクセント）
- **マグネティック・エディトリアル**な雰囲気（Cormorant Garamond × Inter × Noto Sans JP）
- **カテゴリごとに色分け**（飲食=オレンジ、企業=ブルー、EC=グリーン...）
- **タイポグラフィで魅せる**、過度なアニメーションは避ける

---

## 📐 命名規則

### Challenge ID
`{Category}{Number}` 形式（例: `F01`, `C03`, `E05`）
- F = Food, C = Corporate, E = EC, M = Media, S = Service, P = Portfolio

### Folder Slug
`{ID}-{kebab-case-slug}` 形式（例: `F01-morning-brew`, `C03-yamada-tax`）

### Component Naming（Next.js）
- Pascal Case（例: `ChallengeCard`, `CategoryGrid`）
- Server Component優先、必要な場所だけ`'use client'`

---

## 📝 F01リファレンス実装の特徴

`practice-sites/F01-morning-brew/` を読めば、残り27課題のテンプレート構造が分かる。

### ファイル構成（必須）
1. `index.html` — 完成形のHTML
2. `css/style.css` — 完成形のCSS
3. `images/README.md` — 使用画像URL一覧と素材ガイド
4. `README.md` — 課題ブリーフ
   - 課題概要 / 完成イメージ / デザイン仕様 / 実装要件 / 進め方 / 学習ポイント
   - **💼 案件獲得への応用**（受注例、想定単価、提案ポイント、単価アップのコツ）

### F01の品質基準
- HTML 約200行（セマンティック）
- CSS 約480行（CSS変数、レスポンシブ込み）
- 画像はUnsplash URL（商用OK）
- ダミーコンテンツも実在カフェレベルの質感

**残り27課題はこの品質を維持して量産する。**

---

## 🗺 残タスク

### Phase 1: Next.js アプリ完成（最優先）
- [ ] `app/app/layout.tsx` — ルートレイアウト、フォント、メタデータ
- [ ] `app/app/globals.css` — Tailwind base + カスタムCSS変数
- [ ] `app/app/page.tsx` — トップページ（ヒーロー + カテゴリグリッド + 全課題リスト）
- [ ] `app/app/challenges/[slug]/page.tsx` — 課題詳細（generateStaticParamsで全28対応）
- [ ] `app/app/categories/[id]/page.tsx` — カテゴリ別一覧
- [ ] `app/components/Header.tsx`
- [ ] `app/components/ChallengeCard.tsx`
- [ ] `app/components/CategoryBadge.tsx`
- [ ] `app/components/LevelBadge.tsx`
- [ ] `app/components/Footer.tsx`
- [ ] practice-sitesの静的配信（`public/practice-sites/` にコピー or symlink）
- [ ] OGP画像生成（next/og）

### Phase 2: 残り27課題の量産
カテゴリごとにバッチ処理推奨。1セッション5〜8課題ずつ。

優先順位（案件需要 × 学習効果順）：
1. **F02-F05**（飲食残り4）
2. **C01, C02**（企業初級2）
3. **E01, E02**（EC入口2）
4. **P01, P02**（ポートフォリオ入門2）
5. **S01, M01**（サービス・メディア入門）
6. 中級・上級は後半

各課題で必ず作るもの：index.html / css/style.css / images/README.md / README.md（F01テンプレ準拠）

### Phase 3: デプロイ＆認証
- [ ] Vercelデプロイ
- [ ] カスタムドメイン設定
- [ ] Supabaseプロジェクト作成
- [ ] Prismaスキーマ（User, Progress, Bookmark）
- [ ] NextAuth v5（Google OAuth）
- [ ] 進捗管理機能（着手済み/完了/お気に入り）
- [ ] マイページ（完了率、学習時間集計）

### Phase 4: nwa-lmsとの統合検討
- 別リポジトリ運用 vs LMS本体マージ / SSO連携 / 共通ヘッダー・フッター

---

## ⚠️ 重要な注意事項

### Tecのコミュニケーション設定
- 結論ファースト
- エンジニア前提でサクッと話す
- 過度な敬語不要、フランクOK
- 改善提案は積極的に
- 戦略的な壁打ちもする
- コードは全体像を説明してから出す

### 剽窃NG
practice-sitesのデザインは絶対にcode-jump.comからコピーしない。**全て独自デザイン**で作る。インスピレーションを得るのはOKだが、レイアウト・配色・コピーはすべてオリジナル。

### 画像はUnsplash URL推奨
ローカルにダウンロードせず、Unsplash URLを直接参照する形を推奨（メンテナンス性とリポジトリサイズ削減のため）。`?w=2000&q=80` のようにパラメータで最適化。

---

## 🔑 環境変数（Phase 3で必要）

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

**Generated by Claude (Web) on 2026-04-07 for handoff to Claude Code**
