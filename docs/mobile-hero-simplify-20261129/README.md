> 最新の参考画像対応版は[こちら](../mobile-hero-reference-20261129/README.md)。本資料は過去案の記録です。

> 再修正後の最新レビュー資料は[3段階比較](../mobile-hero-revision-20261129/README.md)を参照。本資料は前回案の記録です。

# スマートフォンHOME HERO下部の整理

最新main `070a54433af5342c31f18aa9a1e1c09664c339e4` を基準とする独立したDraft。未マージPR194の上には積まない。PR194は旧案として残し、本案と同時マージしない（重複案内の防止）。今回はPR194の状態や内容を変更しない。

## スマートフォンの変更前後

| 要素 | 変更前 | 変更後 |
|---|---|---|
| 説明 | サービスの詳細な定義文 | QRを読み取って電話するだけ。 |
| 特徴 | 専用アプリ不要／高齢者・ペット・落とし物に | アプリ不要／電話番号は非公開 |
| CTA | サービスの仕組みを見る → | 仕組みを見る →（同じ/service/へ） |
| 法人リンク | HERO内に表示 | スマートフォンHEROから除外。ナビ・法人セクションは維持 |
| 準備中案内 | 最新mainにはなし、PR194案はHERO外に別表示 | CTAの下に「一般向けサービスは販売準備中です」 |
| 特許帯 | HERO直下 | スマートフォンで非表示。PC・SERVICE説明・正式表記を維持 |

提供状況の文言は既存CONSUMER_SERVICE.mobileHomeNoticeで共通管理。既存notice・FAQ・announcement・CTA設定は変更しない。通知フォーム等は追加しない。モバイルの余白だけを整理し、写真・ロゴ・配色・書体・キャッチコピーの表示とデザインを変えない。

## 比較スクリーンショット

| 画面 | 変更前（最新main） | 変更後 |
|---|---|---|
| SP390px | ![SP前](previews/hero-390-before.png) | ![SP後](previews/hero-390-after.png) |
| PC1280px | ![PC前](previews/hero-1280-before.png) | ![PC後](previews/hero-1280-after.png) |

390pxでUSE CASESの開始位置は約1023px→867px、約156px短縮。写真の表示位置・幅・高さはPC/SPとも一致。PC1280pxの全ページスクリーンショットは変更前後で全画素一致。比較は同じChromium・フォント・900px高のviewportで撮影し、上部1150pxを切り出したもの。スマートフォンの写真自体やファーストビュー上部を縮小する方法は採用していない。

## 検証と対象外

production build、PC/SP前後4表示確認、画像デコード、H1、横overflow、ARIA参照、JSエラー、HEROレビューテスト、SEO監査（リンク切れ0）、コラム静的出力検査が成功。

全ページのmeta・canonical・JSON-LDとサイトマップは変更前と一致。HOME以外54経路のmain本文HTMLも一致。SERVICEの特許説明、ナビゲーション、法人セクション、料金・仕様、画像、法的文書、コラム・予約・Muse・公開設定は変更しない。実装差分はHOME、モバイル限定のHERO CSS、既存提供状況設定の3ファイルだけ。

実データは[表示検査](previews/visual-results.json)。PRのChecksでCloudflareの自動プレビューを確認する。既存コラム編集CIの対象外となる場合、CI設定は変更せず、その旨をPRに記録する。代表者承認前にマージ・本番反映を行わない。

追加検査の留意点：`npm run test:seo-additions` はscripts/test-seo-additions.cjs:20のnumber-private-calls公開境界アサーションで失敗。変更前の最新mainでも同一箇所・同一内容で失敗することを再現した。既存テストが11/30 08:00を境界とする一方、最新mainでは公開時刻が0時へ変更されている。今回のHERO変更とは独立した既存不整合であり、コラム日時やテストは本PRで変更しない。全検査成功とは報告しない。
