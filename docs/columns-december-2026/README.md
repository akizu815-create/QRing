# 2026年12月 公式コラム制作・登録準備

基点：main `662337682c8680280d192faa2c72a0e97bba10d0`（PR #186マージ後）。作成日：2026-11-28。PR #184の改訂済み30記事・#185の公開判定・#186の29/30日第2版を維持する。

**本文完成：12/4〜31の28記事。12/1〜3は代表者承認済み原稿・SEO・イラスト指示の添付待ち。全31記事の制作完了・公開準備完了ではない。**

12/1〜3の承認済み原稿は、リポジトリと接続済みDriveの検索では確認できなかった。未受領原稿を新しく書き直して承認済みとして扱うことはしていない。3記事分を受領後、本文と出典を照合し、必要最小限の修正とその理由を別記する。

## レビューする資料

| 成果物 | 保存先 | 状態 |
|---|---|---|
| A 本文 | [28記事の目次](manuscripts/README.md)／[既存Article形式の下書き](draft-packet.json) | 28記事、第1版、最終承認前 |
| B SEO・公開予定 | [一覧CSV](seo-and-publication.csv)／[詳細JSON](manifest.json)／[OGP・Article候補](seo-proposals.json) | 31枠、3件は原稿情報待ち。日時は予定のみ |
| C 出典確認 | [主張別CSV](claims-ledger.csv)／[JSON](claims-ledger.json)／[資料の確認範囲](source-catalog.json)／[確認上の注意](source-verification-notes.md) | 原文・原著抄録の範囲を区別 |
| D イラスト | [制作一覧CSV](illustrations.csv)／[JSON](illustrations.json) | 31枠。12/4〜31は制作指示・alt案、12/1〜3は承認済み指示待ち。実画像0件 |
| E 品質検査 | [品質報告](quality-report.md)／[機械検査結果](review-validation.json)／[重複レビュー](editorial-differences.md) | 画像・最終出力・代表者承認等は未確認 |
| 登録手順 | [受領から月次登録まで](registration.md) | 承認前に登録・適用しない |

## 公開・秘匿の境界

このフォルダは編集レビュー資料で、`public/` や実行時コンテンツの外にある。サイトはここをimportせず、本文は公開用JavaScript、一覧、詳細、サイトマップに追加されない。`draft-packet.json` は既存Article型へ適合する28件だが、**公開用の月次packetではない**。

全件 `draft`／`publicationPending: true`／`approvalRevision: null`。画像を省略し、画像検査・公開承認の結果をfalseにしている。架空の承認記録、ダミー画像、未来記事の検査回避はない。12/1〜31の08:00 JSTはmanifest内の希望枠であり、予約確定ではない。

リポジトリが公開である場合、Draft PRの原稿や内部管理用の出典表もGitHubで読める。Webサイトでの事前非公開は、GitHub上での完全な秘匿を意味しない。非公表の協業情報・個人情報は含めない。

## 編集方針

読者の疑問、科学・生活・制度・文化を主題にし、特定の民間企業・商品・サービスの紹介・評価・宣伝・批判を行わない。行政、大学、研究機関、法令、一般的な技術名称を必要な範囲で使用する。内部で資料を読めたことと、公開出典へ名称・URLを載せてよいことは別に確認する。

原著の条件を残し、仮説を実証と、相関を因果と、脆弱性を漏えいと混同しない。ブランド表記は株式会社QRing／つながるQR／プライバシー電話番号を使用し、「中間番号」は使用しない。サービス料金や通話の仕様を新しく説明する原稿は今回作っていない。

PR #187の恒久編集方針も参照したが、未マージの実装を取り込む依存関係は作っていない。本PRはdocsのみで、公開システム、既存本文、画像、規約、GA4/GSCの設定を変更しない。

## GSCの使い方

[指定スプレッドシート](https://docs.google.com/spreadsheets/d/1y-YF1IBuREwp4HyLZLVL895HCoWI4gW1hp35AEzbUvg/edit)を読取専用で参照した。GSC_ページのA1:F1000で確認できた最新日は11/24。比較に使う7日間は11/18〜24で、11/28までの最新実績ではない。[集計](gsc-reference.csv)はクリック数・表示回数を別記し、CTRは合計クリック÷合計表示、順位は表示回数加重平均。

財布記事は1,384表示・6クリック、紛失対策595表示・6クリック、ペットの迷子100表示・3クリック、見守り288表示・1クリックなど。小さなクリック差をテーマの優劣の証明とせず、質問形式への関心の手掛かりとして参照した。デバイス別・12月テーマ別の検索需要・今後の順位やAI引用の効果は未確認。検索語の冒頭範囲も確認したが、指名検索中心の古い日付だったため12月需要の根拠には採用しない。個人名を含む元の検索語表は転載しない。

## 実行した検査を再現

```sh
python3 docs/columns-december-2026/validate_review.py
npm run test:columns
npm run test:scheduled-columns
NEXT_TELEMETRY_DISABLED=1 npm run build
npm run check:column-export
npm run check:column-navigation
```

検査の成功は原稿承認や画像確認の代わりにならない。明確な問題がない限り、自動公開システムへ追加改修しない。
