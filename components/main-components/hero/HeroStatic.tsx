import { RefObject } from "react";
import Image from "next/image"; // Use Next.js Image component
import styles from "./hero.module.css";

interface HeroStaticProps {
  refs: {
    heroRef: RefObject<HTMLDivElement | null>;
    imageRef: RefObject<HTMLImageElement | null>;
    titleRef: RefObject<HTMLHeadingElement | null>;
    descRef: RefObject<HTMLParagraphElement | null>;
    ctaRef: RefObject<HTMLButtonElement | null>;
    statsRef: RefObject<HTMLDivElement | null>;
    overlayRef: RefObject<HTMLDivElement | null>;
  };
}

export default function HeroStatic({ refs }: HeroStaticProps) {
  return (
    <section id="main" ref={refs.heroRef} className={styles.heroSection}>
      <div ref={refs.overlayRef} className={styles.gradientOverlay} />

      <div className={styles.layoutContainer}>
        {/* LEFT COLUMN: Text Content */}
        <div className={styles.leftColumn}>
          <div className={styles.textContainer}>
            <h1 ref={refs.titleRef} className={styles.title}>
              The Future on Your Wrist
            </h1>
            <p ref={refs.descRef} className={styles.description}>
              Smart, sleek, and powerful. Experience a watch that adapts to your
              life with cutting-edge technology and elegant design.
            </p>
          </div>
        </div>

        {/* CENTER COLUMN: Image - OPTIMIZED */}
        <div className={styles.centerColumn}>
          <div className={styles.imageContainer}>
            <div className={styles.imageGlow} />
            <Image
              ref={refs.imageRef}
              src="/hero-img.webp"
              alt="Smart Watch"
              className={styles.watchImage}
              width={500}
              height={500}
              priority // Load above the fold
              quality={85}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 400px, 500px"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Statistics */}
        <div className={styles.rightColumn}>
          <div ref={refs.statsRef} className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>48h</div>
              <div className={styles.statLabel}>Battery Life</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100m</div>
              <div className={styles.statLabel}>Waterproof</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Heart Monitor</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>GPS</div>
              <div className={styles.statLabel}>Precision Tracking</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}