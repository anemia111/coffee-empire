# PROJECT COFFEE EMPIRE 開発指示

## 毎回の開始手順

1. [MASTER_DIRECTIVE.md](MASTER_DIRECTIVE.md) と [PROJECT_STATUS.md](PROJECT_STATUS.md) を必ず読む。最新のユーザー指示と照合し、対象フェーズ、承認済み仕様、作業範囲、未解決事項、受入基準を確認する。
2. Git のブランチ、作業ツリー、既存実装、関連テストを確認する。既存の変更は保持する。
3. 影響範囲と検証方法を定め、承認された作業を進める。重要な未決事項や矛盾は選択肢と影響を記録し、影響を受けない作業を進める。

## 開発体制

- 親は GPT-6.2 Sol（`gpt-6.2-sol`）に固定し、要件、設計、分担、判断、品質、統合を担当する。指定モデルを利用できないときは開発着手前に制約を報告する。Astra 系列の利用は禁止する。
- 独立作業が複数ある場合は、担当範囲、書き込み対象、完了条件を明示して並行で委任する。複雑な推論・実装・デバッグ・セキュリティ監査・レビューは `sol_specialist`（GPT-6.2 Sol、通常 `high`）、一般実装・テスト・リファクタリング・最適化は `terra_implementation`（GPT-6.1 Terra、通常 `medium`）、情報収集・ファイル検索・定型作業は `luna_collection`（GPT-6 Luna、通常 `low`）を用いる。役割を指定できない環境では対応するモデルと推論強度を明示する。
- 適任者が利用できない場合は利用可能な指定モデルへ委任するか親が引き取る。小さな作業は親が担当し、確認済みの結果を再利用する。委任成果の差分、判断根拠、検証結果は別の担当者が確認する。確保できない場合は親が確認し、検証範囲を報告する。モデルの制約が結果に影響した場合は報告する。
- Codex 設定の変更時は、利用可能モデルと正式な設定項目を確認し、変更前に対象ファイルをバックアップする。変更後は新規セッションで読み込みと動作を検証する。

## 作業と承認

- [PROJECT_RULES.md](PROJECT_RULES.md) に従って調査、仕様変更、フェーズ進行、公開の承認を扱う。重要な判断と承認の証跡は [DECISION_LOG.md](DECISION_LOG.md) に残す。
- [ROADMAP.md](ROADMAP.md) で対象フェーズを確認する。Phase 00は管理基盤の整備に限定し、ゲーム、UI、試作品、依存関係、技術選定、デプロイは対象外とする。
- 調査や仕様を変更するときは [FEATURE_REGISTRY.md](FEATURE_REGISTRY.md) と [TRACEABILITY_MATRIX.md](TRACEABILITY_MATRIX.md) を参照し、根拠と承認を更新する。参考作品の未確認情報は確度を明記し、独自の提案を区別する。外部素材を採用するときは [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に記録する。
- 既存ファイルや Git 履歴の破壊、無断の force push、機密情報のコミット、未承認の公開を禁止する。

## 完了確認と報告

1. [QUALITY_STANDARD.md](QUALITY_STANDARD.md) と受入基準に沿って実行結果を記録する。UI がある作業では実ブラウザで確認し、性能は計測結果に基づいて判断する。
2. 状態、変更履歴、判断、リスク、仕様のリンクを必要に応じて [PROJECT_STATUS.md](PROJECT_STATUS.md)、[CHANGELOG.md](CHANGELOG.md)、[DECISION_LOG.md](DECISION_LOG.md)、[RISK_REGISTER.md](RISK_REGISTER.md)、[TRACEABILITY_MATRIX.md](TRACEABILITY_MATRIX.md) へ反映する。
3. [フェーズ報告テンプレート](docs/templates/PHASE_REPORT_TEMPLATE.md) に沿い、日本語で変更内容、各受入基準の結果と根拠、Git 状態、未確定事項、リスクを報告する。フェーズ完了はユーザー承認で確定する。
