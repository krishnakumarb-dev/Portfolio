import "./projects.css";
import { useState, useRef, useCallback, useLayoutEffect } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import projects from "../../data/projects";
import Reveal from "../common/Reveal";
import ProjectDetailsModal from "./ProjectDetailsModal";

const FILTERS = ["All", "App", "Web"];
const PROJECT_LAYOUT_TRANSITION = {
  type: "spring",
  stiffness: 190,
  damping: 28,
  mass: 1,
};

export function ProjectDescriptionPreview({ text, onSeeMore }) {
  const containerRef = useRef(null);
  const [displayText, setDisplayText] = useState(text);
  const [isTruncated, setIsTruncated] = useState(false);

  const fitText = useCallback(() => {
    const el = containerRef.current;
    if (!el || !el.parentNode) return;

    const computed = getComputedStyle(el);
    const lineHeight = parseFloat(computed.lineHeight) || 20;
    const maxHeight = lineHeight * 2 + 2;

    const probe = document.createElement("p");
    probe.className = el.className;
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    probe.style.width = `${el.clientWidth}px`;
    probe.style.margin = "0";
    probe.style.top = "0";
    probe.style.left = "0";
    el.parentNode.appendChild(probe);

    const renderProbe = (candidateText, truncated) => {
      probe.textContent = truncated ? `${candidateText}... ` : `${candidateText} `;
      const span = document.createElement("span");
      span.className = "project-see-more";
      span.textContent = "See more";
      probe.appendChild(span);
    };

    try {
      renderProbe(text, false);
      if (probe.scrollHeight <= maxHeight) {
        setDisplayText(text);
        setIsTruncated(false);
        return;
      }

      let low = 0;
      let high = text.length;
      let best = 0;

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const slice = text.slice(0, mid).trimEnd();
        renderProbe(slice, true);
        if (probe.scrollHeight <= maxHeight) {
          best = mid;
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }

      let finalSlice = text.slice(0, best).trimEnd();
      const lastSpace = finalSlice.lastIndexOf(" ");
      if (lastSpace > 0 && best < text.length) {
        finalSlice = finalSlice.slice(0, lastSpace).trimEnd();
      }

      setDisplayText(finalSlice);
      setIsTruncated(true);
    } finally {
      probe.remove();
    }
  }, [text]);

  useLayoutEffect(() => {
    fitText();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      fitText();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [fitText]);

  return (
    <p
      ref={containerRef}
      className="font-body text-[14px] leading-[21px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty"
    >
      {isTruncated ? `${displayText}... ` : `${displayText} `}
      <button
        type="button"
        className="project-see-more font-semibold text-light-on-surface dark:text-dark-on-surface hover:underline whitespace-nowrap cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onSeeMore();
        }}
      >
        See more
      </button>
    </p>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const cardRefs = useRef({});
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
  };

  const handleCloseComplete = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <LayoutGroup id="project-card-transitions">
      <Reveal>
        <section
          id="projects"
          className="py-12 sm:py-16 lg:py-24 px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto"
        >
          <div className="flex flex-col gap-8">
            {/* Editorial Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col items-start gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-0.5 bg-light-primary dark:bg-dark-primary inline-block"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    Projects
                  </span>
                </div>

                <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] lg:text-[58px] lg:leading-[62px] lg:tracking-[-1.8px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                  Featured Projects
                </h2>
              </div>

              {/* Project Category Filter Dock */}
              <LayoutGroup id="projects-filter">
                <div
                  role="tablist"
                  aria-label="Filter projects by platform"
                  className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle self-start lg:self-auto"
                >
                  {FILTERS.map((filter) => {
                    const isActive = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(filter)}
                        className={`relative px-4 py-1.5 rounded-full font-body text-[14px] leading-[20px] font-semibold transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? "text-light-on-ink dark:text-dark-on-primary"
                            : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="projects-filter-pill"
                            className="absolute inset-0 rounded-full bg-light-ink-card dark:bg-dark-primary"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0.01 }
                                : { type: "spring", stiffness: 380, damping: 32 }
                            }
                          />
                        )}
                        <span className="relative z-10">{filter}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </div>

            {/* 3-Column Project Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layoutId={`project-card-${project.id}`}
                  transition={{
                    layout: shouldReduceMotion
                      ? { duration: 0.01 }
                      : PROJECT_LAYOUT_TRANSITION,
                  }}
                  ref={(el) => {
                    cardRefs.current[project.id] = el;
                  }}
                  className="project-showcase-card rounded-3xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary/35 dark:hover:border-dark-primary/35 transition-colors duration-150 overflow-hidden cursor-pointer flex flex-col"
                  onClick={() => handleOpenProject(project)}
                >
                  {/* Top 2:1 Thumbnail Stage */}
                  <div className="w-full aspect-[2/1] bg-light-surface-bento dark:bg-dark-surface-bento border-b border-light-outline-subtle dark:border-dark-outline-subtle overflow-hidden shrink-0">
                    <motion.img
                      layoutId={`project-image-${project.id}`}
                      transition={{
                        layout: shouldReduceMotion
                          ? { duration: 0.01 }
                          : PROJECT_LAYOUT_TRANSITION,
                      }}
                      src={project.thumbnail}
                      alt={project.title}
                      className={`w-full h-full object-cover object-center${
                        project.slug === "medicine-finder" ||
                        project.slug === "hello-buddy"
                          ? " scale-[1.08]"
                          : ""
                      }`}
                    />
                  </div>

                  {/* Bottom Card Details */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 gap-2.5">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                      {project.category === "App" ? "Mobile App" : "Web App"}
                    </span>

                    <motion.h3
                      layoutId={`project-title-${project.id}`}
                      transition={{
                        layout: shouldReduceMotion
                          ? { duration: 0.01 }
                          : PROJECT_LAYOUT_TRANSITION,
                      }}
                      className="font-headline text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-light-on-surface dark:text-dark-on-surface"
                    >
                      {project.title}
                    </motion.h3>

                    <ProjectDescriptionPreview
                      text={project.description}
                      onSeeMore={() => handleOpenProject(project)}
                    />

                    <div className="w-full mt-auto pt-2.5">
                      <motion.a
                        layoutId={`project-source-code-${project.id}`}
                        transition={{
                          layout: shouldReduceMotion
                            ? { duration: 0.01 }
                            : PROJECT_LAYOUT_TRANSITION,
                        }}
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full px-5 py-3 rounded-2xl bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover transition-colors duration-150 inline-flex items-center justify-between gap-4"
                      >
                        <span className="font-body text-[14px] leading-[20px] font-semibold">
                          Source Code
                        </span>
                        <span
                          className="material-symbols-outlined text-[16px] leading-none"
                          aria-hidden="true"
                        >
                          arrow_outward
                        </span>
                      </motion.a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <AnimatePresence onExitComplete={handleCloseComplete}>
        {selectedProject && (
          <ProjectDetailsModal
            key={selectedProject.id}
            project={selectedProject}
            onCloseComplete={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}

export default Projects;
