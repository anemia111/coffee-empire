# プロジェクト状況

更新日 2026-12-17（JST）

| 項目 | 状況 |
| --- | --- |
| 現在のフェーズ | Phase 07 · GitHub Pages・CI/CD基盤構築 |
| 現在のタスク | [Phase 07 報告](docs/deployment/PHASE_07_REPORT.md) の提出と完了承認待ち |
| フェーズ状態 | `PENDING APPROVAL` |
| 承認済みの作業範囲 | Phase 07 への進行と確認ページ・プロジェクト文書・公開基盤コードの公開（[DEC-013〜014](DECISION_LOG.md)） |
| 完了した作業 | Phase 00〜06。Phase 07 の確認ページ、CI、独立レビュー、Pages 公開と実環境検証 |
| 残作業 | Phase 07 の完了承認 |
| 検証環境 | Windows 上の Vite 起動制約があるため、ビルドは Ubuntu の CI で検証済み。公開 URL は Windows の Chromium で検証済み |
| 次のフェーズ | Phase 08 · 未着手 |

## 未確定事項

- 正式名称、世界観、ゲームプレイループ、時間進行、機能採否。参考作品の調査に基づいて提案する。
- マップ表現、画面・操作、デザインシステム、アクセシビリティの詳細。
- 経済・経営・会計モデル、競合企業の意思決定、保存形式、性能の数値目標。
- ゲーム実装に使う技術スタックとアーキテクチャの詳細。

## Phase 01

公式資料、公開プレイ資料、補助的な攻略情報を対象に、機能、画面、操作、ゲーム進行、経営判断を調査した。[Phase 01 調査報告](docs/research/PHASE_01_REPORT.md) に出典、該当箇所、確度、未確認事項を記録した。

オーナーは 2026-12-17（JST）に Phase 01 の完了を承認した。[DEC-006](DECISION_LOG.md)

## Phase 02

[Phase 02 報告](docs/references/PHASE_02_REPORT.md) に機能28件、画面・表示9件、画面未確認領域5件をまとめた。オーナーは 2026-12-17（JST）に Phase 02 の完了を承認した。[DEC-007](DECISION_LOG.md)

## Phase 03

[マスターゲームデザイン仕様書案 v0.1](docs/specifications/MASTER_GAME_DESIGN_DRAFT.md) に16件の仕様案を記録した。オーナーは 2026-12-17（JST）に Phase 03 の完了を承認した。[DEC-008](DECISION_LOG.md)

## Phase 04

PC先行（[DEC-009](DECISION_LOG.md)）の [UI・UX設計案](docs/ui/UI_UX_DESIGN_DRAFT.md) と [デザインシステム案](docs/design-system/DESIGN_SYSTEM_DRAFT.md) を作成した。オーナーは 2026-12-17（JST）に Phase 04 の完了を承認した。[Phase 04 報告](docs/ui/PHASE_04_REPORT.md) · [DEC-010](DECISION_LOG.md)

## Phase 05

[週次統合モデル案](docs/simulation/WEEKLY_SIMULATION_MODEL_DRAFT.md) と [Phase 05 報告](docs/simulation/PHASE_05_REPORT.md) に8モデルと検算結果を記録した。オーナーは 2026-12-17（JST）に Phase 05 の完了を承認した。モデル係数や方式の採否は引き続き個別判断。[DEC-011](DECISION_LOG.md)

## Phase 06

[技術・アーキテクチャ選定案 v0.1](docs/architecture/ARCHITECTURE_SELECTION_DRAFT.md) と [Phase 06 報告](docs/architecture/PHASE_06_REPORT.md) に、PC先行の候補比較、ゲーム処理・会計・保存の境界、検証計画を記録した。TypeScript、Vite、React DOM/SVG、IndexedDB を第一候補とする。オーナーの「次に行って」に基づいて Phase 07 に進み、TypeScript・Vite・React を公開基盤に使用した。[DEC-012〜013](DECISION_LOG.md)

## Phase 07

GitHub Actions で本番ビルドとテストを実行し、GitHub Pages へ配信した。PC の Chromium で公開ページ、再読み込み、JS・CSS、404、ライセンス通知を確認した。[公開ページ](https://anemia111.github.io/coffee-empire/) · [Phase 07 報告](docs/deployment/PHASE_07_REPORT.md)

## Phase 00 受入記録

検証日 2026-12-17（JST）。添付の開発指令第19章に対応する。オーナーは同日、Phase 00 の完了を承認した。[DEC-005](DECISION_LOG.md)

| # | 受入基準 | 結果 | 根拠 |
| --- | --- | --- | --- |
| 1 | 必要な管理文書 | PASS | 指定されたルートの13文書と `.gitignore` を確認 |
| 2 | AGENTS.md から重要文書を参照 | PASS | 必読文書、承認、品質、報告への相対リンクの参照先を確認 |
| 3 | マスター開発指示の保存 | PASS | 添付原文と `MASTER_DIRECTIVE.md` の SHA-256 が一致 |
| 4 | GitHub Pages 前提の開発条件 | PASS | README と運営規則に公開環境、ブラウザ側の処理、費用条件、Actions を記録 |
| 5 | 参考作品の調査方針 | PASS | 運営規則と調査テンプレートに対象、情報源、確度、記録項目を定義 |
| 6 | 承認制度 | PASS | 運営規則に決定権、承認の証跡、フェーズ進行を定義 |
| 7 | 仕様トレーサビリティ | PASS | 調査・機能・仕様・画面・モデル・実装・テスト・受入・結果・承認を結ぶ列を確認 |
| 8 | 品質保証制度 | PASS | 品質基準に機能、画面、経済、会計、テスト、性能、Pages 互換性を記録 |
| 9 | リスク管理制度 | PASS | リスク8件に影響、対応、状態を記録 |
| 10 | ロードマップ | PASS | Phase 00〜29 の順序と範囲を確認 |
| 11 | 未確定事項の明示 | PASS | 本書と意思決定記録に仕様、設計、技術、公開先を未決定として記載 |
| 12 | テンプレート | PASS | 指定された8件のファイルと必須項目を確認 |
| 13 | 文書間の重大な矛盾 | PASS | 管理文書とテンプレートを作成者と異なる担当者が確認し、統合時に承認・範囲・参照を照合 |
| 14 | 未承認のゲーム実装が存在しない | PASS | 作業ツリー一覧と成果物の内訳を照合し、ゲーム関連ディレクトリには `.gitkeep` のみを確認 |
| 15 | 既存のリポジトリを破壊していない | PASS | 初期化前はリポジトリ外。現ディレクトリで新規初期化し、既存の `work/` と `outputs/` を保持 |
