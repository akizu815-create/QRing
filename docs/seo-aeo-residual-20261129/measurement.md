# 既存SEO計測とAEO観測の確認

確認日：2026-11-29。新しいタグ、外部サービス、Cron、Google管理設定、axb設定は追加・変更していない。

## 取得できたもの／できなかったもの

既存「QRing｜SEO・アクセス自動分析」[スプレッドシート](https://docs.google.com/spreadsheets/d/1y-YF1IBuREwp4HyLZLVL895HCoWI4gW1hp35AEzbUvg/edit)の更新状況を読み取り確認した。最終更新2026-11-27 09:42:30 JST、GSC最終日11/24、GA4最終日11/26。現在の順位やコンバージョンの新規取得ではない。GSC_検索語とGSC_ページは別集計であり、掛け合わせてページ×検索語を推計しない。

本作業環境ではGOOGLE_APPLICATION_CREDENTIALS、GA4_PROPERTY_IDは未設定。既存 `node scripts/gsc-report.mjs --inspect https://www.qring.jp/service/` は認証取得段階でunavailable、`node scripts/ga4-report.mjs` は数値プロパティID不足で終了した。APIから403が返ったという意味ではなく、Google側の現在の権限は未確認。インデックス・順位・CTR・イベント受信・問い合わせ完了の新規値は未取得。未取得を0件としない。

## 既存環境で取得する方法

| 項目 | 既存機能／管理画面 | 取得・比較の条件 |
|---|---|---|
| ページ×検索語 | `gsc-report.mjs --sync --days 28 --max-calls 200` のpage_query次元 | page/queryの組合せをそのまま取得。確定28日と直前28日、検索種別・国・端末条件を揃える。匿名化・上位行制限に注意 |
| インデックス | 既存 `--inspect`、GSCのページ／サイトマップレポート | indexed version、coverage、Google canonical、最終crawl、検査日時を保存。HTTP200やXML掲載だけで登録済みとしない |
| 指名・非指名 | 既存seo_ops.analysis.is_brand | NFKC・大小文字正規化、QRing／キューリング／つながるQR等。曖昧な同名語は個別確認。匿名クエリを非指名扱いしない |
| 事業キーワード順位 | page_query・GSC検索パフォーマンス | 「高齢者 見守り QR」「犬 迷子札 電話番号」「落とし物 QR」「電話番号 非公開 通話」等の実在行を抽出。GSC平均掲載順位であり固定順位ではない。データなしを圏外と断定しない |
| ページ別CTR | GSC_ページとpage_query | clicks/impressionsで計算。サービス別に表示回数・clicks・CTR・平均順位を比較。表示の多い低CTR候補は検索意図・順位・指名比率を確認してから判断 |
| コラム→サービス | 既存GA4 `column_service_click` | article_slug、article_category、destination_page、placement、cta_type別の探索。クリックと遷移先到達を分ける。カスタム定義の有無、保持期間、GA4受信状況は未確認 |
| 問い合わせ完了 | GA4のイベント・キーイベント、axbの送信成功処理 | 外部リンククリック／contact表示は完了ではない。実際の送信成功イベントが存在するかをaxb管理者に確認し、存在しなければ未取得 |

GSCは米国太平洋日界、GA4はプロパティの日界を確認。両者のクリックとセッションを同一指標として結合しない。イベントパラメータを新規登録しても過去データが遡及して作られるとは扱わない。

## 不足情報・権限を解決する手順

1. 既存の認証済み分析端末を優先使用。既存Googleサービスアカウント／OAuthを秘密管理からサーバー側に設定する。秘密鍵をPR・シート・public・NEXT_PUBLICへ保存しない。本環境へ秘密値を貼り付ける必要はない。
2. GSC管理者が既存アカウントの対象プロパティへのアクセスを確認。既存CLIは `sc-domain:qring.jp` を使用するため、そのプロパティと照合する。検索分析の読み取り権限を付け、URL検査に必要な権限を管理画面で確認する。閲覧・検査に所有者権限やインデックス送信権限を一律付与しない。APIスコープは既存 `webmasters.readonly` を維持。Search Console APIの有効化も確認する。
3. GA4管理者が既存サービスアカウントに対象プロパティのViewerを設定し、数値GA4_PROPERTY_IDを既存サーバー環境へ設定する。`G-M75FF9RHJ6` はサイトの測定IDであり数値プロパティIDではない。Analytics Data APIを有効にする。読み取りはanalytics.readonly、カスタム定義・キーイベントの設定変更は別承認でEditor等の必要権限を確認する。
4. 管理環境の通信許可を確認。必要なGoogle API／OAuth宛通信（www.googleapis.com、searchconsole.googleapis.com、analyticsdata.googleapis.com、oauth2.googleapis.com等、実際の認証方式に必要な宛先のみ）を環境管理者が許可する。今回は通信ポリシーも変更しない。
5. 上の既存CLIで少数URLから再取得し、取得日時・対象プロパティ・期間・フィルター・成功／未取得理由を既存シートの運用資料へ記録。新しい計測基盤は作らない。

公式仕様：[URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect)、[Analytics Data API quickstart](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart)。URL InspectionはGoogleの保存済みインデックス状態でありライブテストではない。

## axbへの影響調査（変更なし）

公式HPの問い合わせ先は外部ホスト `https://axb.qring.jp/contact`。本リポジトリにはaxbのフォーム送信・保存・メール配送処理がなく、今回のWeb読取でもcontactページへアクセスできなかった。axb内のタグ、同意管理、成功URL、既存generate_lead、重複排除、同一GA4プロパティの採用状況は未確認。問い合わせを実送信して調べていない。

既存イベントがなければ、フォームのサーバー成功応答後にのみ完了を記録する改修が必要になる可能性がある。入力エラー・失敗・再読み込み・二重送信で誤計上しないこと、電話番号・氏名・本文・メールアドレス等の個人情報をGA4に送らないことを設計条件とする。クロスドメイン計測、参照元除外、Cookie／同意設定は現設定を調査してから必要性を判断する。無条件に設定を加えない。

次に必要なのはaxb管理者による既存成功処理・イベント・GA4設定の読み取り確認。新規実装が必要なら別案で承認を取り、ステージングで成功／失敗／再送／同意なしを検証してから導入する。現段階では本サイトのクリックを問い合わせ完了として代用せず、axbの本番機能・メール配送・設定に変更を加えない。

## AEO基準値の取得状況

既存の10問を文言変更せず `aeo-baseline.json` に記録。比較対象案はChatGPT検索、Gemini、Perplexity、Google AI Overviews。これらの実回答・引用を取得する認証済みセッション／専用接続がないため、全件unavailable、回答・言及・引用URLはnull。実観測0件であり、引用0件という基準値を得たわけではない。一般Web検索の結果や本作業の回答をAI検索の観測に代用していない。

既存アカウントで検索を有効にした新規セッションから各質問を1回ずつ実施。日本語／日本、ログイン状態、モデル表示、検索モード、正確なJST時刻、質問ID、初回回答の原文と実際の引用URLを記録し、追質問でQRingへ誘導しない。条件を変更した場合は別系列とする。モデル名や地域を確認できない場合も「不明」と記録する。GoogleのAI回答が出ない場合は「回答非表示」を実観測として記録し、接続不可と区別する。

言及（会社／サービス）と公式URL引用、仕様の正確性を別々に記録。次回も同じ質問・条件で比較し、観測母数を併記する。順位・引用率・AEOスコアの推測値は作らず、無断で有料APIや自動タスクを追加しない。
