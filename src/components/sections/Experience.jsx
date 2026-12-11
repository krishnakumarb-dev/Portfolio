import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./experience.css";
import experience from "../../data/experience";

const SLIDE_EASE = [0.22, 1, 0.36, 1];
let hasPlayedExperienceIntro = false;

function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const [skipAnimation] = useState(
    () => hasPlayedExperienceIntro || Boolean(shouldReduceMotion)
  );

  return (
    <section
      id="experience"
      className="py-12 sm:py-16 lg:py-24 px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-x-hidden"
    >
      <div className="flex flex-col gap-12">
        {experience.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            {/* Left Column (5 cols): Title & Company Card slide from left */}
            <motion.div
              className="lg:col-span-5 flex flex-col gap-7"
              initial={skipAnimation ? false : { opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              onViewportEnter={() => {
                hasPlayedExperienceIntro = true;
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
                      Experience
                    </span>
                  </div>

                  <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] lg:text-[58px] lg:leading-[62px] lg:tracking-[-1.8px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                    Internship Journey
                  </h2>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                    My professional experience and internship journey.
                  </p>
                </div>

                {/* Sculptural Dark Obsidian Company & Tenure Card */}
                <div className="relative pr-2.5 pb-2.5 sm:pr-0 sm:pb-0">
                  <div
                    className="absolute inset-0 sm:-inset-1 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-2xl bg-light-surface-bento dark:bg-dark-ink-divider dark:border dark:border-dark-outline"
                    aria-hidden="true"
                  />

                  <article className="relative rounded-2xl bg-light-ink-card dark:bg-dark-ink-card text-light-on-ink dark:text-dark-on-ink dark:border dark:border-dark-ink-divider p-6 sm:p-7 flex flex-col gap-5 sm:gap-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted dark:text-dark-on-ink-muted uppercase">
                        Internship
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-light-on-ink/10 inline-flex items-center justify-center">
                        <span
                          className="material-symbols-outlined text-[20px] text-light-on-ink"
                          aria-hidden="true"
                        >
                          work
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-[24px] leading-[30px] sm:text-[32px] sm:leading-[38px] tracking-[-0.5px] sm:tracking-[-0.75px] font-bold text-light-on-ink">
                        {item.company}
                      </h3>
                      <p className="font-body text-[15px] leading-[24px] text-light-on-ink-muted">
                        {item.role}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-light-ink-divider dark:border-dark-ink-divider grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted uppercase">
                          Duration
                        </span>
                        <span className="font-body text-[16px] leading-[24px] font-semibold text-light-on-ink tabular-nums">
                          {item.duration}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-ink-muted uppercase">
                          Focus
                        </span>
                        <span className="font-body text-[16px] leading-[24px] font-semibold text-light-status-text">
                          Full Stack MERN
                        </span>
                      </div>
                    </div>
                  </article>
              </div>
            </motion.div>

            {/* Right Column (7 cols): Role & Contributions Card slides from right */}
            <motion.div
              className="lg:col-span-7"
              initial={skipAnimation ? false : { opacity: 0, x: 56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.62, ease: SLIDE_EASE }}
            >
                <article className="rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-6 sm:p-7 flex flex-col gap-5 sm:gap-6">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                      Role &amp; Contributions
                    </span>
                    <h3 className="font-headline text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-light-on-surface dark:text-dark-on-surface">
                      {item.role}
                    </h3>
                  </div>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                    {item.description}
                  </p>

                  <ul className="flex flex-col gap-2.5">
                    {item.responsibilities.map((task) => (
                      <li
                        key={task}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento text-light-on-surface dark:text-dark-on-surface font-body text-[15px] leading-[24px]"
                      >
                        <span
                          className="material-symbols-outlined text-[16px] text-light-primary dark:text-dark-primary shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-light-outline-subtle dark:border-dark-outline-subtle flex flex-wrap items-center justify-between gap-3">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                      Technologies Used
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-on-surface dark:text-dark-on-surface font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
              </article>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
