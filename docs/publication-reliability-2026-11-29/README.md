# 定時公開欠落：11/29調査・独立監視の設計レビュー

状態：**承認前のDraft設計**。Cloudflareへのデプロイ、Cron・DNS・Secrets・GitHub App・通知先の設定は未実施。本PRは本日の復旧操作とは独立する。11/30の予約、HOME固定3記事、PR187/188/189、既存workflowは変更しない。

## 結論

当日の直接の不具合は、少なくとも観測時点でGitHubに公開runが作られていないこと。記事の公開判定後にビルドが失敗した証拠はない。07:50、08:13などのscheduleが欠落／遅延する理由そのものはGitHubから確認できておらず、遅延か欠落かは断定しない。GitHub公式はscheduleの遅延・高負荷時のdropを明記している。

推奨は、現在の公開workflowを残し、**Workers Cron + SQLite Durable Object（DO）から独立監視し、必要なときだけ既存workflow_dispatchを要求する**構成。数分の通常遅延は許容し、07:50のscheduleだけに依存した欠落を検出・回復する。08:00厳守のための事前全体ビルドは現段階では推奨しない。

GitHub Actionsの実行基盤／API／Pages自体が停止した場合、この構成でも公開できない。その場合にGitHubと独立した通知を送れることに価値がある。CloudflareにもCron遅延・障害はあり、完全な定時SLAは約束しない。

[本日の観測と復旧記録](incident.md)／[出典と確認範囲](sources.md)／[設定・検証・切り戻し](operations.md)／[オフライン判断モデル](../../experiments/external-publication-monitor/decision.cjs)

## 現行処理の確認

基点main：`662337682c8680280d192faa2c72a0e97bba10d0`。

- `.github/workflows/deploy.yml`：07:50 JSTと毎時13/43分にschedule。workflow_dispatchは既存。全体の`concurrency: pages`、`cancel-in-progress:false`で公開を直列化。
- planはロック内で最新mainを取得し、`prepare-column-build.py`が実時刻まで待つ。`plan-column-publication.py`は公開snapshotと実ページを比較し、合致すればno-op。誤ってforceをtrueにしない。
- buildはplanのSHA固定、実時刻に基づくcutoff。承認版・検査・未来記事除外、export/navigationを検証。deploy直前の最新main照合で古いビルドによる上書きを拒否。deploy後に`check-live-columns.py`で本文、画像、一覧、サイトマップ、未来ルート不在などを確認。
- `.github/workflows/publication-watchdog.yml`は毎時29分のscheduleに依存。`checkHeartbeat`は公開照合成功から120分以内を確認する。両scheduleが起動しない場合、自らは検知できない。Actionsのfailure表示だけで代表者への通知配送が確認されたことにはならない。

## 構成比較

| 構成 | schedule欠落 | GitHub実行基盤停止 | 費用・管理 | 判断 |
|---|---|---|---|---|
| 現行GitHub内の再照合とwatchdog | 同じ障害でまとめて欠落し得る | 復旧・監視とも不可 | 追加サービスなし | 公開本体として維持 |
| 外部の単純なHTTP監視だけ | ページ404は検知できるが予定・承認を理解しない | 通知は可能 | 既存監視サービス次第 | 補助候補 |
| Workers Cron＋DO→既存dispatch | 欠落を独立検出し復旧要求可能 | 通知のみ、実行再開を待つ | Free適合性を検証、Paid最低$5/月が予算目安 | 推奨 |
| 別の常駐サーバ／別クラウドscheduler | 同様の独立性 | 通知のみ | パッチ・認証・状態管理の負担増 | 既存基盤がある場合のみ |
| 別配信基盤へ全面移行 | GitHub依存をさらに減らせる | 配信まで分離可能 | 移行・SEO・DNS・ロールバックの負担大 | 今回は対象外 |

## 推奨フローと安全条件

