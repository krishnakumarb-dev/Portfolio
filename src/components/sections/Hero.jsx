import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./hero.css";
import profileLight from "../../assets/images/profile/profile-light.webp";
import MagneticButton, { MagneticItem } from "../common/MagneticButton";

const HERO_INTRO_TEXT =
  "I build modern web and Android apps that solve real problems and deliver smooth, user-friendly experiences.";

const SLIDE_EASE = [0.22, 1, 0.36, 1];
let hasPlayedHeroIntro = false;

function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [skipIntro] = useState(
    () => hasPlayedHeroIntro || Boolean(shouldReduceMotion)
  );
  const [typedCount, setTypedCount] = useState(() =>
    skipIntro ? HERO_INTRO_TEXT.length : 0
  );
  const [typingDone, setTypingDone] = useState(() => skipIntro);

  useEffect(() => {
    if (skipIntro) {
      setTypedCount(HERO_INTRO_TEXT.length);
      setTypingDone(true);
      return;
    }

    let current = 0;
    let intervalId;

    // Start typing right as the left-column slide sequence settles (~820ms)
    const startTimeoutId = setTimeout(() => {
      hasPlayedHeroIntro = true;
      intervalId = setInterval(() => {
        current = Math.min(HERO_INTRO_TEXT.length, current + 1);
        setTypedCount(current);

        if (current >= HERO_INTRO_TEXT.length) {
          clearInterval(intervalId);
          setTypingDone(true);
        }
      }, 18);
    }, 820);

    return () => {
      clearTimeout(startTimeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [skipIntro]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="pt-24 pb-8 sm:pt-32 lg:pt-40 lg:pb-12 px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-x-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          <div className="flex flex-col items-start gap-5">
            {/* 6. Availability Eyebrow: fades in last after typewriter */}
            <motion.div
              className="flex items-center gap-3"
              initial={skipIntro ? false : { opacity: 0 }}
              animate={{ opacity: typingDone ? 1 : 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <span
                className="w-2 h-2 rounded-full bg-light-status-dot dark:bg-dark-status-dot"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                Available for Opportunities · Web &amp; Android
              </span>
            </motion.div>

            {/* 1. Role Headline: slides from left first */}
            <motion.h1
              className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] lg:text-[58px] lg:leading-[62px] lg:tracking-[-1.8px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance"
              initial={skipIntro ? false : { opacity: 0, x: -44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.58, delay: 0.08, ease: SLIDE_EASE }}
            >
              Full-Stack &amp; Android App Developer
            </motion.h1>

            {/* 5. Intro Copy: in-place typewriter after slide sequence */}
            <p className="relative font-body text-[18px] leading-[28px] text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
              <span className="sr-only">{HERO_INTRO_TEXT}</span>
              <span className="invisible select-none" aria-hidden="true">
                {HERO_INTRO_TEXT}
              </span>
              <span aria-hidden="true" className="absolute inset-0">
                {HERO_INTRO_TEXT.slice(0, typedCount)}
                {!typingDone && typedCount > 0 && (
                  <span className="inline-block w-[2px] h-[1em] align-[-0.12em] ml-0.5 bg-light-primary dark:bg-dark-primary animate-pulse" />
                )}
              </span>
            </p>
          </div>

          {/* Modern Split Action Dock */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* 3. View Projects button: slides from left after Download Resume */}
            <motion.div
              initial={skipIntro ? false : { opacity: 0, x: -44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.58, delay: 0.4, ease: SLIDE_EASE }}
              className="sm:col-span-6"
            >
              <MagneticButton className="w-full h-full">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="w-full h-full group rounded-2xl bg-light-ink-card dark:bg-dark-ink-card text-light-on-ink dark:text-dark-on-ink dark:border dark:border-dark-ink-divider hover:bg-light-primary-hover dark:hover:bg-dark-surface-bento p-4 flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer text-left"
                >
                  <MagneticItem strength={0.4} className="flex flex-col">
                    <span className="font-body text-[14px] leading-[20px] font-semibold">
                      View Projects
                    </span>
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium opacity-80">
                      6+ Projects
                    </span>
                  </MagneticItem>
                  <MagneticItem
                    strength={0.75}
                    className="w-9 h-9 rounded-xl bg-light-on-ink/15 dark:bg-dark-on-ink/15 inline-flex items-center justify-center shrink-0"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </MagneticItem>
                </button>
              </MagneticButton>
            </motion.div>

            {/* 2. Download Resume button: slides from left second */}
            <motion.div
              initial={skipIntro ? false : { opacity: 0, x: -44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.58, delay: 0.24, ease: SLIDE_EASE }}
              className="sm:col-span-6"
            >
              <MagneticButton className="w-full h-full">
                <a
                  href="/resume/Krishna_Kumar_Resume.pdf"
                  download
                  className="w-full h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline hover:border-light-primary dark:hover:border-dark-primary p-4 flex items-center justify-between gap-4 transition-colors duration-150 text-left"
                >
                  <MagneticItem strength={0.4} className="flex flex-col">
                    <span className="font-body text-[14px] leading-[20px] font-semibold">
                      Download Resume
                    </span>
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      PDF · Updated 2026
                    </span>
                  </MagneticItem>
                  <MagneticItem
                    strength={0.75}
                    className="w-9 h-9 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      aria-hidden="true"
                    >
                      download
                    </span>
                  </MagneticItem>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* 4. Unified Proof Bar (Professional Highlights): slides from left fourth */}
          <motion.div
            initial={skipIntro ? false : { opacity: 0, x: -44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.58, delay: 0.56, ease: SLIDE_EASE }}
            className="rounded-2xl bg-light-ink-card dark:bg-dark-ink-card text-light-on-ink dark:text-dark-on-ink grid grid-cols-2 sm:grid-cols-5 sm:divide-x divide-light-ink-divider dark:divide-dark-ink-divider"
          >
            <div className="p-4 sm:p-5 flex flex-col gap-0.5 sm:gap-1 border-r border-b sm:border-r-0 sm:border-b-0 border-light-ink-divider dark:border-dark-ink-divider">
              <span className="font-headline text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.75px] font-bold tabular-nums">
                6+
              </span>
              <span className="font-label text-[11px] sm:text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted dark:text-dark-on-ink-muted">
                Projects
              </span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col gap-0.5 sm:gap-1 border-b sm:border-b-0 border-light-ink-divider dark:border-dark-ink-divider">
              <span className="font-headline text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.75px] font-bold tabular-nums">
                1
              </span>
              <span className="font-label text-[11px] sm:text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted dark:text-dark-on-ink-muted">
                Internship
              </span>
            </div>
            <div className="sm:col-span-2 p-4 sm:p-5 flex flex-col gap-0.5 sm:gap-1 border-r sm:border-r-0 border-light-ink-divider dark:border-dark-ink-divider">
              <span className="font-headline text-[18px] leading-[26px] sm:text-[32px] sm:leading-[38px] tracking-[-0.2px] sm:tracking-[-0.75px] font-bold">
                Web + Android
              </span>
              <span className="font-label text-[11px] sm:text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted dark:text-dark-on-ink-muted">
                Platforms
              </span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col gap-0.5 sm:gap-1">
              <span className="font-headline text-[18px] leading-[26px] sm:text-[32px] sm:leading-[38px] tracking-[-0.2px] sm:tracking-[-0.75px] font-bold text-light-status-text dark:text-dark-status-text">
                Open
              </span>
              <span className="font-label text-[11px] sm:text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted dark:text-dark-on-ink-muted">
                For Work
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column (5 cols): Sculptural Unframed Portrait Canvas slides from right */}
        <motion.div
          className="lg:col-span-5 flex flex-col gap-4"
          initial={skipIntro ? false : { opacity: 0, x: 64 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: SLIDE_EASE }}
        >
          <div className="relative pr-2.5 pb-2.5 sm:pr-0 sm:pb-0">
            <div
              className="absolute inset-0 sm:-inset-2 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-tl-[52px] rounded-br-[52px] sm:rounded-tl-[64px] sm:rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl bg-light-surface-bento dark:bg-dark-surface-bento"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-tl-[52px] rounded-br-[52px] sm:rounded-tl-[64px] sm:rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl aspect-[4/4.2] sm:aspect-[4/4.7] bg-light-surface-bento dark:bg-dark-surface-bento">
              <img
                src={profileLight}
                alt="Krishna Kumar, Full-Stack & Android App Developer"
                className="w-full h-full object-cover object-top"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-ink-card/95 via-light-ink-card/45 to-transparent p-6 pt-32 flex items-end justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <motion.span
                    className="font-headline text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-light-on-ink"
                    initial={skipIntro ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.42, delay: 0.82, ease: "easeOut" }}
                  >
                    Krishna Kumar
                  </motion.span>
                  <motion.span
                    className="font-body text-[13px] leading-[20px] text-light-on-ink"
                    initial={skipIntro ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.42, delay: 1.04, ease: "easeOut" }}
                  >
                    Full-Stack &amp; Android App Developer
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
