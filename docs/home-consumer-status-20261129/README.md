# HOME提供状況の案内をHERO直下へ追加

基準main：b3e759e。実装はsrc/app/page.tsxとsrc/config/consumerService.tsの計6行追加のみ。

変更前：HERO内／直下に一般向け販売準備中の案内なし。

変更後：HERO直下に次の一文を表示。

> 一般向けサービスは、現在販売開始に向けて準備中です。

文言は既存CONSUMER_SERVICEのhomeNoticeで共通管理。既存notice・announcement・cta・faqは維持し、SERVICE／FAQの準備中という提供状況と矛盾しない。現在のNEWS導線や将来CTAも既存共通設定を利用する構造を維持する。Googleフォームの回答URLは未確認のため通知登録ボタン・URLは追加しない。今回は追加説明も省き、案内一文に限定する。

## 表示比較

| 画面 | 変更前 | 変更後 |
|---|---|---|
| スマートフォン390px | ![前](previews/hero-390-before.png) | ![後](previews/hero-390-after.png) |
| PC1280px | ![前](previews/hero-1280-before.png) | ![後](previews/hero-1280-after.png) |

HEROの写真・表示領域・メインコピー・既存CTA・基本レイアウトは変更なし。HERO直下の案内帯だけ40px追加。390pxでは案内の上端がページ上端から約971px、1280pxでは約949px（検証viewport高さ900px）。最初の画面内に入るとは表現せず、HEROを読んだ直後に確認できる位置とした。余分な補足やCTAを足してファーストビューを長くしない。写真領域の変更・文字の縮小はしていない。

## 検証

最新mainの静的出力と比較。PC/SP前後4確認：画像読込、横はみ出し、H1、ARIA参照、JSエラーなし。production build、SEO追加テスト、SEO監査（内部リンク切れ0）、コラム静的出力検査が成功。

HOME以外54経路のmain本文HTMLと、全ページのmeta・canonical・JSON-LD・sitemap.xmlが変更前と一致。料金、サービス仕様、画像、法的文書、コラム・予約・自動公開設定に差分なし。SERVICEとFAQの表示も維持。

この案内追加だけをレビュー対象とするDraft PR。代表者承認前にmainマージ・本番公開せず、他の改善は実装しない。CIとプレビュー生成結果はPRのChecks参照。
