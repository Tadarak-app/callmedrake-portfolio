"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { idrakCalligraphyPath } from "@/components/drake-idrak-path";

type NoteId = "idrak" | "mehmed" | "oruc" | "khizr";

type TooltipPosition = {
  left: number;
  top: number;
  visible: boolean;
};

const historicalNotes: Record<NoteId, string> = {
  idrak: "Arabic (إدراك): Deep strategic perception, discernment, and divinely guided foresight.",
  mehmed:
    "1453 · Conqueror of Islambol (Constantinople) at age 21, fulfilling the Prophetic Hadith recorded in Ar-Risalah (Vol. 31, p. 287).",
  oruc:
    "c. 1474–1518 · Rescued over 70,000 Andalusian Muslim refugees from Spain to North Africa, earning the title 'Baba' (Father).",
  khizr:
    "c. 1478–1546 · Hayreddin Barbarossa, Grand Admiral who defeated the Holy League at the Battle of Preveza (1538).",
};

const tooltipLabels: Record<NoteId, string> = {
  idrak: "Idrak (إدراك)",
  mehmed: "Great Mehmed Fatih Khan",
  oruc: "Baba Oruç",
  khizr: "Khizr Reis",
};

const historicalNoteOrder: NoteId[] = ["idrak", "mehmed", "oruc", "khizr"];

