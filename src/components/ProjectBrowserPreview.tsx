import { Maximize2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { usePreviewAutoScroll, usePreviewScrollCapabilities } from "../hooks/usePreviewAutoScroll";
import type { Project } from "../lib/projects";

type ProjectBrowserPreviewProps = {
  project: Pick<Project, "name" | "cover" | "browserDomain">;
  onOpen?: () => void;
  isModal?: boolean;
  className?: string;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
};

export function ProjectBrowserPreview({
  project,
  onOpen,
  isModal = false,
  className = "",
  triggerRef,
}: ProjectBrowserPreviewProps) {
  const [error, setError] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointerDownRef = useRef<{
    x: number;
    y: number;
    scrollTop: number;
    isScrollbar: boolean;
  } | null>(null);

  const { canHover, reducedMotion } = usePreviewScrollCapabilities();
  const hasImage = Boolean(project.cover) && !error;

  const viewportClassName = isModal ? "project-modal__viewport" : "project-preview__viewport";
  const browserClassName = isModal
    ? "project-preview__window project-modal__browser"
    : "project-preview__window";
  const headerClassName = isModal
    ? "project-preview__header project-modal__browser-header"
    : "project-preview__header";
  const urlClassName = isModal ? "project-preview__url project-modal__url" : "project-preview__url";

  const {
    onPointerEnter,
    onPointerLeave,
    onPointerDown: onAutoScrollPointerDown,
    onWheel: onAutoScrollWheel,
    onKeyDown,
    resetPreview,
    stopAutoScroll,
  } = usePreviewAutoScroll(viewportRef, {
    enabled: hasImage && canHover && !reducedMotion,
    hoverDelay: 950,
    speed: 175,
    onAutoScrollStart: () => setIsAutoScrolling(true),
    onAutoScrollStop: () => setIsAutoScrolling(false),
  });

  useEffect(() => {
    setError(false);
    setHasInteracted(false);
    resetPreview();
  }, [project.cover, resetPreview]);

  const handleOpen = useCallback(() => {
    stopAutoScroll();
    onOpen?.();
  }, [onOpen, stopAutoScroll]);

  const handleViewportPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      onAutoScrollPointerDown?.(event);

      const viewport = viewportRef.current;
      if (viewport) {
        const rect = viewport.getBoundingClientRect();
        const scrollbarWidth = viewport.offsetWidth - viewport.clientWidth;
        const isScrollbar = scrollbarWidth > 0 && event.clientX >= rect.left + viewport.clientWidth;

        pointerDownRef.current = {
          x: event.clientX,
          y: event.clientY,
          scrollTop: viewport.scrollTop,
          isScrollbar,
        };
      }
    },
    [onAutoScrollPointerDown],
  );

  const handleViewportClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (isModal || !hasImage || !onOpen) return;

      const down = pointerDownRef.current;
      pointerDownRef.current = null;
      const viewport = viewportRef.current;

      if (down && viewport) {
        if (down.isScrollbar) return;
        const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
        const scrolled = Math.abs(viewport.scrollTop - down.scrollTop);
        if (moved > 6 || scrolled > 3) {
          setHasInteracted(true);
          return;
        }
      }

      handleOpen();
    },
    [handleOpen, hasImage, isModal, onOpen],
  );

  const handleWheel = useCallback(() => {
    onAutoScrollWheel?.();
    setHasInteracted((prev) => (prev ? prev : true));
  }, [onAutoScrollWheel]);

  const preview = (
    <>
      <div className={headerClassName}>
        <div className="project-preview__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {isModal ? (
          <div className="project-modal__address-wrap">
            <span className={urlClassName}>{project.browserDomain}</span>
          </div>
        ) : (
          <span className={urlClassName}>{project.browserDomain}</span>
        )}
        {!isModal && hasImage && onOpen ? (
          <button
            ref={triggerRef}
            type="button"
            className="project-preview__expand"
            aria-label={`Expand ${project.name} preview`}
            title={`Expand ${project.name} preview`}
            onClick={handleOpen}
          >
            <Maximize2 className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div
        ref={viewportRef}
        className={`${viewportClassName}${!isModal && hasImage ? " project-preview__viewport--interactive" : ""}`}
        aria-label={hasImage ? `${project.name} scrollable preview` : undefined}
        aria-hidden={!hasImage}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={!isModal && hasImage ? handleViewportPointerDown : onAutoScrollPointerDown}
        onWheel={onAutoScrollWheel ? handleWheel : undefined}
        onKeyDown={onKeyDown}
        onClick={!isModal && hasImage ? handleViewportClick : undefined}
      >
        {hasImage ? (
          <img
            src={project.cover}
            alt={`${project.name} long-form project screenshot`}
            className="project-preview__image"
            loading="lazy"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onError={() => setError(true)}
          />
        ) : (
          <span
            className="project-preview__fallback"
            aria-label={`${project.name} preview unavailable`}
          >
            <span className="project-preview__fallback-name">{project.name}</span>
            <span className="project-preview__fallback-note">Screenshot coming</span>
          </span>
        )}
      </div>

      {!isModal && hasImage && !isAutoScrolling && !hasInteracted ? (
        <span className="project-preview__hint" aria-hidden="true">
          Scroll to explore
        </span>
      ) : null}
    </>
  );

  if (isModal) {
    return <div className={`${browserClassName} ${className}`.trim()}>{preview}</div>;
  }

  return (
    <div className={`project-preview ${className}`.trim()}>
      <div className={browserClassName}>{preview}</div>
    </div>
  );
}
