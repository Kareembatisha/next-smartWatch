"use client";

import { useEffect, useRef } from "react";

interface HeroAnimationRefs {
  heroRef: React.RefObject<HTMLDivElement | null>;
  imageRef: React.RefObject<HTMLImageElement | null>;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  descRef: React.RefObject<HTMLParagraphElement | null>;
  ctaRef: React.RefObject<HTMLButtonElement | null>;
  statsRef: React.RefObject<HTMLDivElement | null>;
  overlayRef: React.RefObject<HTMLDivElement | null>;
}

export function useHeroAnimation(refs: HeroAnimationRefs) {
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const hasAnimatedRef = useRef(false);
  const animationCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Don't run if already animated
    if (hasAnimatedRef.current) return;

    // Hide elements immediately before animations start
    const hideElements = () => {
      const { imageRef, titleRef, descRef, statsRef, overlayRef } = refs;

      if (imageRef.current) imageRef.current.style.opacity = "0";
      if (titleRef.current) titleRef.current.style.opacity = "0";
      if (descRef.current) descRef.current.style.opacity = "0";
      if (statsRef.current) statsRef.current.style.opacity = "0";
      if (overlayRef.current) overlayRef.current.style.opacity = "0";
    };

    // Run immediately on component mount
    hideElements();

    let gsap: any;
    let ScrollTrigger: any;
    let ctx: any;

    const initAnimations = async () => {
      // Dynamic import to reduce initial bundle
      const gsapModule = await import("gsap");
      const ScrollTriggerModule = await import("gsap/ScrollTrigger");

      gsap = gsapModule.default;
      ScrollTrigger = ScrollTriggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const {
          heroRef,
          imageRef,
          titleRef,
          descRef,
          ctaRef,
          statsRef,
          overlayRef,
        } = refs;

        // Reset opacity to ensure GSAP controls it
        if (imageRef.current) {
          imageRef.current.style.opacity = "1";
          imageRef.current.style.willChange = "transform, opacity";
        }

        // Initial fade in of overlay
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 }
        );

        // Image animation - optimized
        gsap.fromTo(
          imageRef.current,
          {
            opacity: 0,
            scale: 5.3,
            x: -1000,
            y: 50,
            filter: "blur(15px)",
          },
          {
            opacity: 1,
            scale: 1.2,
            x: 0,
            y: 0,
            rotation: 0,
            filter: "blur(0px)",
            duration: 2,
            ease: "power4.out",
            delay: 0.6,
            onComplete: () => {
              // Remove will-change after animation
              if (imageRef.current) {
                imageRef.current.style.willChange = "auto";
              }
            },
          }
        );

        // Floating animation with reduced frequency
        gsap.to(imageRef.current, {
          y: "-=15",
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2,
        });

        // Title animation - optimized with requestAnimationFrame
        if (titleRef.current) {
          titleRef.current.style.opacity = "1";
          const titleText = titleRef.current.textContent || "";
          titleRef.current.innerHTML = titleText
            .split("")
            .map(
              (char) =>
                `<span class="hero-title-char" style="display:inline-block;">${
                  char === " " ? "&nbsp;" : char
                }</span>`
            )
            .join("");

          const titleChars =
            titleRef.current.querySelectorAll(".hero-title-char");

          gsap.fromTo(
            titleChars,
            {
              opacity: 0,
              x: -60,
              rotationY: 90,
              scale: 0.8,
            },
            {
              opacity: 1,
              x: 0,
              rotationY: 0,
              scale: 1,
              stagger: 0.04,
              duration: 1.2,
              ease: "back.out(2)",
              delay: 1.3,
            }
          );

          // Reduced glow animation intensity
          gsap.to(titleChars, {
            textShadow: "0 0 2px rgba(96, 165, 250, 0.8)",
            duration: 1.5,
            yoyo: true,
            repeat: -1,
            stagger: 0.08,
            ease: "sine.inOut",
            delay: 2,
          });
        }

        // Description animation
        if (descRef.current) {
          descRef.current.style.opacity = "1";
          const descWords = descRef.current.textContent?.split(" ") || [];
          descRef.current.innerHTML = descWords
            .map(
              (word) =>
                `<span class="hero-desc-word" style="display:inline-block;margin-right:0.25rem;">${word}</span>`
            )
            .join(" ");

          const descWordElements =
            descRef.current.querySelectorAll(".hero-desc-word");

          gsap.fromTo(
            descWordElements,
            { opacity: 0, x: -30, scale: 0.9 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              stagger: 0.08,
              duration: 0.9,
              ease: "power3.out",
              delay: 1.2,
            }
          );
        }

        // Stats animation
        if (statsRef.current) {
          statsRef.current.style.opacity = "1";
          const statItems = statsRef.current.querySelectorAll(
            '[class*="statItem"]'
          );

          gsap.fromTo(
            statItems,
            {
              opacity: 0,
              y: 30,
              scale: 0.9,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              stagger: 0.1,
              duration: 1,
              ease: "back.out(1.7)",
              delay: 2.2,
            }
          );
        }

        // Reduced particle count for better performance
        const particles: HTMLDivElement[] = [];
        const particleCount = 10; // Reduced from 20

        for (let i = 0; i < particleCount; i++) {
          const particle = document.createElement("div");
          const size = Math.random() * 4 + 1;
          const colors = [
            "rgba(59, 130, 246, 0.3)",
            "rgba(139, 92, 246, 0.3)",
            "rgba(6, 182, 212, 0.3)",
          ];
          const color = colors[Math.floor(Math.random() * colors.length)];

          particle.style.cssText = `
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            box-shadow: 0 0 ${size * 2}px ${color};
            will-change: transform, opacity;
          `;

          heroRef.current?.appendChild(particle);
          particles.push(particle);
          particlesRef.current.push(particle);

          gsap.to(particle, {
            x: `+=${gsap.utils.random(-100, 100)}`,
            y: `+=${gsap.utils.random(-100, 100)}`,
            duration: gsap.utils.random(4, 8),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: gsap.utils.random(0, 3),
          });

          gsap.to(particle, {
            opacity: gsap.utils.random(0.1, 0.5),
            duration: gsap.utils.random(2, 4),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // Optimized scroll trigger with reduced scrub
        const scrollTrigger = ScrollTrigger.create({
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          onUpdate: (self: any) => {
            const progress = self.progress;
            if (imageRef.current) {
              gsap.to(imageRef.current, {
                y: progress * 60,
                scale: 1 - progress * 0.1,
                duration: 0.1,
              });
            }
          },
        });

        // Throttled mouse move for better performance
        let rafId: number;
        const handleMouseMove = (e: MouseEvent) => {
          if (!heroRef.current) return;

          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            const { clientX, clientY } = e;
            const rect = heroRef.current!.getBoundingClientRect();

            const x = (clientX - rect.left) / rect.width - 0.5;
            const y = (clientY - rect.top) / rect.height - 0.5;

            if (imageRef.current) {
              gsap.to(imageRef.current, {
                x: x * 15,
                y: y * 15,
                rotation: x * 1.5,
                duration: 1.5,
                ease: "power2.out",
              });
            }
          });
        };

        window.addEventListener("mousemove", handleMouseMove, {
          passive: true,
        });

        // Store cleanup function
        animationCleanupRef.current = () => {
          window.removeEventListener("mousemove", handleMouseMove);
          cancelAnimationFrame(rafId);
          particles.forEach((particle) => particle.remove());
          if (scrollTrigger) scrollTrigger.kill();
        };

        hasAnimatedRef.current = true;
      });
    };

    // Use requestIdleCallback for non-critical animations
    const startAnimation = () => {
      if ("requestIdleCallback" in window) {
        requestIdleCallback(() => initAnimations(), { timeout: 2000 });
      } else {
        setTimeout(initAnimations, 100);
      }
    };

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(startAnimation, 50);

    return () => {
      clearTimeout(timeoutId);

      // Run cleanup
      if (animationCleanupRef.current) {
        animationCleanupRef.current();
      }

      if (ctx) {
        ctx.revert();
      }
    };
  }, [refs]);
}
