import { RefObject } from "react";
import styles from "./problem.module.css";
import { Feature } from "./problemData";

interface ProblemStaticProps {
  refs: {
    sectionRef: RefObject<HTMLDivElement | null>;
    titleRef: RefObject<HTMLHeadingElement | null>;
    featureCardsRef: RefObject<(HTMLDivElement | null)[]>;
    watchRef: RefObject<HTMLDivElement | null>;
    featureIconsRef: RefObject<(HTMLDivElement | null)[]>;
    highlightTextRef: RefObject<HTMLDivElement | null>;
    floatingElementsRef: RefObject<(HTMLDivElement | null)[]>;
  };
  features: Feature[];
}

export default function ProblemStatic({
  refs,
  features = [],
}: ProblemStaticProps) {
  // Helper function to push to array refs - safer version
  const pushToArrayRef = <T extends HTMLElement>(
    arrayRef: RefObject<(T | null)[]>,
    element: T | null,
    index?: number
  ) => {
    // Safety check for server-side rendering
    if (typeof window === "undefined") return;

    if (arrayRef.current && element) {
      if (index !== undefined) {
        arrayRef.current[index] = element;
      } else {
        arrayRef.current.push(element);
      }
    }
  };

  // Create ref callbacks with bound parameters
  const createRefCallback = <T extends HTMLElement>(
    arrayRef: RefObject<(T | null)[]>,
    index?: number
  ) => {
    return (element: T | null) => {
      if (arrayRef.current && element) {
        if (index !== undefined) {
          arrayRef.current[index] = element;
        } else {
          arrayRef.current.push(element);
        }
      }
    };
  };

  return (
    <section
      id="solutions"
      ref={refs.sectionRef}
      className={styles.featuresSection}
    >
      {/* Animated background elements */}
      <div className={styles.floatingElements}>
        <div
          ref={createRefCallback(refs.floatingElementsRef, 0)}
          className={styles.floatingCircle1}
        ></div>
        <div
          ref={createRefCallback(refs.floatingElementsRef, 1)}
          className={styles.floatingCircle2}
        ></div>
        <div
          ref={createRefCallback(refs.floatingElementsRef, 2)}
          className={styles.floatingCircle3}
        ></div>
      </div>

      <div className={styles.container}>
        {/* Premium Header */}
        <div className={styles.header}>
          <div className={styles.sectionBadge}>
            <span className={styles.badgeGlow}>Engineering Excellence</span>
          </div>
          <h2 ref={refs.titleRef} className={styles.title}>
            Precision Engineered for Performance
          </h2>
          <p className={styles.subtitle}>
            Next-generation technology redefining what&apos;s possible in
            wearable
            <span ref={refs.highlightTextRef} className={styles.highlightText}>
              {" "}
              innovation
            </span>
          </p>
        </div>

        {/* Main Content */}
        <div className={styles.content}>
          {/* Left: Premium Watch Showcase */}
          <div className={styles.showcaseColumn}>
            <div ref={refs.watchRef} className={styles.watchShowcase}>
              <div className={styles.watchFrame}>
                <img
                  src="/problem-img.webp"
                  alt="Advanced Smartwatch"
                  className={styles.watchImage}
                />
              </div>
            </div>
          </div>

          {/* Right: Feature Grid */}
          <div className={styles.featuresColumn}>
            <div className={styles.featuresGrid}>
              {features.map((feature, index) => (
                <div
                  key={index}
                  ref={createRefCallback(refs.featureCardsRef, index)}
                  className={styles.featureCard}
                  style={{
                    borderColor: `${feature.color}30`,
                    background: `linear-gradient(145deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.4) 100%)`,
                  }}
                >
                  <div className={styles.featureHeader}>
                    <div
                      ref={createRefCallback(refs.featureIconsRef, index)}
                      className={styles.featureIcon}
                      style={{ background: feature.gradient }}
                    >
                      <span>{feature.icon}</span>
                    </div>
                    <div className={styles.featureTitleGroup}>
                      <h3 className={styles.featureTitle}>{feature.title}</h3>
                      <p className={styles.featureDesc}>
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  <div className={styles.featureMetrics}>
                    <div className={styles.metricValueContainer}>
                      <span className={styles.featureValue}>
                        {feature.value}
                      </span>
                      <span className={styles.featureUnit}>{feature.unit}</span>
                    </div>
                    <div className={styles.progressIndicator}>
                      <div
                        className={styles.progressTrack}
                        style={{ background: `${feature.color}20` }}
                      >
                        <div
                          className={styles.progressFill}
                          style={{
                            background: feature.gradient,
                            width: "100%",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
