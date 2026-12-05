# 一次資料と確認範囲

確認日：2026-11-29 JST。公式資料本文を取得して確認。Cloudflare account／契約の実状態は未確認で、料金・上限は導入時にも再照合する。

| 資料 | 確認した事項 |
|---|---|
| [GitHub Events — schedule](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) | 高負荷時のschedule遅延とqueued jobのdrop可能性、default branchに依存。今回の個別欠落原因を証明する資料ではない |
| [GitHub Workflows — dispatch](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event) | workflow_dispatch設定、ref/inputs、Actions write権限、POST endpoint。取得した現行資料はrun ID付き200応答を記載。旧versionの204もadapter側で検証する |
| [GitHub Workflow runs](https://docs.github.com/en/rest/actions/workflow-runs#list-workflow-runs-for-a-repository) | 状態フィルター、queued/requested/waiting/pending/in_progress等。作成済みrunと未作成scheduleを区別 |
| [GitHub App installation token](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app) | App JWTからinstallation token生成、repoと権限の制限、有効1時間 |
| [Cloudflare Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) | scheduled handler、UTC、設定伝播に最大15分程度かかり伝播前に予定呼び出しを逃し得る |
| [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) | Free/Paidのrequest/CPU割当、最低月額$5、追加製品等の料金を分ける |
| [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) | CPU/subrequest等の上限。プランやruntimeに応じた計測が必要 |
| [DO pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) | FreeはSQLite backend、Paidも利用可能。リクエスト・時間・storageの計測は別 |
| [SQLite DO storage](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/) | トランザクション・永続状態の設計。単なるKV cacheと排他を混同しない |
| [DO alarms](https://developers.cloudflare.com/durable-objects/api/alarms/) | 状態を使った再試行の参考。alarmやCronをexactly-onceとして扱わない |
| [Workers Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) | 暗号化bindingで認証情報を保持。公開コード・ログには残さない |

## リポジトリの確認対象

公開・未来非公開の最終根拠は外部サービスの推測ではなく、既存mainの以下の実装とテストである。

- `.github/workflows/deploy.yml`／`publication-watchdog.yml`
- `src/lib/columns/releasePolicy.js`
- `scripts/prepare-column-build.py`／`plan-column-publication.py`
- `scripts/column-publication-state.cjs`／`check-live-columns.py`
- `scripts/check-publication-watchdog.cjs`／`tests/publication/`

Actionsの実測は[API観測記録](actions-observations.json)と[本日の復旧記録](incident.md)参照。build/deployの過去所要時間を今後の保証値にしない。
