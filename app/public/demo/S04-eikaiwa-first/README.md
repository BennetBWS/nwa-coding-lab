# S04 Eikaiwa First

## Overview

| Item | Detail |
|------|--------|
| Level | 上級 |
| Estimated Time | 18h |
| Tech Stack | HTML + CSS + JavaScript |
| Category | English Conversation School (英会話スクール) |

## Design Concept

**"English learning x editorial magazine x international sophistication"**

Berlitz、ECC、The New York Times をイメージした、国際的なマガジン風デザインの英会話スクールサイト。

### Design Specs

- **Fonts**: Instrument Serif (display) + Inter Tight (body) + Zen Kaku Gothic New (JP)
- **Colors**:
  - Deep Blue: `#1E3A8A` (primary)
  - Pure White: `#FFFFFF`
  - Brick Red: `#B91C1C` (CTA / accent)
  - Ecru: `#FAF8F3` (background alternate)
- **Layout**: Max-width 1200px, responsive breakpoints at 768px and 480px
- **Naming**: BEM methodology

## Requirements

### Must-have Features

1. **Teacher Cards** - 4 teachers with photo, name, nationality flag, qualifications, and personal message. Hover border effect.
2. **Course Comparison** - 4 course cards in grid layout with icon, level indicator, lesson count, and description. Color-coded border-top per course.
3. **Pricing Table** - 3-column comparison (Light / Standard / Unlimited) with recommended plan highlighted. Feature checklist per plan.
4. **Animated CTA** - Trial lesson CTA button with CSS @keyframes pulse animation. Interaction state on hover.
5. **FAQ Accordion** - 5 questions using `<details>/<summary>` with JavaScript-enhanced single-open behavior and icon toggle.
6. **Testimonials** - 3 student testimonials with large quotation mark decoration, student photo, name, and course info.
7. **Responsive Design** - Full mobile support with hamburger menu, stacked layouts, and touch-friendly interactions.

### HTML Structure

- Semantic HTML5 (`<header>`, `<section>`, `<article>`, `<footer>`, `<details>`)
- BEM class naming
- Accessible markup (aria-labels, alt text)

### CSS Features

- CSS custom properties (variables)
- Grid and Flexbox layouts
- @keyframes animations
- Media queries (768px, 480px)
- Hover/focus transitions

### JavaScript Features

- FAQ accordion (single-open)
- Smooth scroll navigation
- Hamburger menu toggle
- Scroll-based header style change
- IntersectionObserver scroll animations
- CTA pulse interaction

## Learning Points

- 英文タイポグラフィとセリフ体の効果的な活用
- BEM命名規則による大規模CSS設計
- CSS Gridによる複雑なカードレイアウト
- CSS @keyframesアニメーションの実装
- `<details>/<summary>` を使ったアクセシブルなFAQ
- IntersectionObserverによるスクロールアニメーション
- レスポンシブデザイン（ハンバーガーメニュー含む）
- 料金テーブルのUI設計パターン
- 英会話スクール特有のコンテンツ構成

## 💼 案件獲得

| Item | Detail |
|------|--------|
| 想定単価 | 200,000〜500,000円 |
| 想定クライアント | 英会話スクール、語学学校、オンライン英会話サービス |
| ポートフォリオでのアピールポイント | 多言語対応UI、洗練されたタイポグラフィ、料金比較テーブル、アニメーション実装 |

### Selling Points

- 国際的で洗練されたデザインで、スクールのブランド価値を高める
- 料金比較テーブルで、ユーザーの意思決定をサポート
- CTA設計により、無料体験への導線を最適化
- レスポンシブ対応で、スマートフォンからの申し込みにも対応
