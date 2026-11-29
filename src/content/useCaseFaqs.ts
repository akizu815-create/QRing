import { CONSUMER_SERVICE } from "@/config/consumerService";

export type UseCaseQuestion = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

export const elderlyQuestions: readonly UseCaseQuestion[] = [
  {
    question: "見守りQRシールを付けると、行方不明を自動で知らせてくれますか？",
    answer: "つながるQRは、発見した方がQRコードをスキャンし、発信をタップして登録先へ電話する仕組みです。スキャンだけで自動的に通話が始まったり、行方不明を自動で検知したりするものではありません。発見者の操作と、登録先が電話に出られることが必要です。",
    link: { href: "/service/", label: "登録者・発見者の使い方を確認する" },
  },
  {
    question: "高齢の家族がスマートフォンを操作できなくても使えますか？",
    answer: "外出する方がQRコードを身につけ、発見した方のスマートフォンから登録先へ連絡する仕組みです。QRコードを身につける方ご本人のスマートフォン操作を前提としていません。",
  },
  {
    question: "自宅での安否確認や、転倒の自動検知もできますか？",
    answer: "つながるQRは、QRコードを見つけた方から登録先へ電話するサービスです。自宅の様子を監視したり、転倒を自動で検知したりする機能はありません。",
  },
  {
    question: "GPSのように、現在地を追跡できますか？",
    answer: "つながるQRには現在地を追跡する機能はありません。QRコードをスキャンした方とご家族が、通話で場所や状況を伝え合うための連絡手段です。",
  },
  {
    question: "家族の電話番号は発見者に分かりますか？",
    answer: `つながるQRは、プライバシー電話番号を経由して、ご家族と発見者が互いの本来の電話番号を公開せずに通話できる連絡サービスです。見つけた方が身につけたQRコードをスキャンし、画面の「電話をかける」をタップして登録先へ連絡します。${CONSUMER_SERVICE.notice}`,
    link: { href: "/service/#privacy-call", label: "電話番号を公開しない通話の仕組み" },
  },
];

export const belongingsQuestions: readonly UseCaseQuestion[] = [
  {
    question: "なくした持ち物の位置を確認できますか？",
    answer: "つながるQRに位置を追跡する機能はありません。事前に付けたQRコードを見つけた方がスキャンし、持ち主へ連絡する仕組みです。位置を確認する方法と、発見後に連絡を受ける方法は、役割を確かめて選べます。",
  },
  {
    question: "拾った方も専用アプリが必要ですか？",
    answer: "専用アプリは不要です。スマートフォンでQRコードをスキャンし、画面の案内から電話をかけます。通話機能は日本国内でのみご利用いただけます。",
  },
  {
    question: "QRコードを付ければ、必ず持ち物が戻りますか？",
    answer: "返還を保証するものではありません。発見者がQRコードを見つけてスキャンし、登録先へ連絡できる状態であることが必要です。",
  },
  {
    question: "すでになくした持ち物を探せますか？",
    answer: "QRコードを事前に取り付けて備えるサービスです。取り付けていない持ち物を、後から追跡したり捜索したりすることはできません。",
  },
];

export const commonQuestions: readonly UseCaseQuestion[] = [
  {
    question: "費用はいつ発生しますか？",
    answer: "ベーシックプランでは、通話成立時に登録者へ1セッション880円（税込）のサービス利用料が発生します。通話時間が5秒未満の場合は、サービス利用料は発生しません。発信した方には通常の電話料金が別途かかります。",
    link: { href: "/price/", label: "料金と利用条件を確認する" },
  },
  {
    question: CONSUMER_SERVICE.faq.question,
    answer: CONSUMER_SERVICE.faq.answer,
    link: CONSUMER_SERVICE.faq.link,
  },
];

// Search-intent copy proposals; avoid repeating the general app/price FAQ.
export const petsSearchQuestions: readonly UseCaseQuestion[] = [
  {
    question: "電話番号を書かないQR迷子札で、保護した方はどう連絡しますか？",
    answer: "登録済みのQRコードをスマートフォンでスキャンし、画面の「電話をかける」をタップして飼い主へ連絡します。プライバシー電話番号を通じて通話するため、お互いの本来の電話番号を公開せずに話せます。発見した方の操作と、登録先が電話に出られることが必要です。",
    link: { href: "/service/#privacy-call", label: "番号を公開しない通話の仕組み" },
  },
  {
    question: "QR迷子札は、マイクロチップの代わりになりますか？",
    answer: "役割が異なります。マイクロチップは専用のリーダーで識別番号を読み取り、登録情報と照合するためのものです。QR迷子札は、見つけた方から飼い主への連絡を助けます。どちらか一方で十分と考えず、首輪や登録情報の確認とあわせて備えましょう。",
    link: { href: "/column/dog-microchip/", label: "マイクロチップと連絡手段の役割を読む" },
  },
];
export const belongingsSearchQuestions: readonly UseCaseQuestion[] = [
  {
    question: "持ち物に名前や電話番号を書かずに、連絡手段を用意できますか？",
    answer: "つながるQRでは、事前に登録したQRコードを持ち物に付けて備えます。見つけた方がスキャンして発信をタップすると、プライバシー電話番号を通じて登録先と通話できます。タグに本来の電話番号を記載する必要はありません。",
    link: { href: "/service/", label: "登録から連絡までの使い方を確認する" },
  },
  belongingsQuestions[0],
];
