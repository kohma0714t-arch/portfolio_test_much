# リニューアル設計書 — koma Portfolio v3

## 1. ヒアリング結果（2026-11-18）

| 項目 | 決定内容 |
|---|---|
| 目的 | 学生としての制作実績の紹介 |
| 方向性 | ミニマル・余白重視（モノトーン＋1色） |
| ページ構成 | 3本柱に整理: Home / Works（一覧＋詳細） / About（自己紹介＋スキル＋実績を統合） |
| 技術スタック | 変更可（今回は React + Vite + Tailwind + framer-motion を継続） |
| アクセント | コバルトブルー `#2447F5`（1色のみ） |
| 作品一覧 | 大きな画像＋番号付きの縦並びリスト（エディトリアル風） |
| アニメーション | やや多め（ホバー演出・ページ遷移） |
| 背景 | ほぼ白 `#FAFAFA` ＋ 黒文字 |

## 2. 変更の要点（v2 → v3）

- ネオブルータリズム（太枠・ハードシャドウ・3色ポップ）を廃止。
- 影・角丸・グラデーションを使わず、細い罫線（1px）と余白で構造を作る。
- アクセント色は「ホバー」「番号」「リンク」「選択」のみに限定。
- 絵文字は使用しない。

## 3. サイトマップ

| パス | 内容 |
|---|---|
| `/` | Hero / Selected Works（全作品リスト）/ About 導線 |
| `/works` | 作品一覧（番号付き縦リスト） |
| `/works/:id` | 作品詳細（概要・ハイライト・技術課題・設計・振り返り・次の作品） |
| `/about` | 自己紹介 / Values / Skills / Achievements / Timeline / Process |
| `/skills`, `/achievements` | `/about` へリダイレクト |

フッターに Contact（メール・GitHub）を集約。

## 4. デザイントークン

| トークン | 値 |
|---|---|
| `paper` | `#FAFAFA` |
| `ink` | `#111111` |
| `mute` | `#6B6B6B` |
| `line` | `#E4E4E4` |
| `accent` | `#2447F5` |

- 見出し: Space Grotesk 600 / `clamp` による大きなサイズ、字間 -0.03em
- 本文: Inter + Noto Sans JP、行間 1.9
- ラベル・番号: JetBrains Mono、大文字、字間広め
- コンテナ幅 1200px、セクション余白 `py-24 〜 py-40`

## 5. モーション

- ページ遷移: opacity + y 12px のフェード（0.35s）
- スクロール表示: `Reveal`（whileInView, 一度のみ）
- 作品行ホバー: タイトルが右へスライドしアクセント色へ、画像が拡大、矢印が出現
- `prefers-reduced-motion` ではアニメーションを無効化

## 6. コンポーネント構成

- `components/Navbar.tsx` / `Footer.tsx` / `Reveal.tsx` / `PageTransition.tsx` / `WorkRow.tsx` / `SectionLabel.tsx`
- `pages/HomePage.tsx` / `WorksPage.tsx` / `WorkDetailPage.tsx` / `AboutPage.tsx`
- データ層（`src/data`, `src/types`）は変更しない。

