# NWA Coding Lab

> Next World Academy（NWA）受講生のための業種特化型 模写コーディング練習サイト

クラウドワークス案件分布をカバーする**6カテゴリ × 28課題**の構成。生徒は「このサイトを完成させれば◯◯系の案件が取れる」と明確に理解しながら学習できる。

## 🚀 Quick Start

このプロジェクトはClaude Codeでの継続開発を前提としています。

```bash
# 1. ファイル展開
unzip nwa-coding-lab.zip
cd nwa-coding-lab

# 2. Claude Code起動
claude

# 3. INITIAL_PROMPT.md の内容をClaudeに貼り付けて作業開始
```

## 📚 ドキュメント

- **[HANDOFF.md](./HANDOFF.md)** — プロジェクト全体の引き継ぎ書（必読）
- **[INITIAL_PROMPT.md](./INITIAL_PROMPT.md)** — Claude Code向け初手プロンプト集
- **[metadata/challenges.json](./metadata/challenges.json)** — 28課題のメタデータ

## 📁 構成

```
nwa-coding-lab/
├── HANDOFF.md              # 引き継ぎ書
├── INITIAL_PROMPT.md       # Claude Code初手プロンプト
├── metadata/               # 28課題メタデータ
├── practice-sites/         # 模写対象サイト（HTML/CSS/JS）
│   └── F01-morning-brew/   # ✅ リファレンス実装
└── app/                    # Next.js 14 アプリ本体
```

## 🎯 Status

| Phase | 内容 | 状態 |
|-------|------|------|
| Phase 0 | 設計・メタデータ・F01リファレンス実装 | ✅ 完了 |
| Phase 1 | Next.jsアプリ完成 | 🔄 進行中 |
| Phase 2 | 残り27課題量産 | ⏳ 未着手 |
| Phase 3 | 認証・進捗管理（Supabase + NextAuth） | ⏳ 未着手 |
| Phase 4 | nwa-lms統合検討 | ⏳ 未着手 |

## 🛠 Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Vercel（デプロイ）
- Supabase + Prisma + NextAuth v5（Phase 3）

## 📝 License

Internal use only — Bennet BWS / Next World Academy
