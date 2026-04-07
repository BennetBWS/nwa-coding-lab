# Claude Code 初手プロンプト

> このファイルの内容を Claude Code に貼り付けて作業を開始してください。

---

## 🎯 開始時に貼り付けるプロンプト

```
NWA Coding Lab というプロジェクトを引き継いだ。まず以下の順番でファイルを読み込んで、プロジェクトの全体像を把握してくれ。

1. HANDOFF.md（プロジェクト全体の引き継ぎ書 - 必読）
2. metadata/challenges.json（28課題のメタデータ）
3. practice-sites/F01-morning-brew/README.md（リファレンス課題のブリーフ）
4. practice-sites/F01-morning-brew/index.html（リファレンス実装HTML）
5. practice-sites/F01-morning-brew/css/style.css（リファレンス実装CSS）
6. app/lib/types.ts と app/lib/data.ts（既存の型定義とヘルパー）

読み込んだら、現状の進捗と次に何をすべきかを俺に報告してくれ。

俺の方針：結論ファースト、エンジニア前提でサクッと、過度な敬語不要、改善提案は積極的に。
```

---

## 🚀 Phase 1 開始プロンプト（Next.jsアプリ完成）

HANDOFF.md読み込み後、Phase 1を進めるために貼るプロンプト：

```
Phase 1（Next.jsアプリ完成）に着手する。以下を一気に作ってくれ。

【作業内容】
1. app/ ディレクトリで npm install して依存関係解決
2. app/app/layout.tsx 作成（Cormorant Garamond + Inter + Noto Sans JP のGoogle Fonts読み込み、メタデータ設定、ダークモード基調）
3. app/app/globals.css 作成（Tailwind base + CSS変数）
4. app/app/page.tsx 作成（トップページ）
   - ヒーローセクション（NWA Coding Lab のタグライン、統計：28課題、6カテゴリ、累計XX時間）
   - カテゴリグリッド（6カテゴリをタイル表示、それぞれの色とアイコン）
   - 全課題リスト（カテゴリごとにグルーピング、ChallengeCardコンポーネントで表示）
5. app/app/challenges/[slug]/page.tsx 作成（課題詳細）
   - generateStaticParams で全28課題のページを静的生成
   - サムネイル、タイトル、業種、難易度、想定時間、学習ポイント、案件価値
   - 「課題を始める」ボタン → practice-sites/{slug}/README.md を表示 or 別ウィンドウで開く
6. app/app/categories/[id]/page.tsx 作成（カテゴリ別一覧）
7. app/components/ に必要なコンポーネント
   - Header.tsx（ロゴ + ナビ + GitHubリンク）
   - Footer.tsx
   - ChallengeCard.tsx（カード型UI、サムネ + タイトル + バッジ）
   - CategoryBadge.tsx（カテゴリ色付きバッジ）
   - LevelBadge.tsx（難易度バッジ）
8. practice-sites を public/practice-sites/ にコピー or symlinkして静的配信できるように
9. npm run dev で起動確認、エラーがあれば修正

【デザイン方針】
- ダークモード基調（背景 #0A0A0F、テキスト #E8E8F0、アクセント #00E5A0）
- マグネティック・エディトリアルな雰囲気
- Cormorant Garamond で大胆な見出し
- 余白広め、タイポグラフィで魅せる
- 過度なアニメーションは避けるが、ホバー時の微細な動きはOK

完成したら git init してコミット、Vercelにデプロイする手順も教えてくれ。
```

---

## 📦 Phase 2 開始プロンプト（残り27課題量産）

Phase 1完成後に貼るプロンプト：

```
Phase 2に着手する。残り27課題のpractice-sitesを量産する。

【作業方針】
- F01-morning-brew を完全なテンプレとして参照する
- 各課題は独自デザインで、業種に合った世界観を作る
- F01と同じファイル構成（index.html / css/style.css / images/README.md / README.md）
- 品質基準：HTML 200行前後、CSS 400-500行、Unsplash画像、レスポンシブ対応
- README.mdには必ず「💼 案件獲得への応用」セクションを含める

【今回作る課題】（このセッションでは5課題）
1. F02 酒蔵 蛍（居酒屋/初級）— 和風、複数ページ風、ナビとギャラリー
2. F03 Trattoria Sole（イタリアン/中級）— 予約フォーム、Maps埋め込み
3. F04 麺屋 雷神（ラーメン/中級）— 縦書きCSS、和モダン
4. F05 Boulangerie Lune（ベーカリー/上級）— Swiper、CSS Grid、アニメ
5. C01 Bennet Tech（IT/初級）— サービスカード、実績グリッド

各課題のmetadata/challenges.json上の情報（learningPoints, freelanceValue等）を必ず参照して、それに合った内容で作成すること。

完成したら git commit して push。
```

その後、以下を順次実行：

```
次の5課題を作る：C02, C03, C04, E01, E02
```

```
次の5課題を作る：E03, E04, M01, M02, S01
```

```
残り全課題を作る：E05, M03, M04, S02, S03, S04, P01, P02, P03, P04, C05, C06
```

---

## 🎯 Phase 3 開始プロンプト（認証＆DB）

Phase 2完成後：

```
Phase 3に着手する。認証と進捗管理機能を追加する。

【作業内容】
1. Supabaseプロジェクトの作成手順を教えてくれ（俺が手動で作る）
2. .env.local テンプレートを生成
3. Prisma設定とスキーマ作成
   - User（id, email, name, image, createdAt）
   - Progress（id, userId, challengeId, status: 'not_started' | 'in_progress' | 'completed', startedAt, completedAt）
   - Bookmark（id, userId, challengeId, createdAt）
4. NextAuth v5でGoogle OAuth設定
5. middleware.ts で認証ガード
6. 課題詳細ページに「着手する」「完了にする」ボタン追加
7. /mypage で進捗ダッシュボード（完了率、進行中課題、ブックマーク一覧）
8. ChallengeCardに進捗バッジ表示（未着手/進行中/完了）

nwa-lmsと同じ認証スタック（NextAuth v5 + Supabase）にすること。将来統合する想定。
```

---

## 💡 Tips

- Claude Codeに「俺の方針」を最初に伝えると以後の応答が改善される
- 大量タスクは小分けに（5-8ファイルずつ）して品質を保つ
- 各Phase完了時にgit commit + デプロイ動作確認
- 困ったら HANDOFF.md を再度参照させる

Good luck! 🚀
