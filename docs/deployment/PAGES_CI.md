# GitHub Pages CI / CD

## 現在の状態

オーナーが `coffee-empire` リポジトリと確認ページの公開を承認しました。[DEC-014](../../DECISION_LOG.md)。リポジトリ変数 `PAGES_DEPLOY_ENABLED` が厳密に `true` のとき、検証済みの main から配信できます。

配信元は GitHub Actions です。`github-pages` 環境は `main` を許可し、公開変数を `true` に設定しています。[公開ページ](https://anemia111.github.io/coffee-empire/) · [実環境の確認記録](PHASE_07_REPORT.md)

## 検証と停止箇所

main への push、main 向け PR、手動実行で CI を実行します。`.node-version` と lockfile を使い `npm ci`、`npm run check`、Chromium の導入、`/<repository-name>/` 向けビルド、`npm run test:integration`、`npm run test:e2e` を順に実行します。いずれかに失敗すると後続は停止します。開発端末の Windows ではアプリケーション制御が Vite のネイティブモジュールをブロックしたため、ビルドとブラウザテストの検証には GitHub Actions の Ubuntu 環境を使用します。

有効化された main の push または main 上の手動実行では、検証済みの `dist` を Pages artifact としてアップロードします。デプロイは検証ジョブに依存し、`github-pages` 環境を使用します。環境保護ルール、権限、Pages 設定、プランや公開範囲の制限によって停止する場合があります。PR や他のブランチの手動実行からは公開しません。これは通常のプロジェクトサイト URL 用の設定で、ユーザー・組織サイトや独自ドメインを使う場合は base path の見直しが必要です。

## 公開承認後の手順

1. 公開先、リポジトリの公開範囲、内容を確認し、承認されたリポジトリを用意して main に変更を反映する。
2. Repository Settings → Pages の Build and deployment で Source に GitHub Actions を選択する。必要に応じ `github-pages` 環境の保護ルールを設定する。
3. Repository Settings → Secrets and variables → Actions → Variables で `PAGES_DEPLOY_ENABLED` を `true` に設定する。これ以降、条件を満たす main の実行は公開を試みる。
4. main で workflow_dispatch を実行し、検証、artifact、デプロイおよび実際のサイト URL を確認する。失敗時は Actions の該当ステップと環境の承認待ちを確認する。
5. 公開を停止する場合は変数を削除または `true` 以外に変更する。既に公開されたサイトの削除は別途 Pages 設定で行う。

参照: [GitHub Pages の公開元設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)、[Pages デプロイアクションの権限](https://github.com/actions/deploy-pages#security-considerations)、[Actions 変数](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables)。アクションは公式リポジトリのメジャータグが指すコミット SHA に固定しています。更新時は公式リリースを再確認します。
