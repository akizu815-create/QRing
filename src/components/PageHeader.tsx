import styles from "./PageHeaderEditorial.module.css";

type Props = {
  tone?: "ivory" | "charcoal";
  eyebrow: string;
  en: string;
  jp?: string;
  heading?: string;
};

export default function PageHeader({ eyebrow, en, jp, heading, tone }: Props) {
  const DisplayTag = heading ? "p" : "h1";
  if (tone) {
    return (
      <section data-page-header-tone={tone} className={`${styles.header} ${tone === "charcoal" ? styles.charcoal : styles.ivory}`}>
        <div className={`container-wide ${styles.frame}`}>
          <div className={`${styles.englishRail} ${en.length > 12 ? styles.longRail : ""}`}>
            {!en.startsWith(eyebrow) && <span className={styles.label}>{eyebrow}</span>}
            <DisplayTag className={`${styles.english} ${en.length > 12 ? styles.englishLong : ""}`} aria-hidden={heading ? true : undefined}>{en}</DisplayTag>
          </div>
          <div className={styles.japaneseRail}>
            {heading && <h1 className={styles.japanese}>{heading}</h1>}
            {jp && <p className={styles.japanese}>{jp}</p>}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 bg-cream overflow-hidden">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute -right-32 top-1/4 opacity-30">
        <svg width="500" height="400" viewBox="0 0 500 400">
          <defs>
            <radialGradient id="ph-ink" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#5B6E4F" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#5B6E4F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="250" cy="200" rx="220" ry="120" fill="url(#ph-ink)" />
        </svg>
      </div>
      <div className="container-wide relative z-10">
        <span className="eyebrow">{eyebrow}</span>
        <DisplayTag className="display page-header-title break-words mt-8 text-5xl md:text-7xl lg:text-8xl">
          {en}
        </DisplayTag>
        {heading && (
          <h1 className="mt-7 font-serif text-[clamp(24px,3vw,36px)] font-light leading-relaxed">
            {heading}
          </h1>
        )}
        {jp && (
          <p className="mt-6 text-sm md:text-base tracking-[0.25em] text-ink/65">
            {jp}
          </p>
        )}
      </div>
    </section>
  );
}
