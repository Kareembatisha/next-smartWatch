"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./problem.module.css";

gsap.registerPlugin(ScrollTrigger);

interface ProblemAnimationRefs {
  sectionRef: React.RefObject<HTMLDivElement | null>;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  featureCardsRef: React.RefObject<(HTMLDivElement | null)[]>;
  watchRef: React.RefObject<HTMLDivElement | null>;
  featureIconsRef: React.RefObject<(HTMLDivElement | null)[]>;
  highlightTextRef: React.RefObject<HTMLDivElement | null>;
  floatingElementsRef: React.RefObject<(HTMLDivElement | null)[]>;
}

export function useProblemAnimation(refs: ProblemAnimationRefs) {
  const cleanupRefs = useRef<(() => void)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const {
        sectionRef,
        titleRef,
        featureCardsRef,
        watchRef,
        featureIconsRef,
        highlightTextRef,
        floatingElementsRef,
      } = refs;

      // Main title reveal with split text effect
      if (titleRef.current) {
        const text = titleRef.current.textContent;
        titleRef.current.innerHTML = text!
          .split("")
          .map(
            (char) =>
              `<span class="${styles.char}">${
                char === " " ? "&nbsp;" : char
              }</span>`
          )
          .join("");

        gsap.fromTo(
          `.${styles.char}`,
          {
            opacity: 0,
            y: 20,
            rotationX: 90,
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.8,
            stagger: 0.03,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 85%",
            },
          }
        );
      }

      // Premium watch reveal with 3D effect
      if (watchRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: watchRef.current,
            start: "top 80%",
          },
        });

        tl.fromTo(
          watchRef.current,
          {
            opacity: 0,
            scale: 0.8,
            rotationY: -30,
          },
          {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 1.5,
            ease: "power3.out",
          }
        ).fromTo(
          watchRef.current.querySelector("img"),
          {
            filter: "brightness(0) saturate(0)",
          },
          {
            filter: "brightness(1) saturate(1.1)",
            duration: 1.2,
            ease: "power2.inOut",
          },
          "-=0.5"
        );

        // Subtle floating animation with rotation
        gsap.to(watchRef.current, {
          y: -15,
          rotationZ: 0.5,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Feature icons sequential reveal
      featureIconsRef.current?.forEach((icon, index) => {
        if (icon) {
          gsap.fromTo(
            icon,
            {
              scale: 0,
              rotation: 180,
              opacity: 0,
            },
            {
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.15,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: icon,
                start: "top 90%",
              },
            }
          );
        }
      });

      // Feature cards staggered entrance
      featureCardsRef.current?.forEach((card, index) => {
        if (!card) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });

        tl.fromTo(
          card,
          {
            opacity: 0,
            x: 50,
            scale: 0.95,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
          }
        );

        // Counter animation for feature values
        const valueElement = card.querySelector(`.${styles.featureValue}`);
        if (valueElement) {
          const currentValue = parseInt(valueElement.textContent || "0");

          gsap.to(valueElement, {
            textContent: currentValue,
            duration: 1.5,
            delay: index * 0.1 + 0.3,
            ease: "power2.out",
            snap: { textContent: 1 },
            onUpdate: function () {
              const target = this.targets()[0];
              const value = Math.floor(parseFloat(target.textContent) || 0);
              target.textContent = value.toString();
            },
            scrollTrigger: {
              trigger: valueElement,
              start: "top 90%",
            },
          });
        }

        // Interactive hover effects
        const mouseEnterHandler = () => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.4,
            ease: "power2.out",
          });

          // Icon glow effect on hover
          const icon = card.querySelector(`.${styles.featureIcon}`);
          if (icon) {
            gsap.to(icon, {
              boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
              duration: 0.3,
            });
          }
        };

        const mouseLeaveHandler = () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: "power2.out",
          });

          const icon = card.querySelector(`.${styles.featureIcon}`);
          if (icon) {
            gsap.to(icon, {
              boxShadow: "0 0 0px rgba(59, 130, 246, 0)",
              duration: 0.3,
            });
          }
        };

        card.addEventListener("mouseenter", mouseEnterHandler);
        card.addEventListener("mouseleave", mouseLeaveHandler);

        // Store cleanup function
        cleanupRefs.current.push(() => {
          card.removeEventListener("mouseenter", mouseEnterHandler);
          card.removeEventListener("mouseleave", mouseLeaveHandler);
        });
      });

      // Floating elements animation
      floatingElementsRef.current?.forEach((element, index) => {
        if (element) {
          gsap.to(element, {
            y: index % 2 === 0 ? -20 : 20,
            duration: 3 + index * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2,
          });
        }
      });

      // Highlight text glow animation
      if (highlightTextRef.current) {
        gsap.to(highlightTextRef.current, {
          backgroundPositionX: "100%",
          duration: 3,
          repeat: -1,
          ease: "linear",
        });
      }
    });

    return () => {
      ctx.revert();

      // Execute all cleanup functions
      cleanupRefs.current.forEach((cleanup) => cleanup());
      cleanupRefs.current = [];
    };
  }, [refs]);
}
