# 技術構成の比較案（Phase 06・未承認）

調査日 2026-12-17（JST）。候補の公式資料を確認し、GDD v0.1 と Phase 04・05 の設計案への適合性を比較した。製品名と提供機能は公式資料に基づく。開発負荷・切替条件・推奨順位は本プロジェクトの判断案。

## 推奨案

TypeScript + Vite + React DOM/SVG を第一候補とする。画面の操作と情報表示を HTML、店舗配置の描画を SVG とし、経済計算は UI に依存しない TypeScript の関数として分離する。React は HTML/SVG 要素を扱える。[React DOM](https://react.dev/reference/react-dom/components) / [Vite](https://vite.dev/guide/)

PC のマウス・キーボードを優先する。入力を座標と操作に変換する層を分け、後から Pointer Events によるタッチ操作を追加できる構成とする。[Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) タッチ時のスクロール、拡大、誤操作防止は別途実機検証が必要。

ブラウザー内で計算し、必要な素材を静的ファイルに同梱する。実行時の外部 API、サーバー、課金 API は前提にしない。保存方式とデータ移行は別途承認対象とする。

## 比較

| 候補 | 適合性と利点 | 留意点 |
| --- | --- | --- |
| TypeScript + Vite + React DOM/SVG | 管理画面と配置図を同じ画面で構成しやすい。HTML の操作要素を利用できる | 大量の SVG 要素や頻繁な再描画は計測が必要 |
| TypeScript + Vite + Svelte | コンポーネントとリアクティブな状態を記述できる。[Svelte](https://svelte.dev/docs/svelte/overview) | Svelte の構文と状態管理の習熟が必要。実測前に速度優位は断定しない |
| Phaser | ゲームのシーンや入力を中心に構成できる。[Phaser](https://github.com/phaserjs/phaser) | 管理画面との連携やアクセシビリティを別途設計する |
| PixiJS | 描画とシーン構成が中心。[PixiJS](https://pixijs.com/8.x/guides/getting-started/intro) | 経済モデルや UI の設計は別途必要 |
| TypeScript + Vite + 素の DOM/SVG | 小規模画面では依存を抑えられる | 画面数が増える場合、状態と DOM 更新の同期を自前で管理する |

初期は SVG を候補とする。代表的な店舗数・設備数で操作遅延、フレーム時間、CPU 使用量を測定し、更新範囲の削減後も受入基準を満たせない場合に Canvas/WebGL を再評価する。描画を交換できるよう経済状態と描画を分離する。Canvas/WebGL では当たり判定、文字、操作要素のアクセシビリティを別途検証する。

**React を第一候補とする理由**は、週の確定、一覧と詳細、入力エラー、財務表など、同じ状態を複数画面で扱う必要があるため。DOM の一覧・表・フォームと SVG の地図を同じ画面で組み合わせ、地図の代替操作を別の描画ツールに依存させない。Svelte は同じ構成を作れる代替候補で、学習・保守負荷の比較で再検討できる。Phaser よりも描画だけを切り替えやすい PixiJS や素の Canvas は、地図の負荷を確認した段階の候補とする。性能の優位は未測定（SPEC-001・004・008、SCREEN-102・108・111）。

## 検証と環境候補

Vitest で計算関数の境界値、再現性、保存データ変換を検証し、Playwright で PC の主要操作と画面遷移を確認する。[Vitest](https://vitest.dev/guide/) / [Playwright](https://playwright.dev/docs/intro) タッチは後続の対象端末で確認する。

Node.js は調査時点で LTS の 24 または 26 を候補とする。採用時に Vite、Vitest、Playwright の対応バージョンとサポート期限を照合する。現時点ではバージョンを固定しない。[Node.js リリース](https://nodejs.org/en/about/previous-releases) / [Vite 要件](https://vite.dev/guide/)

主要検証は型チェック、静的解析、エンジン単体・統合、ビルド成果物、Playwright の順に分ける。Vite のビルドは TypeScript の型チェックと分け、独立した検証項目を設ける。npm と単一のロックファイルを候補にし、承認時に依存版とランナーで同じ解決結果になることを確認する。ブラウザのエミュレーションは実機のタッチ・表示検証と区別する。[Vite の TypeScript 仕様](https://vite.dev/guide/features.html#typescript) · [Playwright のブラウザとエミュレーション](https://playwright.dev/docs/browsers)

## 静的公開候補

GitHub Pages のプロジェクトサイトでは Vite の base を /repo/ のように設定し、生成した静的ファイルを Actions から配置できる。実際のリポジトリ名、素材パス、直接アクセス時の動作を検証する。履歴ベースの画面遷移には静的ホストの 404 対策が必要になる。[Vite の静的公開手順](https://vite.dev/guide/static-deploy.html)

公開リポジトリでは GitHub Free で Pages を利用でき、標準 GitHub ホストランナーの実行は公開リポジトリで無料とされる。公開物は 1 GB が上限、帯域は月 100 GB がソフト上限。毎時 10 ビルドのソフト上限は、独自 Actions ワークフローでビルド・公開する場合には適用されない。営利取引や SaaS を主目的とするサイト等には利用制限がある。大型ランナー、非公開リポジトリ、成果物やキャッシュ、追加サービスは適用される課金条件を個別に確認する。公開前の判断事項は公開可否、成果物の保存期間、プランと予算設定。[Pages 制限](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [Actions 課金](https://docs.github.com/en/billing/concepts/product-billing/github-actions) · [GitHub 追加製品規約](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features)

Pages でカスタムワークフローを使用する場合は、検証・ビルドで生成した成果物を前提にデプロイする。公式のデプロイジョブ要件は `pages: write` と `id-token: write`、ビルドジョブへの依存、公開環境。提案では公開権限をデプロイ側に限定する。ワークフロー、権限設定、公開環境の作成は Phase 07 の承認範囲。[GitHub Pages のカスタムワークフロー要件](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages#deploying-github-pages-artifacts)

React・Vite の公式リポジトリは MIT、TypeScript・Playwright は Apache-2.0 と確認した。これは比較時点の上流ライセンスで、選んだ版の直接・推移依存や素材の通知義務、本プロジェクトの公開ライセンスとは別に確認する。[React](https://raw.githubusercontent.com/react/react/main/LICENSE) · [Vite](https://raw.githubusercontent.com/vitejs/vite/main/LICENSE) · [TypeScript](https://raw.githubusercontent.com/microsoft/TypeScript/main/LICENSE.txt) · [Playwright](https://raw.githubusercontent.com/microsoft/playwright/main/LICENSE)

## 判断待ち

構成、保存方式、対象ブラウザー、性能測定条件、公開先と公開可否は承認待ち。依存関係の採用時には直接・推移依存のライセンスと通知義務を確認する。本資料では導入、計測、公開を実施していない。
