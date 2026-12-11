import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./about.css";

const SLIDE_EASE = [0.22, 1, 0.36, 1];
let hasPlayedAboutIntro = false;

function About() {
  const shouldReduceMotion = useReducedMotion();
  const [skipAnimation] = useState(
    () => hasPlayedAboutIntro || Boolean(shouldReduceMotion)
  );

  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-24 px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-x-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column (7 cols): Title & Description slide together from left */}
        <motion.div
          className="lg:col-span-7 flex flex-col gap-7"
          initial={skipAnimation ? false : { opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          onViewportEnter={() => {
            hasPlayedAboutIntro = true;
          }}
          transition={{ duration: 0.62, ease: SLIDE_EASE }}
        >
          <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-6 h-0.5 bg-light-primary dark:bg-dark-primary inline-block"
                  aria-hidden="true"
                />
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                  About
                </span>
              </div>

              <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] lg:text-[58px] lg:leading-[62px] lg:tracking-[-1.8px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                Building Modern Digital Experiences
              </h2>
          </div>

          <div className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                I&apos;m{" "}
                <strong className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Krishna Kumar
                </strong>
                , an M.Sc. Computer Science student and developer passionate
                about building modern web and mobile applications. I enjoy
                transforming ideas into practical software solutions through
                clean code, thoughtful design, and emerging technologies.
              </p>

              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                My experience spans full-stack web development, Android
                application development, and machine learning integration. I
                work with React, React Native, TypeScript, JavaScript, Node.js,
                Express, MongoDB, Kotlin, and SQLite to develop responsive
                applications, reliable backend systems, and intelligent
                features.
              </p>

              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                I&apos;m particularly interested in building real-world
                applications that solve meaningful problems, exploring new
                technologies, and continuously improving my software engineering
                skills. My goal is to contribute to a software development team
                where I can learn, collaborate, and build impactful products.
              </p>
          </div>
        </motion.div>

        {/* Right Column (5 cols): Sculptural Dark-Obsidian Education Card slides from right */}
        <motion.div
          className="lg:col-span-5 flex flex-col gap-6"
          initial={skipAnimation ? false : { opacity: 0, x: 56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.62, ease: SLIDE_EASE }}
        >
            <div className="relative pr-2.5 pb-2.5 sm:pr-0 sm:pb-0">
              <div
                className="absolute inset-0 sm:-inset-1 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-2xl bg-light-surface-bento dark:bg-dark-ink-divider dark:border dark:border-dark-outline"
                aria-hidden="true"
              />

              <article className="relative rounded-2xl bg-light-ink-card dark:bg-dark-ink-card text-light-on-ink dark:text-dark-on-ink dark:border dark:border-dark-ink-divider p-6 sm:p-7 flex flex-col gap-5 sm:gap-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted dark:text-dark-on-ink-muted uppercase">
                    Education &amp; Focus
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-light-on-ink/10 inline-flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-on-ink"
                      aria-hidden="true"
                    >
                      school
                    </span>
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-headline text-[24px] leading-[30px] sm:text-[32px] sm:leading-[38px] tracking-[-0.5px] sm:tracking-[-0.75px] font-bold text-light-on-ink">
                    M.Sc. Computer Science
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-ink-muted">
                    Full-Stack &amp; Mobile Development
                  </p>
                </div>

                <div className="pt-5 border-t border-light-ink-divider dark:border-dark-ink-divider grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted uppercase">
                      Domains
                    </span>
                    <span className="font-body text-[16px] leading-[24px] font-semibold text-light-on-ink">
                      Web, Android &amp; ML
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted uppercase">
                      Status
                    </span>
                    <span className="inline-flex items-center gap-2 font-body text-[16px] leading-[24px] font-semibold text-light-status-text">
                      <span
                        className="w-2 h-2 rounded-full bg-light-status-dot shrink-0"
                        aria-hidden="true"
                      />
                      <span>Open to Opportunities</span>
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>
        </div>
      </section>
  );
}

export default About;
