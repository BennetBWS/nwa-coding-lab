# E01 — TOTE & CO（アパレル EC 商品ページ）

## Challenge Overview

| 項目 | 内容 |
|---|---|
| レベル | 初級 |
| 目安時間 | 10h |
| 使用技術 | HTML + CSS + JavaScript |
| カテゴリ | EC / プロダクトページ |

## Design Concept

**Tokyo minimal apparel x magazine lookbook**

UNIQLO U、Theory、Acne Studios のようなミニマルで洗練されたアパレル EC の商品詳細ページを制作します。

### Design Specs

- **Fonts**: Italiana（display）/ Manrope（body, 300-600）/ Zen Kaku Gothic New（JP, 400-700）
- **Colors**:
  - Pure White `#FFFFFF` — 背景
  - Ink `#1A1A1A` — テキスト
  - Pale Gray `#E8E8E8` — ボーダー・背景
  - Accent Vermillion `#C8412C` — CTA ボタン
- **Layout**: 2 カラム（PC）、1 カラム（SP）

## Requirements

### 必須機能

1. **商品画像ギャラリー** — メイン画像 + サムネイル 5 枚の切り替え
2. **サムネイルクリック** — JS でメイン画像を差し替え、アクティブ状態を切り替え
3. **カラースウォッチ** — 3 色の選択 UI（Black / Navy / Camel）
4. **サイズセレクター** — S / M / L / XL ボタン切り替え
5. **Add to Cart CTA** — Vermillion の目立つボタン
6. **アコーディオン** — 素材・お手入れ情報の開閉
7. **関連商品** — 3 カラムのカードグリッド
8. **レスポンシブ** — 768px / 480px ブレークポイント

### HTML

- セマンティックな HTML 構造
- BEM 命名規則
- すべての画像に適切な `alt` テキスト

### CSS

- CSS カスタムプロパティ（変数）を活用
- メディアクエリによるレスポンシブ対応
- ホバーエフェクト・トランジション

### JavaScript

- サムネイルクリックでメイン画像を切り替え
- サイズボタンのアクティブ状態トグル
- カラースウォッチのアクティブ状態トグル
- アコーディオンの開閉

## Learning Points

- EC サイトの商品詳細ページの基本構成を学ぶ
- 画像ギャラリー（サムネイル切り替え）の実装
- サイズ・カラー選択 UI の設計
- CTA ボタンのデザインと配置
- アコーディオン UI の CSS + JS 実装
- BEM 命名規則の実践

## File Structure

```
E01-tote-and-co/
  index.html          — メインページ
  css/
    style.css         — スタイルシート
  js/
    script.js         — インタラクション
  images/
    README.md         — 画像ソース一覧
  README.md           — このファイル
```

---

## 💼 案件獲得

### 想定単価

**100,000 ~ 200,000 円**

### 対象案件

- アパレルブランドの EC 商品ページ制作
- Shopify / BASE / STORES のカスタムテーマ
- ランディングページ内の商品セクション
- ブランドサイトのプロダクト紹介ページ

### アピールポイント

- ミニマルで洗練されたデザインの実装力
- 商品画像ギャラリーの JS 実装経験
- レスポンシブ対応の EC ページ制作実績
- BEM / CSS 設計の理解
