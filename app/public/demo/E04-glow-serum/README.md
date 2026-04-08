# E04 GLOW Serum - 韓国コスメ D2C ランディングページ

## Challenge Overview

| 項目 | 内容 |
|------|------|
| レベル | 上級 |
| 想定制作時間 | 18h |
| 使用技術 | HTML + CSS + JavaScript |
| カテゴリ | D2C / LP / コスメ / CVR最適化 |

## Design Specs

### Typography
- **Display:** Fraunces (見出し、ラベル、価格)
- **Body:** Inter Tight (英字テキスト)
- **Japanese:** Zen Kaku Gothic New (本文、日本語テキスト)

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Blush | `#FFE4E1` | ヒーロー背景、Before/Afterセクション背景 |
| White | `#FFFFFF` | ベース背景 |
| Ink | `#1A1A1A` | メインテキスト |
| Rose Gold | `#B76E79` | アクセント、CTA、ロゴ |
| Gold | `#D4A843` | 星レーティング |
| Light Gray | `#F9F6F4` | カード背景、交互セクション |

### Layout
- 最大幅: 1080px
- セクション間: 100px（デスクトップ）
- ブレークポイント: 768px (タブレット)、480px (モバイル)

## Requirements

### 必須要件
- [ ] **固定ヘッダー** — blur backdrop付きの固定ナビゲーション
- [ ] **ヒーローセクション** — グラデーション背景、CTAボタン、商品画像
- [ ] **お悩みセクション** — 絵文字アイコン付きペインポイントカード (4枚)
- [ ] **成分紹介セクション** — ナンバリング付き3カードレイアウト
- [ ] **Before/After** — 2カラム比較レイアウト、バッジ付き
- [ ] **使い方ガイド** — ナンバー付き3ステップガイド
- [ ] **口コミセクション** — 星レーティング(金色)、ユーザー情報付きレビューカード (5枚)
- [ ] **FAQ** — `<details>/<summary>` によるアコーディオン、+/- インジケーター
- [ ] **価格セクション** — 取り消し線の通常価格、大きなセール価格、割引バッジ
- [ ] **Sticky CTAバー** — blur backdrop付き固定バー、スクロールで表示/非表示

### JavaScript要件
- [ ] Sticky CTAバーの表示/非表示制御（ヒーロー通過後に表示、フッター付近で非表示）
- [ ] CTAボタンクリック時のスムーズスクロール
- [ ] `requestAnimationFrame` によるスクロールイベントの最適化

### レスポンシブ対応
- [ ] 768px: 2カラム→1カラム、ナビ非表示、フォントサイズ調整
- [ ] 480px: さらにコンパクト、CTA全幅表示

## Learning Points

### HTML/CSS
- BEM命名規則の実践（Block__Element--Modifier）
- CSS Custom Properties (変数) の活用
- `backdrop-filter` による glassmorphism 効果
- `<details>/<summary>` による CSS-only アコーディオン
- 疑似要素 (`::before`, `::after`) による +/- アイコン実装
- CSS Grid と Flexbox の使い分け
- `aspect-ratio` プロパティの活用
- モバイルファーストではなくデスクトップファーストのメディアクエリ設計

### JavaScript
- `requestAnimationFrame` によるスクロールイベント最適化
- `IntersectionObserver` 的なスクロール位置判定
- `aria-hidden` 属性によるアクセシビリティ対応
- `scrollIntoView` API の活用
- IIFE (即時実行関数式) によるスコープ管理

### Design / UX
- 韓国コスメ D2C LP のデザインパターン
- CVR (コンバージョン率) を意識したCTA配置
- 信頼性を高めるレビュー・FAQ セクション設計
- 価格のアンカリング効果（通常価格 → セール価格）
- 心理的ハードルを下げる返金保証・解約自由の訴求

## 案件獲得

| 項目 | 内容 |
|------|------|
| 想定単価 | 200,000〜500,000円 |
| 案件例 | D2Cブランドのランディングページ制作 |
| クライアント | コスメ・健康食品・サプリメントのD2C企業 |
| 必要スキル | HTML/CSS コーディング、レスポンシブ対応、LP設計の理解 |
| 差別化ポイント | CVR改善の知見、A/Bテスト提案力、薬機法の基礎知識 |

### ポートフォリオでのアピールポイント
- 実際のD2C LPに近い構成とデザインクオリティ
- パフォーマンスを意識したCSS/JS実装
- BEM設計による保守性の高いコード
- アクセシビリティへの配慮（`aria-hidden`、セマンティックHTML）
