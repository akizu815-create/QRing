# 12月31件の月次予約登録

2026-11-29の代表者指示で最終承認・指定順のマージ・毎日08:00 JSTの予約確定を許可済み。

既存の`column-month.cjs`をcoverage必須で実行し、31日・31件・31画像・承認版一致・欠落重複0を確認してpublished.jsonへ追加した。入力は既存名のdraft-packet.jsonで、現在の内容はscheduled状態の最終承認版。検査の無効化・回避・別実装は行わない。

承認根拠と対象版はfinal-approval.json、版と予定日時はmanifest.json、受領画とハッシュはimage-receipts.json、実行結果はmonthly-registration.jsonを参照。PR189をmainへマージした時点で31件の予約が有効になる。

187→188→189の順にマージ後、push起動の既存deploy workflow・本番検証結果・未来記事除外を確認する。定時workflowの未起動問題はPR190側の別案件。本PRでcron・復旧経路は変更しない。
