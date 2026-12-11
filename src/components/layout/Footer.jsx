import "./footer.css";

function Footer() {
  return (
    <div className="px-5 sm:px-6 lg:px-12 pb-6 sm:pb-8 pt-4">
      <footer className="max-w-7xl mx-auto rounded-3xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-6 sm:p-8 lg:p-10">
        {/* Top Row: Brand, Bio & Social Action Cluster */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-light-outline-subtle dark:border-dark-outline-subtle">
          {/* Left: Identity & Bio */}
          <div className="flex flex-col gap-4 max-w-xl">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary inline-flex items-center justify-center font-headline text-[16px] leading-[24px] font-semibold shrink-0">
                KK
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-tight">
                  Krishna Kumar
                </span>
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                  Full-Stack &amp; Mobile App Developer
                </span>
              </div>
            </div>

            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              Building modern web and mobile applications with React, React
              Native, TypeScript, Node.js, Kotlin, and intelligent technologies.
            </p>
          </div>

          {/* Right: Social Links */}
          <div className="flex flex-col lg:items-end gap-4 shrink-0">
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/krishnakumarb-dev"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="w-11 h-11 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface inline-flex items-center justify-center transition-colors duration-150"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/krishna-kumar-b-b01278414/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface inline-flex items-center justify-center transition-colors duration-150"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.9 8.5H3.5V19.5H6.9V8.5ZM5.2 3.5C4.1 3.5 3.3 4.3 3.3 5.3C3.3 6.3 4.1 7.1 5.2 7.1C6.3 7.1 7.1 6.3 7.1 5.3C7.1 4.3 6.3 3.5 5.2 3.5ZM20.5 13.1C20.5 9.9 18.8 8.2 16.2 8.2C14.3 8.2 13.4 9.2 12.9 10V8.5H9.6V19.5H13V13.6C13 12 13.3 10.5 15.2 10.5C17 10.5 17.1 12.2 17.1 13.7V19.5H20.5V13.1Z" />
                </svg>
              </a>
              <a
                href="mailto:krishnakumarb.dev@gmail.com"
                title="Email"
                aria-label="Email"
                className="w-11 h-11 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface inline-flex items-center justify-center transition-colors duration-150"
              >
                <span
                  className="material-symbols-outlined text-[20px] leading-none"
                  aria-hidden="true"
                >
                  mail
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="pt-6 flex items-center justify-between gap-4">
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            &copy; {new Date().getFullYear()} Krishna Kumar. Designed &amp;
            Developed by Krishna Kumar.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
