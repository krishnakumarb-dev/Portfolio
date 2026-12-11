import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./skills.css";

const SKILL_TILE_CLASS =
  "w-11 h-11 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline-subtle text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary inline-flex items-center justify-center transition-colors duration-150";

const SLIDE_EASE = [0.22, 1, 0.36, 1];
let hasPlayedSkillsIntro = false;

function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const [skipAnimation] = useState(
    () => hasPlayedSkillsIntro || Boolean(shouldReduceMotion)
  );

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 lg:py-24 px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-x-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column (5 cols): Title & Description slide together from left */}
        <motion.div
          className="lg:col-span-5 flex flex-col gap-7"
          initial={skipAnimation ? false : { opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          onViewportEnter={() => {
            hasPlayedSkillsIntro = true;
          }}
          transition={{ duration: 0.56, ease: SLIDE_EASE }}
        >
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-6 h-0.5 bg-light-primary dark:bg-dark-primary inline-block"
                  aria-hidden="true"
                />
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                  Skills
                </span>
              </div>

              <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] lg:text-[58px] lg:leading-[62px] lg:tracking-[-1.8px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                Technologies I Work With
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Building Across Web &amp; Mobile
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                I enjoy building modern web and mobile applications, developing
                reliable backend systems, and integrating intelligent features.
                I focus on creating practical, responsive, and user-friendly
                software using modern development technologies. I also have a
                basic understanding of UI/UX design principles, including visual
                hierarchy, user-friendly layouts, usability, and intuitive user
                experiences.
              </p>
            </div>
        </motion.div>

          {/* Right Column (7 cols): 6 Categorized Bento Skill Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {/* 1. Frontend Development (Row 1 Left: 1st card) */}
            <motion.article
              initial={skipAnimation ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.56, ease: SLIDE_EASE }}
              className="h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Frontend Development
                </h4>
                <span className="w-8 h-8 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    web
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span title="HTML5" aria-label="HTML5" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.1 3h15.8l-1.4 16.2L12 21l-6.5-1.8L4.1 3zm12.7 4.4H7.2l.4 4.2h6.8l-.3 3.1-2.1.6-2.1-.6-.1-1.5H7.8l.3 3.2 3.9 1.1 3.9-1.1.5-5.6H9.4l-.2-1.8h7.4l.2-1.6z" />
                  </svg>
                </span>
                <span title="CSS3" aria-label="CSS3" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.1 3h15.8l-1.4 16.2L12 21l-6.5-1.8L4.1 3zm12.6 4.4H7.3l.2 2h7.1l-.2 1.9H9.5l.2 1.9h4.5l-.3 2.5-1.9.5-1.9-.5-.1-1.4H8l.2 3 3.8 1.1 3.8-1.1.9-9.9z" />
                  </svg>
                </span>
                <span title="JavaScript" aria-label="JavaScript" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M3 3h18v18H3V3zm10.5 13.7c0 1.4-.8 2.2-2.1 2.2-1 0-1.7-.5-2.1-1.3l1.3-.8c.2.4.5.7.9.7.4 0 .7-.2.7-.9v-4.8h1.3v4.9zm5.3.2c0 1.3-.9 2-2.3 2-1.2 0-2-.5-2.5-1.4l1.2-.8c.3.5.7.8 1.3.8.6 0 .9-.3.9-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.4 2.1 1.2l-1.2.7c-.3-.4-.5-.6-1-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.3.6 1.9 1.2 1.9 2.6z" />
                  </svg>
                </span>
                <span title="React" aria-label="React" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
                    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
                  </svg>
                </span>
                <span title="Tailwind CSS" aria-label="Tailwind CSS" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
                  </svg>
                </span>
              </div>
            </motion.article>

            {/* 2. Mobile Development (Row 1 Right: 2nd card) */}
            <motion.article
              initial={skipAnimation ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.74, ease: SLIDE_EASE }}
              className="h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Mobile Development
                </h4>
                <span className="w-8 h-8 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    smartphone
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span title="React Native" aria-label="React Native" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="7" y="2.5" width="10" height="19" rx="2" />
                    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
                    <ellipse cx="12" cy="12" rx="4.5" ry="1.9" />
                    <ellipse cx="12" cy="12" rx="4.5" ry="1.9" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="4.5" ry="1.9" transform="rotate(120 12 12)" />
                  </svg>
                </span>
                <span title="TypeScript" aria-label="TypeScript" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3 3h18v18H3V3zm10.1 10.2V12H8.4v1.2h1.7v5.3h1.3v-5.3h1.7zm5.6 3.5c0-1.2-.7-1.8-1.9-2.3l-.4-.2c-.6-.3-.9-.4-.9-.8 0-.3.3-.6.7-.6.4 0 .7.2 1 .6l1-.7c-.4-.7-1.1-1.1-2-1.1-1.3 0-2.1.8-2.1 1.9 0 1.1.7 1.7 1.7 2.2l.4.2c.7.3 1 .5 1 1 0 .4-.4.7-.9.7-.6 0-1-.3-1.3-.8l-1.1.7c.4.9 1.2 1.3 2.4 1.3 1.4 0 2.4-.7 2.4-2.1z" />
                  </svg>
                </span>
                <span title="Expo" aria-label="Expo" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 4.5L3.5 18.8c-.3.5.1 1.1.6 1.1h2.4c.4 0 .8-.2 1-.6L12 11.4l4.5 7.9c.2.4.6.6 1 .6h2.4c.5 0 .9-.6.6-1.1L12 4.5z" />
                  </svg>
                </span>
                <span title="Expo Router" aria-label="Expo Router" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="18" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <path d="M8.5 6H15.5M6 8.5v5.5a4 4 0 0 0 4 4h5.5" />
                  </svg>
                </span>
              </div>
            </motion.article>

            {/* 3. Backend Development (Row 2 Left: 3rd card) */}
            <motion.article
              initial={skipAnimation ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.92, ease: SLIDE_EASE }}
              className="h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Backend Development
                </h4>
                <span className="w-8 h-8 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    dns
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span title="Node.js" aria-label="Node.js" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2.5L20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5z" />
                    <path d="M9.5 14.5V9.5l5 5V9.5" strokeLinecap="round" />
                  </svg>
                </span>
                <span title="Express.js" aria-label="Express.js" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12h7.5M4 12c0-2.5 1.8-4 4-4s3.5 1.5 3.5 4c0 2.5-1.5 4-3.5 4-1.5 0-2.7-.7-3.4-1.8" />
                    <path d="M14 8l6 8M20 8l-6 8" />
                  </svg>
                </span>
                <span title="REST APIs" aria-label="REST APIs" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 7L4 12l4 5" />
                    <path d="M16 7l4 5-4 5" />
                    <path d="M13.5 5.5l-3 13" />
                  </svg>
                </span>
              </div>
            </motion.article>

            {/* 4. Database (Row 2 Right: 4th card) */}
            <motion.article
              initial={skipAnimation ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 1.1, ease: SLIDE_EASE }}
              className="h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Database
                </h4>
                <span className="w-8 h-8 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    database
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span title="MongoDB" aria-label="MongoDB" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5s4.8 4.9 4.8 10.2c0 3.7-2 6.2-4.2 7.3v2.5h-1.2V20c-2.2-1.1-4.2-3.6-4.2-7.3C7.2 7.4 12 2.5 12 2.5zm0 4.2v11.6c1.5-.9 2.7-2.8 2.7-5.6 0-3-1.6-4.9-2.7-6z" />
                  </svg>
                </span>
                <span title="MySQL" aria-label="MySQL" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <ellipse cx="12" cy="6" rx="7" ry="2.8" />
                    <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
                    <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
                  </svg>
                </span>
                <span title="SQLite" aria-label="SQLite" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="2.5" />
                    <path d="M4 9.5h16M9.5 9.5V20" />
                  </svg>
                </span>
              </div>
            </motion.article>

            {/* 5. Native Android & ML (Row 3 Left: 5th card) */}
            <motion.article
              initial={skipAnimation ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 1.28, ease: SLIDE_EASE }}
              className="h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Native Android &amp; ML
                </h4>
                <span className="w-8 h-8 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    neurology
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span title="Kotlin" aria-label="Kotlin" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4 4h16l-8 8 8 8H4V4z" />
                  </svg>
                </span>
                <span title="Android SDK" aria-label="Android SDK" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.5 9.2l1.3-2.2c.1-.2 0-.5-.2-.6-.2-.1-.5 0-.6.2l-1.3 2.3C14.6 8.3 13.3 8 12 8s-2.6.3-3.7.9L7 6.6c-.1-.2-.4-.3-.6-.2-.2.1-.3.4-.2.6l1.3 2.2C5.4 10.4 4 12.6 4 15.2h16c0-2.6-1.4-4.8-3.5-6zM9 13c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9zm6 0c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" />
                  </svg>
                </span>
                <span title="Python" aria-label="Python" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.5H6.5S4 6.3 4 9.7s2.2 3.3 2.2 3.3h1.3v-1.6s-.1-2.2 2.1-2.2h3.7s2.1 0 2.1-2V4.9S15.7 3 11.9 3zm-1.6 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" />
                    <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.5h5.5s2.5.3 2.5-3.1-2.2-3.3-2.2-3.3h-1.3v1.6s.1 2.2-2.1 2.2h-3.7s-2.1 0-2.1 2v2.3S8.3 21 12.1 21zm1.6-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" />
                  </svg>
                </span>
                <span title="ML Integration" aria-label="ML Integration" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="7" y="7" width="10" height="10" rx="2" />
                    <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </span>
              </div>
            </motion.article>

            {/* 6. Development Tools (Row 3 Right: 6th card) */}
            <motion.article
              initial={skipAnimation ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 1.46, ease: SLIDE_EASE }}
              className="h-full rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Development Tools
                </h4>
                <span className="w-8 h-8 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    build
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span title="Git" aria-label="Git" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="7" cy="6" r="2" />
                    <circle cx="7" cy="18" r="2" />
                    <circle cx="17" cy="10" r="2" />
                    <path d="M7 8v8M9 6h4a4 4 0 0 1 4 4v0" />
                  </svg>
                </span>
                <span title="GitHub" aria-label="GitHub" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" />
                  </svg>
                </span>
                <span title="Postman" aria-label="Postman" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M15.5 8.5l-4.2 2.2-2.2 4.2 4.2-2.2 2.2-4.2z" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span title="VS Code" aria-label="VS Code" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.5 3L9.8 10.1 5.3 6.7 3.5 7.6v8.8l1.8.9 4.5-3.4 7.7 7.1 3-1.4V4.4L17.5 3zm0 4.4v9.2L12.6 12l4.9-4.6z" />
                  </svg>
                </span>
                <span title="Android Studio" aria-label="Android Studio" className={SKILL_TILE_CLASS}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="6" r="2" />
                    <path d="M10.8 7.8L6.5 19.5M13.2 7.8l4.3 11.7M7.5 14.5h9" />
                  </svg>
                </span>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
  );
}

export default Skills;
