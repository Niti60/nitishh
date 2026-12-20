import { ExternalLink, Lock, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { usePreviewAutoScroll, usePreviewScrollCapabilities } from "../hooks/usePreviewAutoScroll";
import { calculateScrollProgress } from "../lib/scroll-progress";

type ProjectPreviewModalProps = {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  projectCategory: string;
  projectUrl: string;
  imageSrc: string;
};

type ProjectPreviewDialogProps = Omit<ProjectPreviewModalProps, "isOpen"> & {
  isClosing: boolean;
  canHover: boolean;
  reducedMotion: boolean;
};

const CLOSE_TRANSITION_MS = 170;

function ProjectPreviewDialog({
  onClose,
  projectName,
  projectCategory,
  projectUrl,
  imageSrc,
  isClosing,
  canHover,
  reducedMotion,
}: ProjectPreviewDialogProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isClosingRef = useRef(isClosing);
  isClosingRef.current = isClosing;

  const {
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onWheel,
    onKeyDown,
    resetPreview,
    stopAutoScroll,
  } = usePreviewAutoScroll(viewportRef, {
    enabled: !isClosing && canHover && !reducedMotion,
    active: true,
    hoverDelay: 1000,
    speed: 190,
  });

  const syncScrollFeedback = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const pct = calculateScrollProgress(
      viewport.scrollTop,
      viewport.scrollHeight,
      viewport.clientHeight,
    );

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
    }
    if (progressTextRef.current) {
      progressTextRef.current.textContent = `${Math.round(pct)}%`;
    }
  }, []);

  // Body scroll lock, Escape handling, initial focus, and Tab focus trapping
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isClosingRef.current) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      stopAutoScroll();
    };
  }, [stopAutoScroll]);

  // Reset only when switching to a different screenshot source
  useEffect(() => {
    resetPreview();
    syncScrollFeedback();
  }, [imageSrc, resetPreview, syncScrollFeedback]);

  // Subtle scroll progress feedback throttled via requestAnimationFrame (zero React re-renders)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let rafId: number | null = null;
    let isTicking = false;

    const handleUpdate = () => {
      if (!isTicking) {
        isTicking = true;
        rafId = window.requestAnimationFrame(() => {
          isTicking = false;
          syncScrollFeedback();
        });
      }
    };

    syncScrollFeedback();
    viewport.addEventListener("scroll", handleUpdate, { passive: true });
    window.addEventListener("resize", handleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    const img = viewport.querySelector("img");
    if (typeof ResizeObserver !== "undefined" && img) {
      resizeObserver = new ResizeObserver(handleUpdate);
      resizeObserver.observe(viewport);
      resizeObserver.observe(img);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      viewport.removeEventListener("scroll", handleUpdate);
      window.removeEventListener("resize", handleUpdate);
      resizeObserver?.disconnect();
    };
  }, [syncScrollFeedback]);

  const liveHref = projectUrl
    ? projectUrl.startsWith("http")
      ? projectUrl
      : `https://${projectUrl}`
    : "";

  const visibleCategory =
    projectCategory && projectCategory.trim().toLowerCase() !== "selected" ? projectCategory : null;

  const stateAttr = isClosing ? "closing" : "open";

  return (
    <div
      className="project-modal__backdrop"
      data-state={stateAttr}
      role="presentation"
      onClick={() => {
        if (!isClosingRef.current) onCloseRef.current();
      }}
    >
      <div
        ref={dialogRef}
        className="project-modal"
        data-state={stateAttr}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-preview-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal__topbar">
          <div className="project-modal__heading-group">
            <h2 id="project-preview-modal-title" className="project-modal__title">
              {projectName}
            </h2>
            {visibleCategory ? (
              <span className="project-modal__category">{visibleCategory}</span>
            ) : null}
          </div>

          <div className="project-modal__actions">
            {liveHref ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noreferrer"
                className="project-modal__visit-link"
                aria-label={`Visit live website for ${projectName}`}
              >
                <span>Live Site</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <button
              ref={closeButtonRef}
              type="button"
              className="project-modal__close"
              aria-label={`Close ${projectName} preview`}
              onClick={() => {
                if (!isClosingRef.current) onCloseRef.current();
              }}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="project-modal__browser">
          <div className="project-preview__header project-modal__browser-header">
            <div className="project-preview__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="project-modal__address-wrap">
              <Lock className="size-3 shrink-0 opacity-70" aria-hidden="true" />
              <span className="project-preview__url project-modal__url">{projectUrl}</span>
            </div>
            <span ref={progressTextRef} className="project-modal__scroll-pct" aria-hidden="true">
              0%
            </span>
            <div ref={progressBarRef} className="project-modal__progress-bar" aria-hidden="true" />
          </div>

          <div
            ref={viewportRef}
            className="project-modal__viewport"
            tabIndex={0}
            aria-label={`${projectName} expanded project preview. Scroll to explore.`}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            onPointerDown={onPointerDown}
            onWheel={onWheel}
            onKeyDown={onKeyDown}
          >
            <img
              src={imageSrc}
              alt={`${projectName} application workflow and interface screenshot`}
              className="project-modal__image"
              decoding="async"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onLoad={syncScrollFeedback}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreviewModal({
  isOpen,
  onClose,
  projectName,
  projectCategory,
  projectUrl,
  imageSrc,
}: ProjectPreviewModalProps) {
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const { canHover, reducedMotion } = usePreviewScrollCapabilities();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsClosing(false);
      return;
    }

    if (!shouldRender) return;

    if (reducedMotion) {
      setShouldRender(false);
      setIsClosing(false);
      return;
    }

    setIsClosing(true);
    const timer = window.setTimeout(() => {
      setShouldRender(false);
      setIsClosing(false);
    }, CLOSE_TRANSITION_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen, reducedMotion, shouldRender]);

  if (!shouldRender || !mounted) return null;

  return createPortal(
    <ProjectPreviewDialog
      onClose={onClose}
      projectName={projectName}
      projectCategory={projectCategory}
      projectUrl={projectUrl}
      imageSrc={imageSrc}
      isClosing={isClosing}
      canHover={canHover}
      reducedMotion={reducedMotion}
    />,
    document.body,
  );
}
