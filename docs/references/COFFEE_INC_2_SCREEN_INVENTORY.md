# Coffee Inc 2 参考画面インベントリ

Phase 01 の記録を整理した参考作品の表示一覧。画像や動画の個別フレームで見えた事実を **OBSERVED**、開発元が表示や UI の挙動を明記した内容を **VERIFIED** とする。動画は 2024 年の投稿者プレイで、収録版と現行版の一致は未確認。金額はそのプレイ中の例を示す。SCREEN ID は参考作品の画面と表示の識別に使う。[観察記録](../research/COFFEE_INC_2_PLAY_OBSERVATIONS.md) · [Phase 01 調査報告](../research/PHASE_01_REPORT.md)

| ID・名称・種類 | 表示の根拠と確度 | 個別の未確認事項 |
| --- | --- | --- |
| SCREEN-001 都市表示・画面 | **OBSERVED** 道路、建物、水面・橋、色付き印、都市名。東京の動画では金額と日付も表示。RESEARCH-PLAY-01、RESEARCH-PLAY-03、RESEARCH-PLAY-04、RESEARCH-PLAY-05、RESEARCH-PLAY-06。[App Store iPhone画像先頭3枚](https://apps.apple.com/us/app/coffee-inc-2/id1573482724) · [0:50](https://www.youtube.com/watch?v=47znXKZUhNk&t=50s) · [1:52](https://www.youtube.com/watch?v=47znXKZUhNk&t=112s) · [4:01](https://www.youtube.com/watch?v=47znXKZUhNk&t=241s) · [11:26](https://www.youtube.com/watch?v=47znXKZUhNk&t=686s) | マーカーの意味、選択や遷移、パン・ズーム入力、日付の更新条件、現行版での操作は UNKNOWN。 |
| SCREEN-002 都市画面上の建物画像付き表示 | **OBSERVED** 都市画面に建物画像を含む表示。RESEARCH-PLAY-08。[0:58付近](https://www.youtube.com/watch?v=47znXKZUhNk&t=58s) | 正式名称、表示の形式と条件、物件条件、選択入力、建設画面への遷移、現行版での有効性は UNKNOWN。 |
| SCREEN-003 ストアを建設・画面 | **OBSERVED** 外装・インテリア・設備・保証金の内訳、合計 ¥21,375,860、着工ボタン。RESEARCH-PLAY-08。[1:05からの1:07前後](https://www.youtube.com/watch?v=47znXKZUhNk&t=65s) | 起動条件、必須入力、契約・費用確定、前後の遷移、ラベルの現行版での有効性は UNKNOWN。 |
| SCREEN-004 無料 WIFI・画面 | **OBSERVED** 機器の絵、矢印、¥30,000。RESEARCH-PLAY-05。[2:16](https://www.youtube.com/watch?v=47znXKZUhNk&t=136s) | 表示条件、矢印の入力と効果、費用確定、前後の遷移、現行版のラベルと有効性は UNKNOWN。 |
| SCREEN-005 週間業績・画面 | **OBSERVED** 週間売上 ¥0、週間純利益 −¥516,774。RESEARCH-PLAY-09。[1:36](https://www.youtube.com/watch?v=47znXKZUhNk&t=96s) | 表示条件、遷移、操作入力、金額の内訳と再現性、現行版のラベルと有効性は UNKNOWN。 |
| SCREEN-006 フロアを追加・画面 | **OBSERVED** 商品開発部、宣伝部の項目と追加スイッチ。RESEARCH-PLAY-07。[21:11](https://www.youtube.com/watch?v=47znXKZUhNk&t=1271s) | 解放・表示条件、スイッチ入力の効果、費用、遷移、現行版のラベルと有効性は UNKNOWN。 |
| SCREEN-007 投資銀行の証券引受業務・画面 | **OBSERVED** 取引所、証券コード、株数の増減ボタン、金額表示。RESEARCH-PLAY-07。[22:02](https://www.youtube.com/watch?v=47znXKZUhNk&t=1322s) | 起動条件、入力可能範囲、成立条件と取引実行、遷移、現行版のラベルと有効性は UNKNOWN。 |
| SCREEN-008 Atlas・地域選択 | **VERIFIED** v15.0以降の空港ナビゲーションでは、Atlas で地域を選択するとその地域の行き先が表示されると開発元が説明。RESEARCH-SYS-02。[New Airport Guide「Destinations Are Missing!」](https://sidelabsblog.substack.com/p/new-airport-guide) | 実画面の配置、行き先が選べない場合の表示、移動確定までの画面順は UNKNOWN。 |
| SCREEN-009 支払不能警告・会社ボタンの表示 | **VERIFIED** v15.4 の開発元説明には、支払不能時に会社ボタンに赤い警告が表示され、現金残高と倒産までの残り週数を示すとある。RESEARCH-SYS-07、RESEARCH-OFF-06。[A More Realistic Approach to Bankruptcy「Bankruptcy Rule Changes」](https://sidelabsblog.substack.com/p/a-more-realistic-approach-to-bankruptcy) | 実画面の配置、押下時の遷移、現金残高がちょうどゼロの場合の表示条件は UNKNOWN。 |

## 画面の存在が未確認の調査領域

次の一覧は、機能を根拠に画面の確認が必要な箇所を記録する。各領域の独立画面やパネルは **UNKNOWN** のため、SCREEN ID は未割当。

| 未確認領域 | 機能説明の根拠 | 調査で未確認の事項 |
| --- | --- | --- |
| 店舗設定・商品・人事 | **VERIFIED** RESEARCH-PLAY-02、RESEARCH-OFF-02、RESEARCH-OFF-03。[App Store「バージョン2の特徴」](https://apps.apple.com/jp/app/coffee-inc-2/id1573482724) | メニューや価格の編集場所、新商品開発の画面、人員・店長委任の入力と導線。 |
| 会計・取締役会・融資 | **VERIFIED** RESEARCH-OFF-04、RESEARCH-SYS-03、RESEARCH-SYS-06。[Side Labs「Accounting」](https://www.sidelabs.com/coffeeinc2/) · [開発元の財務諸表の例「Step by Step Example」](https://sidelabsblog.substack.com/p/about-depreciation-e2e23694234c) · [開発元の融資枠解説](https://sidelabsblog.substack.com/p/business-line-of-credit) | 三表がそれぞれ独立画面か、集計期間の切替、取締役会の議案選択、融資枠の申込・返済フォーム。 |
| 株式・不動産・買収 | **VERIFIED** RESEARCH-OFF-04、RESEARCH-OFF-07。[Side Labs「Equity」](https://www.sidelabs.com/coffeeinc2/) · [App Store「バージョン2の特徴」](https://apps.apple.com/jp/app/coffee-inc-2/id1573482724) | 証券引受画面以外の注文、物件取引、買収条件の入力画面。 |
| 農園・供給・豆在庫 | **VERIFIED** RESEARCH-SYS-05。[開発元「Coffee Bean Inventory」「Supply Chain」](https://sidelabsblog.substack.com/p/new-feature-coffee-plantation) | 豆在庫の表示単位、ブレンド優先順位の指定方法、農園や供給部門への導線。 |
| チュートリアル・セーブ | **VERIFIED** RESEARCH-OFF-07、RESEARCH-OFF-08、RESEARCH-SYS-01。[開発元「Why Now?」](https://sidelabsblog.substack.com/p/tutorial-for-new-players-and-turkish) · [App Store の配信説明](https://apps.apple.com/us/app/coffee-inc-2/id1573482724) | 秘書の案内表示と閉じ方、セーブ選択・復元・競合時の表示。 |
