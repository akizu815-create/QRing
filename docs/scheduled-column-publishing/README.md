# コラムの公開と配信

ChatGPTで制作・確認した原稿、承認情報、画像、SEO情報、公開日時はGitHubで管理する。Museの公開実行は、公開日時を迎えた対象の既存フィールドを `status: "published"` に更新して伝える。Museに原稿を移したり、予約や承認を登録し直したりしない。

GitHub Pagesへの配信は `main` 更新または `main` を指定した手動実行で起動する。最新の `main` を取得し、技術検証・静的ビルド・配信・本番照合を行う。コラム以外のサイト更新も同じ経路を使う。公開用cronによる起動とwatchdogは廃止した。

既存の台帳・版の記録・日時は引き続き使う。ビルドでは `published` に切り替わった記事のみ公開対象とし、実際のビルド開始時刻で先行公開を防ぐ。予約時刻を過ぎても `scheduled` の記事は出力しない。保留・未承認の記事と未公開画像も成果物に含めない。 `publication-state.json` は配信元と記事版の照合に利用できる。

- [運用・復旧手順](operations.md)
- [切替前の構成・検証の履歴](https://github.com/akizu815-create/QRing/tree/35dd736107ff97c795b995177c2b37697cc9a616/docs/scheduled-column-publishing)
