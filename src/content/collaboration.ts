export const PRODUCTS = [
  { no: "01", title: "バッグ・革小物", description: "バッグのチャームや革製の荷物タグにQRを組み込み、置き忘れた際に、拾った人がスキャンして持ち主へ連絡できる使い方です。", image: "bag", alt: "QRタグを付けたバッグの協業商品イメージ" },
  { no: "02", title: "キーホルダー・ネームタグ", description: "鍵束や通園バッグに付けるタグにQRを組み込む案です。タグに電話番号を記載せず、見つけた人はスキャンして登録者へ連絡できます。", image: "keys", alt: "鍵とQR付きキーホルダーの協業商品イメージ" },
  { no: "03", title: "ペット用品", description: "首輪や迷子札などに、飼い主へつながる仕組みを。", image: "pet", alt: "QRタグを取り付けた首輪の協業商品イメージ" },
  { no: "04", title: "衣類・生活用品", description: "アイロン接着式QRシールなどで、見守りや紛失対策に役立つ商品づくりに。", image: "clothing", alt: "白い衣類の襟裏にQRシールを直接貼り付けた協業商品イメージ" },
] as const;

export const PLANS = [
  { en: "COLLABORATION PLAN", title: "コラボプラン", description: "サービスの基本仕様は変更せず、商品の形態・ロゴ・色・デザインを変更するプランです。" },
  { en: "CUSTOM PLAN", title: "カスタムプラン", description: "用途に合わせて仕組みや機能を個別に設計するプランです。対応内容はご相談のうえ検討します。" },
] as const;
