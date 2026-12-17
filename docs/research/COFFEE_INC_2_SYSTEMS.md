# Coffee Inc 2 · 経営システムの接続

- 調査日 2026-12-17（JST）
- 対象は通常版 Coffee Inc 2。版ごとの記述は、開発元が記事や配信ページで指定した版に限る。
- 調査方法は Side Labs の公開記事本文、米国・日本の配信ページ、公開プレイ資料の照合。以下の `VERIFIED` は公開記述の確認範囲を示す。数値例は開発元が説明した例に限る。

| RESEARCH ID・確度 | 確認事項・経営上の判断 | 出典・該当箇所 | 未確認事項 |
| --- | --- | --- | --- |
| RESEARCH-SYS-01 · VERIFIED | 週を進める操作と、初店舗の開業・都市展開・画面移動を秘書が案内する。チュートリアルの追加は開発元が通常版16.0と明記 | [Side Labs, Tutorial for New Players, and Turkish Support（2026-07-29）](https://sidelabsblog.substack.com/p/tutorial-for-new-players-and-turkish)「Why Now?」「Available Now」 | 週の内部処理順序、日単位の処理、まとめ送り、ヘルプの閉じ方や再表示 |
| RESEARCH-SYS-02 · VERIFIED | 都市間移動には v15.0 から Atlas の地域選択がある。主要都市同士の直行便と、産地やリゾートへの乗り継ぎを区別。開発元は街路・地区・主要建造物を実都市に寄せる制作方針を説明 | [Side Labs, New Airport Guide（2026-02-23）](https://sidelabsblog.substack.com/p/new-airport-guide)「Destinations Are Missing!」「How to Reach Origins and Resorts」「3D Map Availability」 | 市内の交通、駅、公園、住宅・商業・観光等の地区や人口分布が需要に与える影響。マーカーの絞り込み条件、ズームやパンの可動範囲 |
| RESEARCH-SYS-03 · VERIFIED | 店舗の外装・内装・設備に先払いした金額を資産に計上し、投資キャッシュフローに反映する例を開発元が公開。多くの有形資産で耐用5年・残存価額25%を設定し、償却額を週次で計上。例として1万ドルの機器で週約29ドル。早期閉店では残存価額での売却と再編費用が生じる説明 | [Side Labs, About Depreciation（2024-03-29）](https://sidelabsblog.substack.com/p/about-depreciation-e2e23694234c)「First off」「Step by Step Example」「Closing a Store with Property Value」 | 例外資産の全一覧、丸めや仕訳実装、現行版での再現、立地や設備品質の売上係数 |
| RESEARCH-SYS-04 · VERIFIED | v15.3でカスタム内装の動線検証を追加。既存の対象レイアウトで検証に失敗するとアニメーションを停止し、営業・売上・顧客の処理は継続する。無効なテンプレートは修正まで新店に使えない | [Side Labs, Custom Interior Layout Validation（2026-02-14）](https://sidelabsblog.substack.com/p/custom-interior-layout-validation)「What’s New」「Existing Custom Interiors」 | 通常時に内装や演出のどの値が経営結果に影響するか。判定のアルゴリズムと編集操作の全手順 |
| RESEARCH-SYS-05 · VERIFIED | 開発元記事の v15.0 で農園と豆在庫を追加。店舗は優先順位が高く在庫のあるブレンドを自動使用し、保管期限を迎えた余剰豆は卸売に回す。商用豆と自家収穫の配合、供給部門、品種開発も説明。農園の稼働費と機器償却は収穫前に仕掛資産へ積み、収穫後に在庫へ振り替える。記事では、稼働費と償却費の合計を収穫重量で割って豆単価を求める。植え付けから数年間収穫のない期間もある | [Side Labs, New Feature: Coffee Plantation（2025-10-23）](https://sidelabsblog.substack.com/p/new-feature-coffee-plantation)「Coffee Bean Inventory」「Wholesale Market」「Coffee Bean Breeding」「Plantation CapEx」 | 店舗別に在庫を配分する規則、全ブレンド欠品時の販売、卸価格の算出式、品種育成の成功確率、商品需要との定量関係 |
| RESEARCH-SYS-06 · VERIFIED | 通常の融資は申請と審査の待ち時間があり、契約済み融資枠は限度内なら即時借入が可能と説明。利息は利用残高にかかり、当該国の金利に連動。年次の再審査があり、オフィスの財務部門で管理できる | [Side Labs, Business Line of Credit（2024-05-12）](https://sidelabsblog.substack.com/p/business-line-of-credit) 本文 | 銀行別の審査閾値、実行日、利率の式、返済エラー、限度額を超えているときの操作 |
| RESEARCH-SYS-07 · VERIFIED | 開発元は v15.4 で即時倒産から4週間の回復猶予へ変更したと説明。期間満了時に現金残高がマイナスなら倒産する。債務は残り、資産売却、追加借入、資本調達で現金残高を正に回復できる。期間中は四半期配当・オートセーブを停止し、回復後に再開。将来の独禁法罰金は直近12カ月売上を基準とするよう変更 | [Side Labs, A More Realistic Approach to Bankruptcy（2026-06-18）](https://sidelabsblog.substack.com/p/a-more-realistic-approach-to-bankruptcy)「Bankruptcy Rule Changes」「Antitrust Fine Improvements」 | 判定の厳密な順序、ゼロ残高の境界、罰金率、競合にも同条件が適用されるか、現行版の挙動 |
| RESEARCH-SYS-08 · VERIFIED | 日本の配信説明は国ごとの GDP 成長率・政策金利の差、近隣ライバルとの価格・メニュー競争、店舗スタッフの意欲と生産性、週ごとの店内の出来事、都市単位の広告、取締役会での配当・役員報酬を説明する | [日本 App Store「Coffee Inc 2」](https://apps.apple.com/jp/app/coffee-inc-2/id1573482724)「バージョン2の特徴」 | 景気変動・インフレ・価格弾力性、顧客セグメント、競合の出店・撤退・資金・難易度補正、競合の意思決定式 |

## 版表示の照合

| RESEARCH ID・確度 | 公開資料の記載 | 扱い |
| --- | --- | --- |
| RESEARCH-SYS-09 · VERIFIED | 日米 App Store の公開 HTML と埋め込みデータで版番号と説明の組を確認し、開発元記事と照合。融資枠は v13.0（2024-05-12）、マドリードは v14.0（2024-10-19）、農園は v15.0（2025-10-23）で一致 | 検索用の抽出テキストで隣り合う行を組み合わせると、次の版へ誤って割り当てられる場合があった。版の対応は同じ履歴項目内で確認した。[融資枠](https://sidelabsblog.substack.com/p/business-line-of-credit) · [マドリード](https://sidelabsblog.substack.com/p/new-city-madrid) · [農園](https://sidelabsblog.substack.com/p/new-feature-coffee-plantation) · [米国 App Store](https://apps.apple.com/us/app/coffee-inc-2/id1573482724) · [日本 App Store](https://apps.apple.com/jp/app/coffee-inc-2/id1573482724) のバージョン履歴 |

## 調査上の解釈

- **INFERRED** 店舗業績を改善するループと、規模が増したときに監督・財務・資本配分へ時間を使うループが重なっている。店舗単位の委任と本社部門の管理、週次の会計・資金判断が根拠。進行順や最適な戦略はプレイヤーごとに変わり得る。[Side Labs 製品ページ「Operate」「Lead」「Accounting」「Equity」](https://www.sidelabs.com/coffeeinc2/)
- **INFERRED** 店舗経営で見るべき数字は利益と現金の両方。設備代金は先に出て、利益には週次の償却費が出る。資金の足りない週に取れる手段も借入、融資枠、資産売却で異なる。具体的な回収期間や破綻確率は観測していない。[減価償却](https://sidelabsblog.substack.com/p/about-depreciation-e2e23694234c) · [融資枠](https://sidelabsblog.substack.com/p/business-line-of-credit) · [支払不能](https://sidelabsblog.substack.com/p/a-more-realistic-approach-to-bankruptcy)
