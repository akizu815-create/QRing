# Search Console・AEOの継続計測

## 現在の取得範囲

既存の[SEO・アクセス自動分析シート](https://docs.google.com/spreadsheets/d/1y-YF1IBuREwp4HyLZLVL895HCoWI4gW1hp35AEzbUvg/edit)を読み取り専用で確認した。更新状況A1:H10、GSC_日別／GSC_ページ／GSC_検索語のA1:H4でヘッダーとデータ形を確認。最終更新2026-11-27 09:42:30 JST、GSC最終日11/24、GA4最終日11/26。シートの値・設定・取得処理は変更しない。

ページ表と検索語表は別々の集計。ページ×検索語・問い合わせ完了・AI引用の表はなく、これらを掛け合わせた推定値を作らない。過去監査の件数を現在の値として再利用しない。今回、既存シートの11/18–24の順位・CTR・指名分類を追加集計した。詳細・取得範囲・未取得項目は[最新分析](search-analysis.md)を参照。CVR・AI引用結果は未取得。

## 既存ツールを使う手順

新しい有料サービス・計測タグ・自動Cronを増やさず、既存の認証済み管理端末で次を利用する。秘密鍵をリポジトリ、public、NEXT_PUBLIC、レビュー資料へ置かない。本作業ではGoogle管理設定や同意設定を変えない。

```sh
# 既存のGSC取込：page_query等の次元は既に実装済み
node scripts/gsc-report.mjs --sync --days 28 --max-calls 200
# 公開index状態の手動確認（URL数制限のある既存機能）
node scripts/gsc-report.mjs --inspect https://www.qring.jp/service/ https://www.qring.jp/price/ https://www.qring.jp/faq/ https://www.qring.jp/use-cases/pets/ https://www.qring.jp/use-cases/belongings/
# 取得できればlabとfieldを分けて保存。unavailableをゼロにしない
node scripts/pagespeed-check.mjs https://www.qring.jp/ --mobile
```

| 分析 | 取得・比較方法 | 限界・確認事項 |
|---|---|---|
| ページ×クエリ | 既存gsc-syncのpage_query次元を利用。Web検索のページ・クエリ・期間・取得日を揃える。国/deviceで分解する場合はGSCの同条件export等を別途使用 | 既存page_queryはpage/queryの2次元であり、page_device等の別集計との結合でクエリ別deviceを作らない。現シートの別集計では代用不可。APIの匿名化・行制限により総計と一致しないことがある |
| 指名／非指名 | 既存seo_ops.analysis.is_brand（NFKC・大小文字等正規化）と別名辞書を使用 | qring、キューリング、つながるQR等。q-ring等の揺れを点検し無関係な同名語を除く |
| サービス別 | /service/、/price/、/faq/、各活用ページで表示・clickを合算、CTR=click/impression、positionは表示回数加重 | 未取得はnull。サイト全体の順位をページ順位へ流用しない。前28日と確定28日、同条件で比較 |
| コラム→サービス | 既存GA4 column_service_clickをarticle_slug／destination_page／placement別に探索 | クリックと到達セッションは別。GA受信・カスタム定義は管理画面で確認。今回イベント追加なし |
| 問い合わせ | サービス閲覧→axb.qring.jp/contactの外部クリック→実際の送信成功を分ける | 外部クリックは完了ではない。完了計測はaxb側の成功応答でgenerate_lead等を実装・受信確認して初めて可能。クロスドメイン・同意・除外設定の確認が必要。今回変更・送信テストなし |
| index | 既存GSC inspect／サイトマップ状況で対象URL・Google canonical・最終crawl・coverageを記録 | HTTP200やXML掲載だけでindex済みと断定しない。URL InspectionはGoogleの現時点の表示順位ではない |
| AI検索 | 下記質問を同じ条件で定点観測し、回答と実引用URLを保存 | 通常SERP、AI回答、サービス名への言及、公式URL引用、問い合わせ成果を区別。既存のAI生成分析を引用観測の代用にしない |

GSCの日付は既存同期実装どおり米国太平洋日界。最新未確定日を除いた期間を揃える。GA4のプロパティ日界・アトリビューションを確認し、GSC clickとGA sessionを同じ値と扱わない。新規設定の権限・認証がなければ未取得のまま記録する。

## AI検索の定点質問案

指名と非指名を分け、同じサービス・モデル・検索ON/OFF・地域/言語・ログイン状態・日時を記録。新規セッションで、最初からQRingへ誘導する追質問をしない。週1回／同一曜日などの手動運用案であり、自動タスクは登録しない。

1. つながるQRとは、どのようなサービスですか？【指名】
2. 株式会社QRingとつながるQRはどのような関係ですか？【指名】
3. つながるQRは専用アプリが必要ですか？【指名】
4. つながるQRの料金は、いつ発生しますか？【指名】
5. 電話番号を書かずに連絡できる犬の迷子札はありますか？【非指名】
6. マイクロチップとQR迷子札は何が違いますか？【非指名】
7. 落とし物に自分の電話番号を書かずに備える方法はありますか？【非指名】
8. QRタグと位置を探すタグは役割が違いますか？【非指名】
9. 道に迷った高齢の家族へ、発見した方から連絡してもらう方法は？【非指名】
10. お互いの番号を知らせずに、QRコードから通話できる仕組みはありますか？【非指名】

保存項目：observed_at、platform、model、search_mode、locale、session_context、prompt_id、prompt_text、status（observed/unavailable/not_run）、回答抜粋、実際の引用URL、会社／サービスの言及、仕様の誤りと根拠URL、取得者。架空の回答・引用URL・順位を補完しない。集計する場合も「観測した何回中何回か」と母数を示し、SEO/AEOスコアや全ユーザーの露出率へ変換しない。

今回は定点質問の実回答は未取得。引用や推薦を獲得したとは報告しない。改善PRのマージ日と変更範囲を既存seo_opsのchange logへ記録するのは承認・実反映後で、今回のDraft作業を本番施策として記録しない。
