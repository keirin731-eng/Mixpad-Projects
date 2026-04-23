# Crescendo Shelties — プロフィールサイト

大阪府枚方市のシェットランド・シープドッグ専門犬舎
「**Crescendo Shelties**」のプロフィールページ（Next.js App Router + Tailwind CSS 実装）。

## Tech Stack

- [Next.js 16 (App Router)](https://nextjs.org/) — TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- Fonts: **Noto Serif JP** / **Cormorant Garamond** (next/font)

## 構成

| セクション | ファイル | 概要 |
| --- | --- | --- |
| Hero | `src/components/Hero.tsx` | 1000020607.png をメインビジュアルに使用。`object-fit: cover` + `object-position` でスマホ時も4頭のシェルティが隠れないよう調整。 |
| About | `src/components/About.tsx` | 犬舎「Crescendo Shelties」のストーリー。`src/content/site.ts` のプレースホルダー文言を表示。 |
| Registration | `src/components/Registration.tsx` | 第一種動物取扱業 登録証の情報を正確な形式で掲載。 |
| Navigation | `src/components/Navbar.tsx` | Meet the Dogs / Breed Info / **Gallery** / Contact。綴りは "Gallery"。 |

## コンテンツ編集（microCMS 連携への橋渡し）

すべてのテキスト・画像パスは `src/content/site.ts` の
`siteContent: SiteContent` オブジェクトに集約しています。

将来的に microCMS へ移行する際は、

1. `siteContent` と同じ型 (`SiteContent`) を返す fetcher を用意
2. 各コンポーネントの `import { siteContent } from "@/content/site"` を
   サーバーコンポーネントの `const siteContent = await fetchCms()` に置換

だけで差し替えが完了します。コンポーネント側には文字列リテラルを書かないポリシーです。

## 登録証情報（法定表示）

| 項目 | 値 |
| --- | --- |
| 事業所の名称 | CRESCENDO |
| 事業所の所在地 | 枚方市藤阪東町2-16-6 |
| 登録に係る第一種動物取扱業の種別 | 販売 |
| 大阪府登録番号 | 第 3430-1 号 |
| 登録年月日 | 平成 30 年 4 月 16 日 |
| 有効期限の末日 | 令和 10 年 4 月 15 日 |
| 動物取扱責任者の氏名 | 金丸 直子 |

## 開発コマンド

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Hero 画像について

`public/hero.png` は開発用プレースホルダーです。実写の
`1000020607.png`（4頭のシェルティ）を同名で配置するだけで
差し替えが完了します（パスは `siteContent.hero.imageSrc` で管理）。