1. UTCの`2,7,12,17,22,27,32,37,42,47,52,57 * * * *`を候補とする（5分間隔、月約8,640回）。08:02は猶予中、08:07以降に未公開を検出する想定。公開時刻は日本時間の原稿timestampを読み、cronの時刻を公開許可として使わない。
2. 対象リポジトリと`main`をコードに固定し、最新commit SHAを取得する。同SHAに固定してregistryを読む。未登録の12月review packetは対象にしない。既存`releasePolicy.js`をバンドル再利用し、`selectReleased(records, actualNow)`で承認済み・検査済み・公開時刻到来の集合を得る。現行の保留原稿も同じinventory契約に従って取得する。
3. bundleした公開ポリシーのhashを最新mainの同ファイルと照合し、違えば復旧要求を止めて通知する。新仕様を古いWorkerで解釈しない。原稿／画像はコピー保管せず、cacheはSHAで識別する。
4. 本番`publication-state.json`のcommit・slug・revision、一覧の公開件数、必要な一覧ページ、サイトマップ、新たに公開予定になった詳細ページのH1・canonical・OGP・Article画像／datePublished・画像HTTPを照合。未来の次回記事を直接取得して非公開を確認する。snapshotだけを成功根拠にしない。通常は変更のあった範囲を検査し、過去ページは巡回検査して1巡の上限時間を定める。復旧後の全件精密照合は既存Python verifierを必ず再利用する。
5. この独立監視は新たな本番HTML parserが必要である。現在のPython全本文検査をJSへ無断移植したとは扱わない。共通fixtureで結果一致を検証してから有効化する。Workersのsubrequest/CPU上限を超える全件巡回は分割し、未検査ページを成功に数えない。
6. GitHub run一覧をmain・deploy.ymlで完全に取得し、`queued/requested/waiting/pending/in_progress`等の未完了runがあれば起動しない。ページング失敗・API権限不足は不明として停止・通知。既存のCIなど別workflowは除外する。20分以上の待機は通知するが自動cancel・割込みはしない。
7. 対象repoごとに単一DOを使用。source SHA＋公開対象集合を復旧キーとして、transaction内で試行回数とdispatch intent（時刻・nonce）を永続化する。外部HTTPの前に記録し、他のCronが同じintentを再送しないようにする。KVのeventual consistencyをロックの代用にしない。DOの処理中でもawaitで別リクエストが入ることを考慮し、state transactionと明示的なleaseを使用する。
8. dispatch直前にrun／main／本番を再確認し、`deploy.yml`へ`ref:main, inputs:{force_rebuild:false}`だけを送る。予定時刻・承認版・未来cutoffを入力できない。HTTPの戻り値は200または204をバージョンに合わせて処理する。run IDが返らない場合は要求時刻・head・eventから追跡する。
9. GitHub側の自然起動との最後の競合はAPIのcheck→dispatchだけでは原子的に除去できない。**workflowの重複イベントを数学的にゼロにはできない**。既存のpages排他とロック内のno-op判定が、重複した配信と不要なビルドを防ぐ最終境界になる。競合試験でこれを確認する。
10. 要求後10分は再要求しない。HTTP timeoutは未配送と断定しない。runを同定できない間は通知・保留する。既知の完了失敗でのみ再試行し、同じ復旧キーで最大2回まで。無限再ビルドをしない。キー変更でも全体の毎時上限をDOに設け、mainの頻繁な更新で回数制限を回避しない。
11. 公開が15分以上遅れている、長時間待機、試行上限、API/認証/監視取得失敗、未来記事露出は独立通知先へ送る。成功時も復旧完了を同じincident IDで通知し、重複通知をまとめる。通知先未設定・テスト配送未確認なら自動復旧を有効化しない。Cloudflare自体の不稼働は第三者のheartbeat監視で拾う必要がある（この構成だけでは自分自身の全停止を通知できない）。

## 公開時刻の精度比較

| 案 | 08:00付近の振る舞い | 未来露出・影響 | 判断 |
|---|---|---|---|
| 現状＋外部監視 | 08:00後にbuild。キューと配信時間を加えて数分遅れる | 現行判定・テストを維持。遅延欠落を外部で補完 | 当面の推奨 |
| 依存取得・cacheだけを07時台に準備 | npm等は短縮できるが08:00後のbuild/deployは残る | 本文を未来時計で出力しない。ジョブ間cache有効性・費用を測定 | 必要なら小規模な次段階 |
| 07時台に翌cutoffの全サイトartifactを準備し08:00以降deploy | build分を前倒しできるがdeploy/CDN反映の秒単位保証はない | 現行の実時刻原則を変更する。future artifactのアクセス制御・暗号化・期限・SHAと版の再照合・手動rerun時刻ゲート・main更新時破棄が必要。公開repoのActions artifactを秘密の保管庫と見なさない | 複雑さに対して効果が小さく今回は非推奨 |
| Edgeで実時刻ごとに本文を返す | buildと公開を分離しやすい | Pages静的生成、404、一覧、XML、JS、OGP、画像すべてをゲートする新システム。障害点・SEO検証増 | 今回は非推奨 |

既存の実測例（11/28初回run）：build job約48秒、build工程約17秒、deploy工程約7秒、最初のplanから配信完了まで約78秒。これは単一の過去実測であり将来のSLAではない。正常時の数分遅延と、08:00以降run自体がない数十分以上の欠落を同じ問題として扱わない。運用目標案は「通常数分、7分で外部照合、15分で代表者通知」。承認前には適用しない。
