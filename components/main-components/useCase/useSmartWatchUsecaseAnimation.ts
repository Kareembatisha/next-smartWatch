"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmartWatchUsecaseAnimationRefs {
  containerRef: React.RefObject<HTMLDivElement | null>;
  headerRef: React.RefObject<HTMLDivElement | null>;
  ctaRef: React.RefObject<HTMLDivElement | null>;
  sectionRefs: React.RefObject<HTMLDivElement | null>[];
}

export function useSmartWatchUsecaseAnimation(
  refs: SmartWatchUsecaseAnimationRefs
) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const { containerRef, headerRef, ctaRef, sectionRefs } = refs;

      // Only run GSAP animations on client side
      if (!containerRef.current) return;

      // Header animations
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 50,
          opacity: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // CTA animations
      if (ctaRef.current) {
        gsap.from(ctaRef.current.querySelectorAll(".cta-element"), {
          y: 30,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // Create animations for each section
      sectionRefs.forEach((sectionRef, index) => {
        const section = sectionRef.current;
        if (!section) return;

        const image = section.querySelector(".section-image");
        const text = section.querySelector(".section-text");
        const glowEffect = section.querySelector(".glow-effect");
        const digitalCrown = section.querySelector(".digital-crown");
        const featureBadge = section.querySelector(".feature-badge");
        const keyBenefits = section.querySelector(".key-benefits");
        const ctaButton = section.querySelector(".cta-button");

        // Set initial positions with more dramatic offsets
        gsap.set([image, text], {
          opacity: 0,
          y: 80,
        });

        // Animate glow effect continuously
        if (glowEffect) {
          gsap.to(glowEffect, {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: "none",
          });
        }

        // Create main section trigger
        ScrollTrigger.create({
          trigger: section,
          start: "top 75%",
          end: "bottom 30%",
          onEnter: () => {
            const tl = gsap.timeline();

            // Even sections: image from left, text from right
            if (index % 2 === 0) {
              tl.fromTo(
                image,
                { x: -120, opacity: 0, scale: 0.9 },
                {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: .5,
                  ease: "power3.out",
                }
              ).fromTo(
                text,
                { x: 120, opacity: 0, scale: 0.95 },
                {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: .5,
                  ease: "power3.out",
                },
                "-=0.8"
              );
            }
            // Odd sections: image from right, text from left
            else {
              tl.fromTo(
                text,
                { x: -120, opacity: 0, scale: 0.95 },
                {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 1.2,
                  ease: "power3.out",
                }
              ).fromTo(
                image,
                { x: 120, opacity: 0, scale: 0.9 },
                {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 1.2,
                  ease: "power3.out",
                },
                "-=0.8"
              );
            }

            // Add micro-interactions
            // Digital crown animation
            if (digitalCrown) {
              tl.fromTo(
                digitalCrown,
                { scale: 0, opacity: 0 },
                {
                  scale: 1,
                  opacity: 0.8,
                  duration: 0.6,
                  ease: "back.out(1.7)",
                },
                "-=0.3"
              );
            }

            // Feature badge animation
            if (featureBadge) {
              tl.fromTo(
                featureBadge,
                { y: -20, opacity: 0, scale: 0.8 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.5,
                  ease: "power2.out",
                },
                "-=0.4"
              );
            }

            // Staggered text content animations
            if (text) {
              tl.from(
                text.querySelectorAll("h3"),
                {
                  y: 30,
                  opacity: 0,
                  duration: 0.8,
                  ease: "power2.out",
                },
                "-=0.3"
              )
                .from(
                  text.querySelectorAll("p"),
                  {
                    y: 20,
                    opacity: 0,
                    duration: 0.7,
                    ease: "power2.out",
                  },
                  "-=0.2"
                )
                .from(
                  keyBenefits ? keyBenefits.children : [],
                  {
                    y: 15,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.5,
                    ease: "power2.out",
                  },
                  "-=0.2"
                )
                .fromTo(
                  ctaButton,
                  { y: 10, opacity: 0, scale: 0.95 },
                  {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    ease: "back.out(1.5)",
                  },
                  "-=0.2"
                );
            }

            // Hover effects
            const imageContainer = image?.parentElement;
            if (imageContainer) {
              imageContainer.addEventListener("mouseenter", () => {
                gsap.to(digitalCrown, {
                  scale: 1.1,
                  opacity: 1,
                  duration: 0.3,
                  ease: "power2.out",
                });

                gsap.to(image?.querySelector("img"), {
                  scale: 1.05,
                  duration: 0.4,
                  ease: "power2.out",
                });
              });

              imageContainer.addEventListener("mouseleave", () => {
                gsap.to(digitalCrown, {
                  scale: 1,
                  opacity: 0.8,
                  duration: 0.3,
                  ease: "power2.out",
                });

                gsap.to(image?.querySelector("img"), {
                  scale: 1,
                  duration: 0.4,
                  ease: "power2.out",
                });
              });
            }
          },
          onLeave: () => {
            // Parallax scroll-out effect
            gsap.to([image, text], {
              y: -50,
              opacity: 0.7,
              duration: 0.5,
              ease: "power1.out",
            });
          },
          onEnterBack: () => {
            // Re-animate on scroll back
            gsap.to([image, text], {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
            });
          },
          once: false,
        });

        // Add continuous floating animation to decorative elements
        const decorativeElements = section.querySelectorAll(
          ".decorative-element"
        );
        decorativeElements.forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -10 : 10,
            duration: 2 + i * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
      });
    });

    // Cleanup
    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [refs]);
}
