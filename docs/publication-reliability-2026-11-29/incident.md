# 11/29公開調査・復旧記録

対象：2026/11/29 08:00 JST予定「なぜ人は物をなくすの？」、`/column/why-we-misplace-things/`。HOME固定3記事は変更しない。記事データ・版・時刻・本番設定に変更なし。

## 確認済みの時刻と区別

| 項目 | JST | 観測 |
|---|---|---|
| 本日の予定公開 | 11/29 08:00:00 | 承認版・公開判定は既存テストとデータで確認 |
| 予定のprewarm | 11/29 07:50 | 08:16および以降の照会で対応run未記録 |
| 再照合の予定 | 11/29 08:13、08:43 | 08:47照会まで対応run未記録 |
| 本日対象の実処理開始 | 未確認 | plan/build/deployの本日runが存在しない観測 |
| 本日対象のビルド完了 | 未確認 | 未起動をビルド失敗と記録しない |
| 本日対象の実公開 | 未確認 | 公式一覧を閲覧した結果は28件。詳細取得エラーをHTTP404と断定しない |
| 直近の公開照合run作成 | 11/29 05:52:58 | run46188693064、plan開始05:53:06、完了05:53:16。build/deployはskip |
| 直近のwatchdog run作成 | 11/29 06:13:26 | run46190476135、heartbeat開始06:13:29、完了06:13:42。runの結論successはその時点の120分判定 |
| 最後の実配信確認 | 11/28 21:54:26 | run46146851603の初回attempt。本文検証完了21:54:28。後の22:09再実行はno-op |

08:47時点：主な原因は公開runの未作成／未起動。通常の08:00後buildの所要時間による遅れとは区別する。GitHubの内部原因やscheduleが最終的に届くかは不明。Actions公式に遅延/drop可能性の記載はあるが、今回の内部原因を確定する根拠ではない。

## 調査時の接続制約

GitHub connectorでrun・job・step時刻を取得できる。connectorにはworkflow_dispatchの起動ツールがなく、シェルの`gh api`は`api.github.com`への通信でForbidden。`www.qring.jp`のcurlはproxy CONNECT403。認証token自体の無効性をこの通信失敗から断定しない。

Cloud環境にapi.github.comとwww.qring.jpの接続を追加する要求は「The published configuration does not allow this network access」と拒否された。既存設定を回避せず、接続許可の設定が必要であることを報告した。検索ツールの公式一覧取得は28件表示だったが、生HTML・HTTP status・OGP・JSON-LD・XMLの直接検証とは区別する。未取得部分を成功に数えない。

## 09:00 JST以降の許可済み復旧手順

1. 実時刻が09:00以降であることを確認。本番詳細・一覧・snapshotを取り直す。
2. deploy.yml/mainの未完了runを全status・全ページで確認。実行中・待機中があればdispatchせずそのrunを追跡する。
3. 未公開かつ未完了runなしなら、既存workflow_dispatchへ`ref:main, inputs:{force_rebuild:false}`を1回要求する。force、コード、公開時刻、版は変更しない。既存planが必要なbuildだけを選び、最新main・Pages排他・本番検証を再利用する。
4. 要求がtimeoutした場合は不達と断定せず、run作成を照合してから次の操作を判断する。
5. 作成時刻・job開始・build工程完了・deploy完了・最初の本番200確認を分けて記録。GitHubの配信完了時刻と全世界のCDN反映時刻が同一とは断定しない。
6. 11/29詳細、一覧29件、sitemap、OGP/Article、画像、11/30詳細の404/非公開と一覧/XMLに不在を確認。HOME固定3記事の変更は行わない。

実施結果は09:00以降の追記で確定する。それまで手動起動はしない。
