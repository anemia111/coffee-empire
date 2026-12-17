# Phase 07 報告 · GitHub Pages・CI/CD基盤

- 対象期間は 2026-12-17（JST）。PC 用の公開確認ページを対象とする。
- Phase 07 への進行と公開はオーナー承認済み。フェーズの完了承認は別途記録する。[DEC-013〜014](../../DECISION_LOG.md)

## A. 実施内容

TypeScript、React、Vite の静的な入口を作成した。確認ページは PC の Chromium で表示を検証する。GitHub の公開リポジトリ `anemia111/coffee-empire` を作成し、プロジェクト文書と公開基盤コードを `main` に反映した。Pages の配信元に GitHub Actions を設定した。

## B. 作成・変更ファイル

| 対象 | 内容 |
| --- | --- |
| [`index.html`](../../index.html)・[`src/entry.tsx`](../../src/entry.tsx) | 静的入口と確認ページ |
| [`vite.config.ts`](../../vite.config.ts)・[`base-path.ts`](../../src/deployment/base-path.ts) | リポジトリ名付きパス・静的成果物・配布ライセンス |
| [`tests/`](../../tests/)・[`playwright.config.ts`](../../playwright.config.ts) | 単体、成果物、Chromium 検証 |
| [`pages.yml`](../../.github/workflows/pages.yml)・[運用手順](PAGES_CI.md) | 検証、公開条件、成果物アップロード、デプロイ |

## C. 実際のプロジェクト構成

Node.js 24 と npm lockfile で依存関係を再現する。CI は型チェック、Lint、公開パスの単体テストを実行し、`/coffee-empire/` 向けに `dist/` を生成する。成果物の検査と Chromium の確認を通したあとに、対象の `main` 実行から同じ成果物をアップロードする。公開ページの表示にサーバー側アプリケーションは不要。

## D. 開発ルール

検証ジョブはリポジトリの読み取り権限で動作する。デプロイジョブに Pages と OIDC の書き込み権限を付与した。公開条件は `main`、PR 以外、変数の値が `true` のすべてを満たした検証済みの実行。`github-pages` 環境も `main` に制限した。独立レビューの指摘を反映し、アクションの SHA 固定、厳密な変数比較、ランタイムの MIT 通知の同梱を確認対象にした。

## E. 受入基準

| 基準 | 結果 | 検証方法・証拠 |
| --- | --- | --- |
| P07-01 · 承認された公開先とブランチ | PASS | リポジトリの `PUBLIC`、既定ブランチ `main`、Pages の `workflow` ソースを GitHub API で確認 |
| P07-02 · CI が型・Lint・単体テストを実行 | PASS | 型チェック、Lint、単体18件が成功。[初回 CI](https://github.com/anemia111/coffee-empire/actions/runs/49964071724) |
| P07-03 · 本番ビルドと成果物 | PASS | Linux で本番ビルド成功。統合テスト1件で JS・CSS のサブパス、実ファイル、MIT 通知3件を検査。[初回 CI](https://github.com/anemia111/coffee-empire/actions/runs/49964071724) |
| P07-04 · PC のブラウザ動作 | PASS | Chromium 2件で表示、再読み込み、アセット、エラー監視、存在しないパスの HTTP 404 を確認。[初回 CI](https://github.com/anemia111/coffee-empire/actions/runs/49964071724) |
| P07-05 · 公開条件と実配信 | PASS | 初回 CI は公開無効時のアップロードとデプロイをスキップした。公開有効化後の [配信実行](https://github.com/anemia111/coffee-empire/actions/runs/49964208242) は成果物アップロードとデプロイに成功 |
| P07-06 · 公開 URL での確認 | PASS | [公開ページ](https://anemia111.github.io/coffee-empire/) を Chromium 160・1440×900 で確認。初回表示と再読み込みは HTTP 200、CSS の適用と JS の取得を確認、ブラウザ例外0件、存在しないパスは HTTP 404。配布ライセンスも HTTP 200 で3件の許諾文を取得 |

## F. Git 状態

ブランチは `main`。初回コミット `8a14fa5` の成果物で公開確認を行った。[リポジトリ](https://github.com/anemia111/coffee-empire)

## G. 未確定事項

ゲーム側の週次処理、会計、セーブ、マップ、対応端末の詳細は後続の設計・実装で扱う。

## H. リスク・ブロッカー

開発端末では Windows のアプリケーション制御が Vite の Rolldown ネイティブモジュールを拒否した。端末ポリシーを維持し、CI の Ubuntu で本番ビルドを検証した。単純な静的入口のため、将来の画面数・保存データ・シミュレーション負荷は別途計測する。

## I. 完了判定

技術上の受入基準6件を確認した。Phase 07 はオーナーの完了承認待ち。

## J. 次のフェーズ

Phase 08 のゲームエンジンと状態管理は未着手。
