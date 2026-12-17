# 第三者素材・ライセンス通知

Phase 07 の確認ページは React、React DOM、scheduler を実行時に使用する。開発・検証用の依存関係と正確な版は `package-lock.json` を参照する。

導入前に権利者、出典 URL、取得日、バージョン、ライセンス、利用条件、改変の有無、表示義務、配布範囲を確認し、以下に記録する。条件を確認できない素材は利用しない。参考作品のソースコード、画像、音楽、ロゴ、商標、独自グラフィックを無断流用しない。

| 名称・版 | 権利者 | 出典・取得日 | ライセンス・条件 | 用途・改変 | 通知・配布義務 | 確認状態 |
|---|---|---|---|---|---|---|
| React 19.3.1 | Meta Platforms, Inc. and affiliates | [npm](https://www.npmjs.com/package/react/v/19.3.1) · 2026-12-17 | MIT | 公開ページの表示。パッケージを使用 | 著作権・許諾文を配布物に同梱 | パッケージの LICENSE を確認 |
| React DOM 19.3.1 | Meta Platforms, Inc. and affiliates | [npm](https://www.npmjs.com/package/react-dom/v/19.3.1) · 2026-12-17 | MIT | DOM 描画。パッケージを使用 | 同上 | 同上 |
| scheduler 0.28.0 | Meta Platforms, Inc. and affiliates | [npm](https://www.npmjs.com/package/scheduler/v/0.28.0) · 2026-12-17 | MIT | React DOM の間接依存 | 同上 | 同上 |

本番ビルド時に `dist/THIRD-PARTY-LICENSES.md` へ通知を出力する。