export function DrakeStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const astrolabeRef = useRef<SVGSVGElement>(null);
  const quoteLineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const storyCopyRef = useRef<HTMLParagraphElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef(new Map<NoteId, HTMLButtonElement>());
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeNote, setActiveNote] = useState<NoteId | null>(null);
  const [inView, setInView] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition>({
    left: 12,
    top: 12,
    visible: false,
  });

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeTooltip = useCallback(() => {
    clearCloseTimer();
    setActiveNote(null);
    setTooltipPosition((current) => ({ ...current, visible: false }));
  }, [clearCloseTimer]);

  const positionTooltip = useCallback(() => {
    if (!activeNote || typeof window === "undefined") return;

    const trigger = triggerRefs.current.get(activeNote);
    const card = tooltipRef.current;
    if (!trigger || !card) return;

    const anchor = trigger.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const cardWidth = cardRect.width || Math.min(340, window.innerWidth - 24);
    const cardHeight = cardRect.height || 120;
    const gutter = 12;
    const left = Math.max(
      gutter,
      Math.min(
        anchor.left + anchor.width / 2 - cardWidth / 2,
        window.innerWidth - cardWidth - gutter,
      ),
    );
    const below = anchor.bottom + 12;
    const top =
      below + cardHeight <= window.innerHeight - gutter
        ? below
        : Math.max(gutter, anchor.top - cardHeight - 12);

    setTooltipPosition({ left, top, visible: true });
  }, [activeNote]);

  const openTooltip = useCallback(
    (note: NoteId) => {
      clearCloseTimer();
      setActiveNote(note);
      setTooltipPosition((current) => ({ ...current, visible: false }));
    },
    [clearCloseTimer],
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      const keyboardFocusIsOnTrigger = [...triggerRefs.current.values()].some(
        (trigger) => trigger === document.activeElement,
      );
      const pointerIsOnTooltip = tooltipRef.current?.matches(":hover") ?? false;
      if (!keyboardFocusIsOnTrigger && !pointerIsOnTooltip) closeTooltip();
    }, 140);
  }, [clearCloseTimer, closeTooltip]);

  useEffect(() => {
    setPortalReady(true);

    const section = sectionRef.current;
    if (!section) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const easeBetween = (value: number, start: number, end: number) => {
      const progress = clamp((value - start) / (end - start));
      return progress * progress * (3 - 2 * progress);
    };
    const updateScrollMotion = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = section.getBoundingClientRect();
        const scrollRange = Math.max(1, window.innerHeight + rect.height);
        const progress = clamp((window.innerHeight - rect.top) / scrollRange);
        const quoteOne = easeBetween(progress, 0.01, 0.23);
        const quoteTwo = easeBetween(progress, 0.05, 0.28);
        const body = easeBetween(progress, 0.12, 0.34);

        if (astrolabeRef.current) {
          const angle = -9 + progress * 150;
          astrolabeRef.current.style.transform = `translateY(-50%) rotate(${angle.toFixed(2)}deg)`;
        }

        const firstLine = quoteLineRefs.current[0];
        const secondLine = quoteLineRefs.current[1];
        if (firstLine) {
          firstLine.style.opacity = String(quoteOne);
          firstLine.style.transform = `translateX(${(-24 * (1 - quoteOne)).toFixed(2)}px)`;
        }
        if (secondLine) {
          secondLine.style.opacity = String(quoteTwo);
          secondLine.style.transform = `translateX(${(24 * (1 - quoteTwo)).toFixed(2)}px)`;
        }
        if (storyCopyRef.current) {
          storyCopyRef.current.style.opacity = String(body);
          storyCopyRef.current.style.transform = `translateY(${(14 * (1 - body)).toFixed(2)}px)`;
        }
      });
    };

    window.addEventListener("scroll", updateScrollMotion, { passive: true });
    window.addEventListener("resize", updateScrollMotion, { passive: true });
    updateScrollMotion();

    return () => {
      window.removeEventListener("scroll", updateScrollMotion);
      window.removeEventListener("resize", updateScrollMotion);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    if (!activeNote) return;
    positionTooltip();
    const frame = window.requestAnimationFrame(positionTooltip);
    return () => window.cancelAnimationFrame(frame);
  }, [activeNote, positionTooltip]);

  useEffect(() => {
    if (!activeNote) return;

    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        tooltipRef.current?.contains(target) ||
        target.closest("[data-drake-trigger]")
      ) {
        return;
      }
      closeTooltip();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeTooltip();
    };
    const onScroll = () => closeTooltip();

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", positionTooltip);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", positionTooltip);
    };
  }, [activeNote, closeTooltip, positionTooltip]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const handleTouchOrClick = (event: MouseEvent<HTMLButtonElement>, note: NoteId) => {
    const touchViewport =
      window.matchMedia("(hover: none), (pointer: coarse)").matches &&
      event.detail > 0;
    if (touchViewport) {
      setActiveNote((current) => (current === note ? null : note));
      setTooltipPosition((current) => ({ ...current, visible: false }));
      return;
    }
    openTooltip(note);
  };

  const setTrigger = (note: NoteId) => (node: HTMLButtonElement | null) => {
    if (node) triggerRefs.current.set(note, node);
    else triggerRefs.current.delete(note);
  };

  const historyTrigger = (note: NoteId, visibleLabel = tooltipLabels[note]) => (
    <button
      className="drake-history-trigger"
      type="button"
      ref={setTrigger(note)}
      data-drake-trigger
      aria-label={`${tooltipLabels[note]} — show historical note`}
      aria-describedby={activeNote === note ? "drake-history-tooltip" : undefined}
      aria-expanded={activeNote === note}
      aria-haspopup="true"
      onPointerEnter={(event: ReactPointerEvent<HTMLButtonElement>) => {
        if (event.pointerType === "mouse") openTooltip(note);
      }}
      onMouseLeave={scheduleClose}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) openTooltip(note);
      }}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Element && next.closest("[data-drake-trigger]")) return;
        scheduleClose();
      }}
      onClick={(event) => handleTouchOrClick(event, note)}
    >
      {visibleLabel}
    </button>
  );

  return (
    <section
      ref={sectionRef}
      id="drake-story"
      className={`drake-story${inView ? " is-in-view" : ""}`}
      aria-labelledby="drake-story-label"
    >
      <svg
        ref={astrolabeRef}
        className="drake-astrolabe"
        viewBox="0 0 240 240"
        focusable="false"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="103" />
        <circle cx="120" cy="120" r="88" />
        <circle cx="120" cy="120" r="67" />
        <circle cx="120" cy="120" r="49" />
        <circle cx="120" cy="120" r="12" />
        <g className="drake-astrolabe-ticks">
          {Array.from({ length: 48 }, (_, index) => (
            <line
              key={index}
              x1="120"
              y1={index % 4 === 0 ? "13" : "23"}
              x2="120"
              y2={index % 4 === 0 ? "35" : "29"}
              transform={`rotate(${index * 7.5} 120 120)`}
            />
          ))}
        </g>
        <g className="drake-astrolabe-crosshair">
          <line x1="120" y1="30" x2="120" y2="210" />
          <line x1="30" y1="120" x2="210" y2="120" />
          <line x1="56" y1="56" x2="184" y2="184" />
          <line x1="184" y1="56" x2="56" y2="184" />
        </g>
        <path d="M120 37 129 111 203 120 129 129 120 203 111 129 37 120 111 111Z" />
        <path d="M120 68 125 115 172 120 125 125 120 172 115 125 68 120 115 115Z" />
        <circle className="drake-astrolabe-center" cx="120" cy="120" r="4" />
      </svg>

      <svg
        className="drake-calligraphy"
        viewBox="0 -114 778 405"
        focusable="false"
        aria-hidden="true"
      >
        <path pathLength="1000" d={idrakCalligraphyPath} />
      </svg>

      <div className="drake-story-content">
        <p className="eyebrow" id="drake-story-label">
          THE NAME · DRAKE
        </p>
        <h2 aria-label="“In order to see the boundaries of probability, we must attempt the impossible.”">
          <span ref={(node) => { quoteLineRefs.current[0] = node; }} className="drake-quote-line" aria-hidden="true">
            “In order to see the boundaries of probability,
          </span>
          <span ref={(node) => { quoteLineRefs.current[1] = node; }} className="drake-quote-line" aria-hidden="true">
            we must attempt the impossible.”
          </span>
        </h2>
        <blockquote>
          <p ref={storyCopyRef} className="drake-story-copy">
            <span>“Rooted in Arabic </span>
            {historyTrigger("idrak", "Idrak (إدراك")}
            <span>
              {" "}- divine insight) and the heraldic Romanian ‘dragon’ of
              protection, ‘Drake’ honors my love to Islam and its legends: the{" "}
            </span>
            {historyTrigger("mehmed")}
            <span>
              , conqueror of Islambol who fulfilled the prophecy (Ar-Risalah,
              Vol. 31, p. 287);{" "}
            </span>
            {historyTrigger("oruc")}
            <span>, shield of Andalusian Muslims; and </span>
            {historyTrigger("khizr")}
            <span>, victor of Preveza.”</span>
          </p>
        </blockquote>
        <details className="drake-story-text-index" id="historical-note-index">
          <summary>Read the historical notes as text</summary>
          <ol>{historicalNoteOrder.map((note) => <li key={note}><h3>{tooltipLabels[note]}</h3><p>{historicalNotes[note]}</p></li>)}</ol>
        </details>
      </div>

      {portalReady && activeNote &&
        createPortal(
          <div
            ref={tooltipRef}
            id="drake-history-tooltip"
            className="drake-history-tooltip"
            role="tooltip"
            style={{
              left: tooltipPosition.left,
              top: tooltipPosition.top,
              visibility: tooltipPosition.visible ? "visible" : "hidden",
            }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
          >
            <span className="drake-tooltip-kicker">HISTORICAL NOTE</span>
            <span className="drake-tooltip-copy">{historicalNotes[activeNote]}</span>
          </div>,
          document.body,
        )}
    </section>
  );
}
