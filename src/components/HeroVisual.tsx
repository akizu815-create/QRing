import styles from "./HomeHero.module.css";

export default function HeroVisual() {
  return (
    <div className={`${styles.heroVisual} relative col-start-1 row-start-1 w-full overflow-hidden bg-cream`}>
      <div className={`${styles.heroFrame} relative aspect-[941/1450] w-full md:aspect-[3/2]`}>
        {/* 静的配信でも、画面幅・対応形式に合う既存写真だけを読み込む。 */}
        <picture>
          <source media="(max-width: 767px)" type="image/webp" srcSet="/images/hero-mobile-woman-dog.webp" />
          <source type="image/avif" srcSet="/images/hero-clean.avif" />
          <source type="image/webp" srcSet="/images/hero-clean.webp" />
          <img
            src="/images/hero-clean.png"
            alt="女性、つながるQRを身につけた犬とバッグ"
            width={1586}
            height={992}
            fetchPriority="high"
            decoding="async"
            className={`${styles.heroPhoto} absolute inset-0 h-full w-full object-cover object-[52%_top] md:object-center`}
          />
        </picture>
        <div className={`${styles.heroWash} pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ivory/90 via-ivory/40 to-transparent md:hidden`} aria-hidden="true" />
        <ul className={styles.heroFeatureOverlay} aria-label="つながるQRの特徴">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 5h4" /><circle cx="12" cy="18.5" r=".6" /></svg><span>アプリ不要</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.4 4.4A12 12 0 0 1 12 4c6 0 10 8 10 8a20 20 0 0 1-3.2 4.3M6.2 6.2A20 20 0 0 0 2 12s4 8 10 8a11 11 0 0 0 5.8-1.8" /></svg><span>電話番号は非公開</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6l-9-4Z" /><path d="m8 12 3 3 5-6" /></svg><span>特許技術を活用</span><small>特許第7460140号</small></li>
        </ul>
      </div>
    </div>
  );
}
