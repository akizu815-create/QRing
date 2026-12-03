import { CONSUMER_SERVICE } from "@/config/consumerService";

export type UseCaseQuestion = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

export const elderlyQuestions: readonly UseCaseQuestion[] = [
  {
    question: "認知症のある高齢者の見守りにQRコードはどう活用できますか？",
    answer: "衣服や持ち物などにQRコードを付けておくことで、外出先で保護された際に、発見した方からご家族へ連絡できるよう備えられます。ご本人がスマートフォンを操作する必要はなく、ご家族の電話番号も公開されません。",
  },
  {
    question: "見守りQRシールを付けると、行方不明を自動で知らせてくれますか？",
    answer: "自動では知らせません。発見者のスキャン・発信操作と、登録先の応答が必要です。",
    link: { href: "/service/", label: "登録者・発見者の使い方を確認する" },
  },
  {
    question: "高齢の家族がスマートフォンを操作できなくても使えますか？",
    answer: "ご本人のスマートフォン操作は不要です。発見した方のスマートフォンから登録先へ連絡します。",
  },
  {
    question: "自宅での安否確認や、転倒の自動検知もできますか？",
    answer: "自宅の監視や転倒の自動検知はできません。発見した方から登録先への連絡を支えるサービスです。",
  },
  {
    question: "GPSのように、現在地を追跡できますか？",
    answer: "位置を追跡する機能はありません。場所や状況は通話で伝え合います。",
  },
  {
    question: "家族の電話番号は発見者に分かりますか？",
    answer: "本来の電話番号を公開せず、プライバシー電話番号を介して通話できます。",
    link: { href: "/service/#privacy-call", label: "電話番号を公開しない通話の仕組み" },
  },
];

export const belongingsQuestions: readonly UseCaseQuestion[] = [
  {
    question: "なくした持ち物の位置を確認できますか？",
    answer: "位置を追跡する機能はありません。事前に付けたQRコードを発見した方から、通話で連絡を受ける仕組みです。",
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
    question: "QRコード迷子札には、どのような種類がありますか？",
    answer: "QRコードから飼い主の連絡先を表示するタイプ、メッセージを送るタイプ、通話で連絡するタイプなどがあります。つながるQRは、お互いの電話番号を公開せずに、発見した方と飼い主が直接通話できる仕組みです。",
  },
  {
    question: "電話番号を書かないQR迷子札で、保護した方はどう連絡しますか？",
    answer: "登録済みのQRコードをスキャンし、「電話をかける」をタップします。番号を公開せずに通話できますが、発見者の操作と登録先の応答が必要です。",
    link: { href: "/service/#privacy-call", label: "番号を公開しない通話の仕組み" },
  },
  {
    question: "QR迷子札は、マイクロチップの代わりになりますか？",
    answer: "代わりにはなりません。マイクロチップは専用リーダーで識別番号を読み取り登録情報と照合するもの、QR迷子札は発見後の連絡を助けるものです。",
    link: { href: "/column/dog-microchip/", label: "マイクロチップと連絡手段の役割を読む" },
  },
];
export const belongingsSearchQuestions: readonly UseCaseQuestion[] = [
  {
    question: "持ち物に名前や電話番号を書かずに、連絡手段を用意できますか？",
    answer: "はい。事前登録したQRコードを持ち物に付ければ、タグに名前や本来の電話番号を記載せずに連絡手段を用意できます。",
    link: { href: "/service/", label: "登録から連絡までの使い方を確認する" },
  },
  belongingsQuestions[0],
];
