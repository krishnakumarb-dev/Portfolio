import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

function formatLocalTime24(date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

const DIGIT_TRANSITION = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1],
};

function OdometerDigit({ digit, shouldReduceMotion }) {
  return (
    <span className="relative inline-flex items-center justify-center w-[1ch] h-[1.4em] overflow-hidden align-middle">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={shouldReduceMotion ? false : { y: "45%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={
            shouldReduceMotion ? { opacity: 0 } : { y: "-45%", opacity: 0 }
          }
          transition={shouldReduceMotion ? { duration: 0.01 } : DIGIT_TRANSITION}
          className="absolute inset-0 inline-flex items-center justify-center"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function OdometerClock() {
  const shouldReduceMotion = useReducedMotion();
  const [timeStr, setTimeStr] = useState(() => formatLocalTime24(new Date()));

  useEffect(() => {
    let timeoutId = null;

    const scheduleNextTick = () => {
      const now = Date.now();
      const delay = 1000 - (now % 1000) + 12;
      timeoutId = setTimeout(() => {
        setTimeStr(formatLocalTime24(new Date()));
        scheduleNextTick();
      }, delay);
    };

    const syncImmediately = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      setTimeStr(formatLocalTime24(new Date()));
      scheduleNextTick();
    };

    scheduleNextTick();
    document.addEventListener("visibilitychange", syncImmediately);
    window.addEventListener("focus", syncImmediately);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", syncImmediately);
      window.removeEventListener("focus", syncImmediately);
    };
  }, []);

  return (
    <time
      dateTime={timeStr}
      aria-label={`Local time ${timeStr}`}
      className="font-label text-[12px] sm:text-[14px] leading-none font-medium tracking-[0.04em] text-light-on-surface dark:text-dark-on-surface tabular-nums inline-flex items-center select-none shrink-0"
    >
      <span className="inline-flex items-center" aria-hidden="true">
        {timeStr.split("").map((char, index) =>
          char === ":" ? (
            <span
              key={`sep-${index}`}
              className="inline-flex items-center justify-center w-[0.55ch] h-[1.25em] opacity-80"
            >
              :
            </span>
          ) : (
            <OdometerDigit
              key={`slot-${index}`}
              digit={char}
              shouldReduceMotion={shouldReduceMotion}
            />
          )
        )}
      </span>
    </time>
  );
}

export default OdometerClock;
