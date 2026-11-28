# 設定・費用・試験・切り戻し（承認前）

## 認証と設定案

- Cloudflare account・Workers project・Cron・SQLite DOは別途承認後に作成。`workers.dev`と独自domainのHTTP入口は無効にし、Cronだけを入口とする案。一般公開された復旧APIを作らない。
- GitHub AppをQRing一repoだけにインストール。repository権限はActions write（dispatchとrun照会）とContents read（SHA・registry・policy取得）、Metadata read。Contents write、Pages write、Secrets操作、管理者権限は不要。AppのActions writeは**特定workflowだけに限定できない**ため、コードのrepo/workflow/main固定と秘密鍵管理が必要。App漏えい時に他workflowまで起動され得る残存リスクは承認時に説明する。
- App ID／installation ID／対象repoは非秘密設定。App private key、代表者への通知用認証情報はWorkers Secretsへ。JWTと有効1時間のinstallation tokenはメモリーで必要時のみ扱う。ログ・Git・PR・通知に秘密やraw認証ヘッダーを残さない。Vault／Secretsへ本人が登録し、チャットでキーを受け取らない。
- 起動は固定`POST /repos/akizu815-create/QRing/actions/workflows/deploy.yml/dispatches`、body `{"ref":"main","inputs":{"force_rebuild":false}}`。一般的なAPI proxyや任意refを受け付けない。TLS検証、送信先allowlist、timeout、応答サイズ上限、`Retry-After`順守。
- sourceの読み取りは一度取得したcommit SHAへ固定。保留原稿のinventory仕様も既存と一致させる。Workerのポリシーbundleと最新mainのhash不一致時はfail closed。将来のポリシー変更PRではWorker更新を必須チェックとする。
- DOには復旧キー、要求時刻、run ID、試行数、通知済みincident、観測時刻だけを保存。原稿・個人情報を保存しない。鍵のローテーションとApp無効化の責任者を決める。保持期間案30日。
- 代表者通知はGitHubとは独立したHTTPSメール／通知サービスを使用。宛先・プロバイダー・料金は未指定。既存通知先を確認し、代表者が承認した宛先でテスト配送・受信を確認する。現段階で誰にも送信しない。通知API失敗はstructured logに残し、再試行上限と代替連絡手順を設ける。CF自体を監視する第三者heartbeatサービスを使う場合は別途費用を含める。

## 費用目安（調査時の公式料金）

5分間隔で月約8,640回のCron、SQLite DOへの同程度の呼び出し、小さいstateを想定。Workers Freeは100,000 requests/日、CPU10ms/呼び出し。DOはFreeでもSQLite版を利用可能。Free枠に収まる可能性はあるが、JWT署名・本文検査・source解析を含む実測前に無料運用を保証しない。HTTP fetch待ちとCPUは別指標。

Workers Paidは最低$5/月、含有10M requests/月と30M CPU-ms/月、超過従量課金。DO・ストレージ等は別の割当／計測があり、通知サービスの料金と税は別。初期の予算目安は「Freeで監視専用試験、CPU超過があれば最低$5/月＋必要な通知費用」。無料枠超過でも止まる可能性があるため、課金通知・使用量上限・既存account内の他Workerへの影響も確認する。復旧ごとのActions build時間は別途発生し、GitHubの契約・runner条件による。

管理項目はApp鍵・Worker版・DO state・通知配送・料金の5点。独自サーバのOS運用を増やさない。初月は週1回、その後月1回、鍵期限／料金／監視heartbeat／復旧訓練を点検する案。

## 実装前に確認する事項

1. Cloudflare accountのプランと既存利用量、管理者、Worker配置地域／制限、DO利用可否。
2. GitHub App作成・repo限定インストール権限、main保護、workflowのenvironment承認要件。
3. 代表者の通知先、配送サービスと代替連絡先。メール受信成功を検証する権限。
4. 遅延猶予7分、通知15分、試行上限2回、毎時上限、ログ保持30日の運用承認。
5. Workerが監視する全HTTP surface、巡回対象・頻度、policy bundle更新方法と責任者。

## 検証の段階

### このPRで実施済み

`node --test experiments/external-publication-monitor/decision.test.cjs`

20件成功。未来11/30除外、29件の承認済み集合、公開済みno-op、3分の通常遅延、未完了runの全状態、別CI、run一覧未完、未承認版、draft/pending、future露出、stale観測、HTTP不明、dispatch timeout不明、再送猶予、2回上限、policy不一致等。

モデルは既存`releasePolicy.js`を直接importする。ネットワーク、実DO transaction、通知、HTTP parser、資格情報、GitHub dispatchは実装していない。**20件成功を本番の復旧成功やWorker実機試験と扱わない**。モデルの`live.verified`等の入力は実装時に新しい観測adapterが証明する条件であり、外部から信用して受け入れない。

### 承認後のstaging実装・試験

- 本番と別のfixture repo／siteを使用。wrangler devのscheduled test eventまたは同等の公式local実行で、実`scheduled()`→DO→REST mockを検証する。本番用secret・本番宛先は使わない。
- registryの全状態、08:00前後、JST/UTC、月末年末、古い承認版、検査失敗、main変更、cache陳腐化で共有fixtureのPython/Node/Worker出力を比較する。
- 実HTTP adapterで200なのに本文違い、一覧件数誤り、複数ページ、sitemap欠落、OGP/Articleずれ、futureルート200、画像404、CDN古い応答、timeout／DNS／TLS失敗を注入。未検査を成功にしない。
- DOへ同時2Cron・重複配信・crash直前／直後・transaction失敗を投入。intentを書いてからdispatch、配送結果不明、DO再起動後も上限保持を確認。GitHub自然起動と外部dispatchが競合してもPages配信は直列で、次のplanがnoopになることを確認。
- API401/403/429/5xx・ページング・未完了run100件以上・長時間queued・environment待機・失敗／cancel／timeoutを試験。API不明時の無限buildなし、20分待機通知、試行上限を検証。
- WebCrypto/App tokenの実CPU、subrequest数、DO storage/時間、月換算費用を測る。公開記事数増加時にも各ページを巡回できるか確認。
- 承認した宛先で通知成功・受信・重複抑止・通知失敗・復旧完了通知を実測。GitHub停止とCFのmonitor heartbeat停止を別に訓練する。

### 本番有効化と切り戻し

最初は監視のみ、dispatch無効で少なくとも2回の実定時公開を観測する。shadow結果と既存Pythonの検証結果を比較し、問題なければ代表者の明示承認後にdispatchを有効化する。11/30や12月原稿登録と同時に恒久機能を変更しない。

切り戻しは外部Cron／dispatch機能の停止とAppトークン失効。既存GitHub scheduleは残し、原稿データ・予定日時・承認版・Pagesのデータを巻き戻さない。停止中も手動手順で復旧する。Worker削除やDO削除は必要時に履歴保全後に行う。
