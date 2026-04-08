# C05 Sakura不動産（さくら不動産）

> Property catalog × Housing aspiration × Elegant

不動産会社のコーポレート＆物件情報サイト。物件カードのグリッドレイアウト、検索フィルターUI、価格の視覚的強調、写真主導のデザインを実装します。

## チャレンジ概要

| 項目 | 内容 |
|------|------|
| レベル | 上級 |
| 想定時間 | 18h |
| 技術 | HTML / CSS / JS |
| 💼 案件獲得 | 想定単価 200,000〜400,000円 |

## デザイン仕様

### フォント

- **Display:** Tenor Sans（見出し・ロゴ）
- **Body:** Outfit（本文、wght 300;400;500;600）
- **JP Accent:** Noto Serif JP（和文見出し・アクセント、wght 400;500;600）

### カラーパレット

| 名前 | HEX | 用途 |
|------|-----|------|
| Blush | `#F5E6E8` | アクセント背景・装飾 |
| Ink | `#1A1A1A` | メインテキスト |
| Gold | `#C9A961` | 価格・バッジ・CTA |
| Ecru | `#FAF7F2` | セクション背景 |
| Text Sub | `#6B6B6B` | サブテキスト |

### セクション構成

1. **Header** — ロゴ + ナビゲーション + 検索アイコン
2. **Hero** — 大型物件写真 + キャッチコピー + CTA
3. **Featured Properties** — おすすめ物件3枚（大きめカード）
4. **Search UI** — フィルターパネル（エリア / 価格帯 / 間取り）+ タブ切り替え
5. **Property List** — 物件一覧6枚（グリッド表示）
6. **About** — 会社の理念・実績数値
7. **Access** — オフィス情報・地図プレースホルダー
8. **Footer** — サイトリンク・コピーライト

## 要件

### 物件カード

- 写真（aspect-ratio指定）
- バッジ（新着 / おすすめ）
- 物件名
- 価格（大きく・ゴールドで強調）
- 面積（㎡）
- 間取り（LDK）
- 所在地
- 詳細行（築年数 / 構造など）
- ホバーで影 + 浮き上がりアニメーション

### Featured（おすすめ）セクション

- 通常カードより大きめの表示
- 3カラムグリッド
- 画像のアスペクト比 4:3

### 検索フィルターUI

- 売買 / 賃貸のタブ切り替え
- エリア選択（select）
- 価格帯選択（select）
- 間取り選択（select）
- 検索ボタン（ゴールドCTA）
- バックエンド不要、UIのみ実装

### レスポンシブ

- 768px: 1カラム化、モバイルメニュー表示
- 480px: さらにコンパクト化、ボタン全幅

## キーラーニング

- 物件カードのグリッドレイアウト設計
- 検索フィルターUIの構築（select + button）
- 価格表示の視覚的強調テクニック
- 写真主導（photo-driven）のレイアウト
- BEM命名規則の実践
- Featured と通常一覧でカードサイズを分ける設計
- CSS変数を活用した一貫性あるデザインシステム

## ファイル構成

```
C05-sakura-realty/
├── index.html          # メインHTML（約460行）
├── css/
│   └── style.css       # スタイルシート（約1000行）
├── js/
│   └── script.js       # タブ切り替え・UI操作
├── images/
│   └── README.md       # 画像クレジット（Unsplash）
└── README.md           # このファイル
```

## 参考リンク

- [Unsplash](https://unsplash.com/) — 使用画像の出典
- [Google Fonts — Tenor Sans](https://fonts.google.com/specimen/Tenor+Sans)
- [Google Fonts — Outfit](https://fonts.google.com/specimen/Outfit)
- [Google Fonts — Noto Serif JP](https://fonts.google.com/specimen/Noto+Serif+JP)
