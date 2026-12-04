# コラムの公開と配信

ChatGPTで制作・確認した原稿、承認情報、画像、SEO情報、公開日時はGitHubで管理する。Museは既存の公開連携で、公開日時を迎えた対象をGitHubへ反映する。Museに原稿を移したり、予約や承認を登録し直したりしない。

GitHub Pagesへの配信は `main` 更新または `main` を指定した手動実行で起動する。最新の `main` を取得し、技術検証・静的ビルド・配信・本番照合を行う。コラム以外のサイト更新も同じ経路を使う。公開用cronによる起動とwatchdogは廃止した。

既存の台帳・版の記録・日時は引き続き使う。ビルドでは実際の開始時刻を固定し、未来・保留・未承認の原稿と未公開画像を成果物に含めない。実時刻は公開を起動するためには使わない。 `publication-state.json` は配信元と記事版の照合に利用できる。

- [運用・復旧手順](operations.md)
- [切替前の構成・検証の履歴](https://github.com/akizu815-create/QRing/tree/35dd736107ff97c795b995177c2b37697cc9a616/docs/scheduled-column-publishing)
