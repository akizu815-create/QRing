# SEO・AEO 第1回：公開前レビュー

承認日2026-12-03。S-02は本人の追加回答により保留。E-01は未承認のため変更なし。実装はS-01/E-02/P-01/P-02の4項目。承認文面は全文そのまま使用。

- SERVICE/PETのtitleだけをページmetadataで上書き。H1/description/OGP/Twitter/JSON-LD/canonical/robotsは維持。
- 高齢者/PETの既存UseCaseFaq先頭に各1問を追加。高齢者の質問は既存の操作・番号非公開FAQと部分的に共通するが、認知症の方の具体的活用を説明。PETの種類の質問は既存質問と異なる。
- FAQPage構造化データは既存にないため追加しない。既存WebPage/Service等を維持。
- 最新main取得時ba3b679。Web閲覧経路で本番3ページの旧title/H1/FAQ/仕様を確認（today表示）。shell直接HTTPはプロキシ403。生HTML全体の一致は未確認。
- 販売準備中・国内限定・発見者のスキャンと発信/登録先応答が必要という条件は維持。

## 改訂・効果測定

revisions.jsonに3ページ単位で承認/変更前後/本人提供GSC基準値/重点検索語を登録。検索語個別値は未取得。公開承認・本番公開・再クロール・SERP反映はいずれも未実施。反映確認後7/14/28日を同条件で評価し、個別施策の効果は断定しない。旧取得基盤は再開しない。

## 検証

- 本番ビルド成功（NEXT_TELEMETRY_DISABLED=1、初回の環境書込エラーを回避）。
- test:columns、test:scheduled-columns成功。SEO Python4件成功。
- test:seo-additionsはscripts/test-seo-additions.cjs:20で失敗。未変更mainでも同一失敗を再現。number-private-callsの歴史的公開境界の期待値が現行登録と不整合。今回対象外のため修正なし。全テスト成功とは扱わない。
- PC1440/スマートフォン390で前後比較、FAQ開閉、H1/canonical/robots/JSON-LD/内部リンクの比較を実施（詳細は外部レビュー成果物）。
- コラム/画像/予約/承認/GA4コード/ワークフローの差分なし。

## 公開前残作業

本人による表示レビューと公開承認、既存失敗テストの扱いの確認、マージ直前のmain再照合・CI確認。本番公開後は実配信commit/時刻と検証を追記。Googleへの登録リクエストは行っていない。
