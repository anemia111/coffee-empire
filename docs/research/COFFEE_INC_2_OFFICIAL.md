# Coffee Inc 2 公式情報調査

調査日 2026-12-17（JST）。担当 公式情報調査。各項目の VERIFIED は公式説明・更新履歴に記載があることを示す。実機動作の確認は含まない。

## 情報源

- A [App Store US · Coffee Inc 2](https://apps.apple.com/us/app/coffee-inc-2/id1573482724) · 販売元 Side Labs LLC、英語。Web 閲覧で説明、Version History、In-App Purchases を確認。
- B [Side Labs](https://www.sidelabs.com/) · 開発元サイト。Web 閲覧で冒頭説明、Side Labs Blog の日付と版を確認。
- C [App Store US · Coffee Inc 2+](https://apps.apple.com/us/app/coffee-inc-2/id6749188193) · Side Labs LLC。Web 検索結果の説明と Version History を確認。別製品の記載として扱う。
- D [Side Labs · Coffee Inc 2 製品ページ](https://www.sidelabs.com/coffeeinc2/) · Web 閲覧で Features の Global、Operate、Lead、Accounting、Equity を確認。

## RESEARCH-OFF-01 経営の概要

分類 VERIFIED。A の説明冒頭、D の冒頭と Features。小さなカフェから拡大し、商品開発、採用、広告、財務管理、都市展開、競合との競争を行うと説明される。D は豆の調達、カフェ設計、ブランド構築も挙げる。進行順序や需要計算は UNKNOWN。

## RESEARCH-OFF-02 店舗と商品

分類 VERIFIED。A の説明 What’s New。内外装と設備の変更、独自レイアウト、メニューと価格、新商品の作成、地域販促と都市規模の認知向上施策を記載。A の履歴 12.1（2024-03-27）は商品開発の Product Type 表示修正、15.3（米国配信表示 Feb 13）は内装レイアウト検証を記載。操作手順、価格弾力性、設備の処理能力は UNKNOWN。

## RESEARCH-OFF-03 人事と本社

分類 VERIFIED。A の説明 What’s New。従業員採用、満足度管理、店長への日常業務委任、従業員と顧客の突発事象、オフィス建設と HR、Finance、Marketing、Products、Engineering、Executive、Investment 部門、COO・CFO・CTO・CMO の採用とストックオプションを記載。権限分配、給与計算、部門の解放条件は UNKNOWN。

## RESEARCH-OFF-04 財務と投資

分類 VERIFIED。A の説明 What’s New。損益計算書、貸借対照表、キャッシュフロー報告、取締役会、役員報酬、配当、投資銀行を通じた IPO と買収、投資部門による不動産・株式市場への展開、個人資産と企業資産の区別を記載。A の履歴 13.0（2024-05-12）は事業用信用枠を記載。仕訳方式、株価形成、買収条件、銀行別の審査と利率の算出式は UNKNOWN。融資枠の金利連動は [RESEARCH-SYS-06](COFFEE_INC_2_SYSTEMS.md) を参照。

## RESEARCH-OFF-05 市場と世界

分類 VERIFIED。A の説明 What’s New はサンフランシスコ、シカゴ、ニューヨーク、東京、大阪、ロンドン、パリ、ベルリン、アムステルダム、ローマ、マドリード、シドニー、シアトルと USD、EUR、JPY、GBP を列挙。オンラインサービスとアプリの開発、農園での豆の生産、収穫と品質管理も記載。A の履歴 9.1（2023-06-27）は地図の建物フィルター改善を記載。都市間の需要連動、為替換算方法、競合 AI の判断式は UNKNOWN。

## RESEARCH-OFF-06 更新履歴

分類 VERIFIED。A の Version History の各版・日付・説明を、同じ履歴項目の HTML と埋め込みデータで照合した。以下は主な記載。日付に年がない場合はストア表示を保持した。

| 版 | 表示日 | 記載内容 |
| --- | --- | --- |
| 7.0 | 2022-11-29 | 仏リビエラ、別荘、車販売 |
| 9.0 | 2023-06-14 | ローマ追加 |
| 10.0 | 2023-08-22 | オークション拡張 |
| 11.0 | 2023-11-18 | シドニー追加 |
| 13.0 | 2024-05-12 | 信用枠、罰金支払改善 |
| 14.0 | 2024-10-19 | マドリード追加 |
| 15.0 | 2025-10-23 | 7 地域の農園 |
| 15.4 | Jun 18 | 倒産前の 4 週間の支払不能期間、警告と回復、売上高に基づく独禁法罰金 |
| 16.0 | Jul 29 | チュートリアル、トルコ語 |
| 16.1 | Oct 1 | iPhone Duo 対応 |
| 16.2 | Oct 19 | iPhone Duo 改善 |

B の Side Labs Blog は 2026-07-29 に 16.0 と 2+ 2.0 のチュートリアルを掲載。抽出テキストで説明が次の版番号の前に並ぶ場合があるため、版は履歴項目の構造で確認した。[RESEARCH-SYS-09](COFFEE_INC_2_SYSTEMS.md#版表示の照合)

## RESEARCH-OFF-07 配信形態

分類 VERIFIED。A の説明と In-App Purchases は iCloud 同期、広告なし、Real Estate、Venture、Sports、Custom Interior、Auction、Private Jet の購入項目を記載。B の Apple Arcade edition と C の説明は 2+ では全機能解放、広告・アプリ内購入なしと説明する。通常版での機能ごとの購入要否や条件は個別実機確認が必要。C の 2+ 更新履歴は通常版の版番号と区別する。

## 制約と次の調査

公式説明の記載を確認した。ゲーム画面、操作、数値、内部計算式、地域ごとの配信差は未確認。関連 FEATURE ID は採否決定前のため未付与。実画面と操作記録で説明の具体的な挙動を確認する必要がある。


## RESEARCH-OFF-08 チュートリアルの意図

分類 VERIFIED。Side Labs の [2026-07-29 開発ブログ](https://sidelabsblog.substack.com/p/tutorial-for-new-players-and-turkish) を Web 閲覧。Why Now? と Available Now によれば 16.0 / 2+ 2.0 で秘書が週進行、初店舗、都市展開、画面操作を紹介し、戦略の答えは指示しない。両版は機能同一と同記事は説明する。具体的な画面遷移は未確認。 [2026-06-04 発表](https://sidelabsblog.substack.com/p/coffee-inc-2-is-now-available-on) の冒頭では Arcade 版提供開始と全機能解放を説明する。
