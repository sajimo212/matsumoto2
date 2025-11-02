## お笑いタイプ診断16（Next.js）

4つの軸であなたの“お笑いタイプ”を16分類する診断サイトです。構成やUIはオリジナルで、参考サイトの体験を踏まえつつ独自の文面と結果内容で構築しています。

### 起動方法

```bash
npm run dev
# または
pnpm dev
# または
yarn dev
```

ブラウザで http://localhost:3000 を開きます。

### 主なページ

- トップ: `src/app/page.tsx`
- 診断: `src/app/quiz/page.tsx`
- 結果: `src/app/result/[code]/page.tsx`

### 実装ポイント

- Tailwind CSS v4（`@tailwindcss/postcss`）でスタイル
- 16問・5段階回答で4軸のスコアを算出 → 4文字コード（例: IWEC）
- 結果ページでタイプ名・要約・強み・伸ばし方を表示
- X/LINE 共有ボタンあり

### カスタマイズ

- 質問・採点軸: `src/lib/quiz.ts`
- 結果テキスト: `src/lib/results.ts`

### 注意事項

本リポジトリは他サイトの文言・画像・レイアウトをそのまま複製していません。参考にした体験をもとに独自のコンテンツとして構築しています。

