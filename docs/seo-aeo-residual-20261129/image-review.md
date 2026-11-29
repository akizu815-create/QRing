# PNG調査・WebP最適化の比較と今後の基準

調査対象はコラムを除く全固定ページの静的HTML img参照（pictureのPNG fallbackを含む）とsrc内のCSS参照。20枚のPNG参照を確認。ファイル全件は[all-png-files.json](all-png-files.json)、現行用途・寸法・容量は[png-inventory.json](png-inventory.json)、変換ハッシュは[image-optimization.json](image-optimization.json)。未参照の旧素材は削除しない。

150KB以上の実使用PNGを優先し、12枚を同じ寸法のWebP品質95・method6に変換した。7枚の小さな線画は今回は維持。HOMEのhero-clean.pngはpictureの旧形式fallbackであり、既存AVIF/WebPを使う現行ブラウザでは通常取得されないため維持した。PR191のHOME下部5枚WebPは変更していない。

| 素材・用途 | 元PNG bytes | WebP95 bytes | 削減率 | 寸法 | 実表示幅 390px / 1280px |
|---|---:|---:|---:|---|---|
| about-vision-city-walk（/about/） | 2,722,543 | 498,602 | 81.7% | 1672×941 | 342px / 536px |
| call-connection（/service/） | 354,180 | 99,532 | 71.9% | 1916×821 | 342px / 1152px |
| how-to-account-register（/service/） | 1,149,773 | 151,854 | 86.8% | 941×1672 | 220px / 220px |
| how-to-app-screen（/service/・/use-cases/belongings/・/use-cases/elderly/・/use-cases/pets/） | 1,385,005 | 163,090 | 88.2% | 1024×1536 | 220/342px / 220/357.3px |
| how-to-phone-register（/service/） | 1,174,638 | 127,294 | 89.2% | 941×1672 | 220px / 220px |
| how-to-registration-complete（/service/） | 1,369,122 | 145,942 | 89.3% | 941×1672 | 220px / 220px |
| municipalities-challenges（/municipalities/） | 1,844,966 | 293,988 | 84.1% | 1536×1024 | 342px / 1152px |
| municipalities-hero（/municipalities/・/use-cases/elderly/） | 1,993,581 | 240,870 | 87.9% | 1672×941 | 342/390px / 548/658.3px |
| service-hero-lost-bag（/service/） | 2,021,676 | 239,942 | 88.1% | 1672×941 | 342px / 544px |
| session-rescan（/price/） | 1,095,958 | 72,422 | 93.4% | 1774×887 | 342px / 382.7px |
| session-same-caller（/price/） | 1,343,205 | 89,648 | 93.3% | 1774×887 | 342px / 382.7px |
| session-two-finders（/price/） | 607,933 | 59,214 | 90.3% | 887×887 | 342px / 420px |

合計：**17,062,580 → 2,182,398 bytes（87.2%減、14,880,182 bytes削減）**。これは重複を除いた12素材の転送量比較。全画像を毎ページで読む意味ではなく、LCP・実通信量・サイト全体の保存容量の測定結果でもない。元PNGを保持するため保存容量は増える。既存lazy/priority/sizes/CSS/altは維持。

[原画像／変換後の比較](image-comparison.jpg) ／ [PC・SP比較](visual-review.md)。細かなUI文字・輪郭を原寸でも比較し、確認範囲で目立つブロックノイズや輪郭崩れは認めなかった。透明素材はデコード後の全alpha画素一致を検証。色の完全一致は要求せず、同一のクリーム背景と実ページで見え方を確認した。元のICCプロファイルがある場合は保持。PC/SPの画像読込・寸法・overflowも検証。原寸画像の解像度削減は行わず、高密度表示の余裕を保持した。Lighthouse／本番速度の新規測定は未実施。

## 今後の画像登録基準

1. 元素材を保持し、用途・元寸法・bytes・alt・権利／承認・ハッシュを記録。コラム画像は既存の専用承認手順を優先し、本基準だけで変更しない。
2. 写真・水彩等はWebP品質95を第一候補。可逆が適するUI・文字・線画は可逆も比較し、目立つ劣化があれば形式・品質を見直す。全画素一致や一律の容量達成を目的にしない。
3. 最大表示幅とDPRを確認し、必要な解像度を確保。サイズ削減はPC/SPで比較して承認する。透明画像はalpha一致と白・クリーム・暗背景の縁を確認。構図・色調・テキスト・ロゴを変更しない。
4. ファーストビュー以外は既存のlazy loading、画像のwidth/heightまたはfill・sizesを適切に設定。既存pictureを単純なimgへ置換しない。
5. 原寸と実表示で比較し、元→最適化後の容量・寸法・参照ページを記録。OGPの場合は画像寸法・alt・絶対URLとSNSでの切抜きも別に確認。
6. 150KB以上は優先確認の目安であり、全PNGの一律変換や削除はしない。ビルド・リンク・PC/SPの回帰確認後、承認を受けて公開する。
