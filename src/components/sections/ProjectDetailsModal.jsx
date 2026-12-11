import { useEffect, useState, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";

const MODAL_OPEN_TRANSITION = { duration: 0.22, ease: [0.22, 1, 0.36, 1] };
const MODAL_CLOSE_TRANSITION = { duration: 0.18, ease: [0.22, 1, 0.36, 1] };

function ProjectDetailsModal({ project, onCloseComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [isClosing, setIsClosing] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    project.popupImage || project.thumbnail
  );
  const isClosingRef = useRef(false);
  const completedRef = useRef(false);
  const closeTimerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    setImgSrc(project.popupImage || project.thumbnail);
  }, [project]);

  const finishClose = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    onCloseComplete();
  }, [onCloseComplete]);

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setIsClosing(true);

    const delay = shouldReduceMotion ? 100 : 190;
    closeTimerRef.current = setTimeout(() => {
      finishClose();
    }, delay);
  }, [finishClose, shouldReduceMotion]);

  useEffect(() => {
    const lockedScrollX = window.scrollX;
    const lockedScrollY = window.scrollY;

    const isInsideModalScroll = (target) =>
      target instanceof Element &&
      Boolean(target.closest(".project-modal-scroll-clean"));

    const handleWheel = (event) => {
      if (!isInsideModalScroll(event.target)) {
        event.preventDefault();
      }
    };

    const handleTouchMove = (event) => {
      if (!isInsideModalScroll(event.target)) {
        event.preventDefault();
      }
    };

    const handleScroll = () => {
      if (window.scrollX !== lockedScrollX || window.scrollY !== lockedScrollY) {
        window.scrollTo(lockedScrollX, lockedScrollY);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        requestClose();
        return;
      }

      const scrollKeys = [
        " ",
        "PageUp",
        "PageDown",
        "End",
        "Home",
        "ArrowUp",
        "ArrowDown",
      ];
      if (scrollKeys.includes(event.key) && !isInsideModalScroll(event.target)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, [requestClose]);

  const categoryLabel =
    project.category === "App" ? "Mobile App" : "Web App";

  const transition = shouldReduceMotion
    ? { duration: 0.1 }
    : isClosing
    ? MODAL_CLOSE_TRANSITION
    : MODAL_OPEN_TRANSITION;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[1000] bg-light-ink-card/55 dark:bg-dark-surface/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
      transition={transition}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          requestClose();
        }
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-project-title-${project.id}`}
        className="relative w-full max-w-5xl max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-3rem)] lg:max-h-[calc(100vh-5rem)] rounded-3xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle overflow-hidden shadow-2xl flex flex-col"
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96, y: 10 }
        }
        animate={
          shouldReduceMotion
            ? { opacity: isClosing ? 0 : 1 }
            : isClosing
            ? { opacity: 0, scale: 0.96, y: 10 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={transition}
        onAnimationComplete={() => {
          if (isClosing) {
            finishClose();
          }
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Dismiss Action */}
        <button
          type="button"
          aria-label="Close project details"
          onClick={requestClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary inline-flex items-center justify-center transition-colors duration-150 cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-[20px] leading-none"
            aria-hidden="true"
          >
            close
          </span>
        </button>

        {/* Scrollable Modal Content */}
        <div
          ref={scrollRef}
          className="project-modal-scroll-clean overflow-y-auto overscroll-contain flex flex-col"
          data-lenis-prevent
        >
          {/* Top Visual Showcase Stage */}
          <div className="w-full h-[200px] sm:h-[320px] bg-light-surface-bento dark:bg-dark-surface-bento border-b border-light-outline-subtle dark:border-dark-outline-subtle overflow-hidden shrink-0">
            <img
              src={imgSrc}
              alt={project.title}
              onError={() => {
                if (imgSrc !== project.thumbnail) {
                  setImgSrc(project.thumbnail);
                }
              }}
              className={`w-full h-full object-cover object-top${
                imgSrc === project.thumbnail &&
                (project.slug === "medicine-finder" ||
                  project.slug === "hello-buddy")
                  ? " scale-[1.08]"
                  : ""
              }`}
            />
          </div>

          {/* Structured 2-Column Editorial Content Sheet */}
          <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left Column (7 cols): Title, Summary & Key Features */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-0.5 bg-light-primary dark:bg-dark-primary inline-block"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    {categoryLabel}
                  </span>
                </div>

                <h1
                  id={`modal-project-title-${project.id}`}
                  className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] font-bold text-light-on-surface dark:text-dark-on-surface"
                >
                  {project.title}
                </h1>

                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                  {project.description}
                </p>
              </div>

              {/* Key Features (2x2 Bento Grid) */}
              {project.features?.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    Key Features
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline-subtle px-3.5 py-2.5 flex items-center gap-2.5"
                      >
                        <span className="w-7 h-7 rounded-lg bg-light-surface-card dark:bg-dark-surface-card text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                          <span
                            className="material-symbols-outlined text-[15px] leading-none"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                        </span>
                        <span className="font-body text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface leading-snug">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column (5 cols): Tech Stack & Primary Source Code Action */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="rounded-2xl bg-light-surface-bento dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline-subtle p-5 flex flex-col gap-3.5">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle text-light-on-surface dark:text-dark-on-surface font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-5 py-3.5 rounded-2xl bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover transition-colors duration-150 inline-flex items-center justify-between gap-4"
                  >
                    <span className="font-body text-[14px] leading-[20px] font-semibold">
                      Source Code
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-light-on-ink/10 dark:bg-dark-on-primary/10 text-light-on-ink dark:text-dark-on-primary inline-flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-[16px] leading-none"
                        aria-hidden="true"
                      >
                        arrow_outward
                      </span>
                    </span>
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-5 py-3.5 rounded-2xl bg-light-surface-bento dark:bg-dark-surface-bento text-light-on-surface dark:text-dark-on-surface border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-150 inline-flex items-center justify-between gap-4"
                  >
                    <span className="font-body text-[14px] leading-[20px] font-semibold">
                      Live Demo
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-light-surface-card dark:bg-dark-surface-card text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-[16px] leading-none"
                        aria-hidden="true"
                      >
                        arrow_outward
                      </span>
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default ProjectDetailsModal;
