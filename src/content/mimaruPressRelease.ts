const imageDirectory = "/images/news/mimaru-asakusa-station-poc";

export const MIMARU_PRESS_RELEASE = {
  path: "/news/mimaru-asakusa-station-poc/",
  publishedOn: "2026-12-01",
  cat: "プレスリリース",
  title: "MIMARU 東京 浅草 STATIONにて「つながるQR」の実証実験を実施",
  subtitle: "宿泊者の忘れ物・紛失物対策として、ホテルでの活用を検証",
  description: "株式会社QRingは、MIMARU 東京 浅草 STATIONにて、宿泊者の忘れ物・紛失物対策を目的とした「つながるQR」の実証実験を実施します。電話番号を明かさずホテルへ連絡できる仕組みの有効性を検証します。",
  hotelImage: {
    url: `${imageDirectory}/hotel-exterior.jpg`,
    width: 1422,
    height: 800,
    alt: "MIMARU 東京 浅草 STATIONの外観",
  },
  photoCredit: "画像提供：株式会社コスモスホテルマネジメント",
  sticker: `${imageDirectory}/sticker.webp`,
  steps: [
    { title: "宿泊者が持ち物にシールを貼る", image: `${imageDirectory}/step-01.webp`, alt: "スマートフォンの背面に専用シールを貼る手元" },
    { title: "拾った方がQRコードをスキャン", image: `${imageDirectory}/step-02.webp`, alt: "スーツケースに貼られたシールをスマートフォンで読み取る様子" },
    { title: "電話番号を明かさずホテルに連絡できる", image: `${imageDirectory}/step-03.webp`, alt: "フロントで電話を受けるホテルスタッフ" },
  ],
} as const;
