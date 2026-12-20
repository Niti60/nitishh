import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { X } from "../_libs/lucide-react.mjs";
import { ArrowUpRight, ChevronDown, ExternalLink, Lock } from "../_libs/lucide-react4.mjs";
import { require_react_dom } from "../_libs/react-dom.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ProjectCard-Bs72gnzM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = require_react_dom();
function usePreviewAutoScroll(ref, { enabled, hoverDelay = 1e3, duration = 12e3, speed, resetOnLeave = true, onAutoScrollStart, onAutoScrollStop }) {
	const hoverTimerRef = (0, import_react.useRef)(null);
	const animationFrameRef = (0, import_react.useRef)(null);
	const isAutoScrollingRef = (0, import_react.useRef)(false);
	const stopAutoScroll = (0, import_react.useCallback)(() => {
		if (hoverTimerRef.current !== null) {
			window.clearTimeout(hoverTimerRef.current);
			hoverTimerRef.current = null;
		}
		if (animationFrameRef.current !== null) {
			window.cancelAnimationFrame(animationFrameRef.current);
			animationFrameRef.current = null;
		}
		if (isAutoScrollingRef.current) {
			isAutoScrollingRef.current = false;
			onAutoScrollStop?.();
		}
	}, [onAutoScrollStop]);
	const resetPreview = (0, import_react.useCallback)(() => {
		const element = ref.current;
		if (!element) return;
		element.scrollTop = 0;
		stopAutoScroll();
	}, [ref, stopAutoScroll]);
	const beginAutoScroll = (0, import_react.useCallback)(() => {
		const element = ref.current;
		if (!enabled || !element) return;
		const maxScroll = Math.max(0, element.scrollHeight - element.clientHeight);
		if (maxScroll <= 0) {
			isAutoScrollingRef.current = false;
			onAutoScrollStop?.();
			return;
		}
		const effectiveDuration = duration || maxScroll / (speed ?? 240) * 1e3;
		const boundedDuration = Math.min(Math.max(effectiveDuration, 8e3), 15e3);
		const startTop = element.scrollTop;
		const endTop = maxScroll;
		const startTime = performance.now();
		stopAutoScroll();
		isAutoScrollingRef.current = true;
		onAutoScrollStart?.();
		const tick = (timestamp) => {
			const progress = Math.min((timestamp - startTime) / boundedDuration, 1);
			const easedProgress = 1 - (1 - progress) ** 3;
			element.scrollTop = startTop + (endTop - startTop) * easedProgress;
			if (progress < 1) animationFrameRef.current = window.requestAnimationFrame(tick);
			else {
				animationFrameRef.current = null;
				isAutoScrollingRef.current = false;
				onAutoScrollStop?.();
			}
		};
		animationFrameRef.current = window.requestAnimationFrame(tick);
	}, [
		duration,
		enabled,
		onAutoScrollStart,
		onAutoScrollStop,
		ref,
		speed,
		stopAutoScroll
	]);
	(0, import_react.useEffect)(() => {
		const element = ref.current;
		if (!element) return;
		const handleScroll = () => {
			if (!isAutoScrollingRef.current) stopAutoScroll();
		};
		element.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			element.removeEventListener("scroll", handleScroll);
		};
	}, [ref, stopAutoScroll]);
	(0, import_react.useEffect)(() => {
		return () => {
			stopAutoScroll();
		};
	}, [stopAutoScroll]);
	const handlePointerEnter = (0, import_react.useCallback)((event) => {
		if (!enabled || event.pointerType === "touch" || event.pointerType === "pen") return;
		stopAutoScroll();
		hoverTimerRef.current = window.setTimeout(() => {
			beginAutoScroll();
		}, hoverDelay);
	}, [
		beginAutoScroll,
		enabled,
		hoverDelay,
		stopAutoScroll
	]);
	const handlePointerLeave = (0, import_react.useCallback)(() => {
		stopAutoScroll();
		if (resetOnLeave) resetPreview();
	}, [
		resetOnLeave,
		resetPreview,
		stopAutoScroll
	]);
	const handleManualInteraction = (0, import_react.useCallback)(() => {
		stopAutoScroll();
	}, [stopAutoScroll]);
	return {
		onPointerEnter: handlePointerEnter,
		onPointerLeave: handlePointerLeave,
		onPointerDown: handleManualInteraction,
		onTouchMove: handleManualInteraction,
		onWheel: handleManualInteraction,
		resetPreview,
		stopAutoScroll
	};
}
function useHoverEnabled() {
	const [canHover, setCanHover] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
		const update = () => setCanHover(mediaQuery.matches);
		update();
		mediaQuery.addEventListener("change", update);
		return () => mediaQuery.removeEventListener("change", update);
	}, []);
	return canHover;
}
function ProjectBrowserPreview({ project, onOpen, isModal = false, className = "", triggerRef }) {
	const [error, setError] = (0, import_react.useState)(false);
	const [isAutoScrolling, setIsAutoScrolling] = (0, import_react.useState)(false);
	const viewportRef = (0, import_react.useRef)(null);
	const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const hasHover = useHoverEnabled();
	const hasImage = Boolean(project.cover) && !error;
	const viewportClassName = isModal ? "project-modal__viewport" : "project-preview__viewport";
	const browserClassName = isModal ? "project-preview__window project-modal__browser" : "project-preview__window";
	const headerClassName = isModal ? "project-preview__header project-modal__browser-header" : "project-preview__header";
	const urlClassName = isModal ? "project-preview__url project-modal__url" : "project-preview__url";
	const { onPointerEnter, onPointerLeave, onPointerDown, onTouchMove, onWheel, resetPreview, stopAutoScroll } = usePreviewAutoScroll(viewportRef, {
		enabled: hasHover && !reducedMotion,
		hoverDelay: 1e3,
		duration: 12e3,
		resetOnLeave: true,
		onAutoScrollStart: () => setIsAutoScrolling(true),
		onAutoScrollStop: () => setIsAutoScrolling(false)
	});
	(0, import_react.useEffect)(() => {
		resetPreview();
	}, [project.cover, resetPreview]);
	const handleOpen = () => {
		stopAutoScroll();
		resetPreview();
		onOpen?.();
	};
	const preview = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: headerClassName,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "project-preview__dots",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
				]
			}), isModal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "project-modal__address-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "project-modal__lock",
					"aria-hidden": "true",
					children: "🔒"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: urlClassName,
					children: project.browserDomain
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: urlClassName,
				children: project.browserDomain
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: viewportRef,
			className: viewportClassName,
			"aria-hidden": !hasImage,
			onPointerEnter,
			onPointerLeave,
			onPointerDown,
			onTouchMove,
			onWheel,
			children: hasImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: project.cover,
				alt: `${project.name} full-stack web application interface screenshot`,
				width: 1280,
				height: 800,
				className: "project-preview__image",
				loading: "lazy",
				onError: () => setError(true)
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "project-preview__fallback",
				"aria-label": `${project.name} preview unavailable`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "project-preview__fallback-name",
					children: project.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "project-preview__fallback-note",
					children: "Screenshot coming"
				})]
			})
		}),
		!isModal && !isAutoScrolling ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "project-preview__hint",
			children: "Scroll to explore"
		}) : null
	] });
	if (isModal) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${browserClassName} ${className}`.trim(),
		children: preview
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref: triggerRef,
		type: "button",
		className: `project-preview project-preview--trigger ${className}`.trim(),
		"aria-label": `Open ${project.name} project preview`,
		onClick: handleOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: browserClassName,
			children: preview
		})
	});
}
function ProjectPreviewModal({ isOpen, onClose, projectName, projectCategory, projectUrl, imageSrc }) {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const closeButtonRef = (0, import_react.useRef)(null);
	const viewportRef = (0, import_react.useRef)(null);
	const [isAutoScrolling, setIsAutoScrolling] = (0, import_react.useState)(false);
	const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	(0, import_react.useEffect)(() => {
		setMounted(true);
	}, []);
	const { onPointerEnter, onPointerLeave, onPointerDown, onTouchMove, onWheel, resetPreview, stopAutoScroll } = usePreviewAutoScroll(viewportRef, {
		enabled: !reducedMotion,
		hoverDelay: 1e3,
		duration: 12e3,
		resetOnLeave: true,
		onAutoScrollStart: () => setIsAutoScrolling(true),
		onAutoScrollStop: () => setIsAutoScrolling(false)
	});
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const handleEscape = (event) => {
			if (event.key === "Escape") onClose();
		};
		const focusTimer = window.setTimeout(() => {
			closeButtonRef.current?.focus();
		}, 40);
		window.addEventListener("keydown", handleEscape);
		return () => {
			window.clearTimeout(focusTimer);
			window.removeEventListener("keydown", handleEscape);
			document.body.style.overflow = previousOverflow;
			stopAutoScroll();
			resetPreview();
		};
	}, [
		isOpen,
		onClose,
		resetPreview,
		stopAutoScroll
	]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
			resetPreview();
			stopAutoScroll();
		}
	}, [
		isOpen,
		resetPreview,
		stopAutoScroll
	]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
		const onChange = () => {
			if (!mediaQuery.matches) {
				resetPreview();
				stopAutoScroll();
			}
		};
		mediaQuery.addEventListener("change", onChange);
		return () => mediaQuery.removeEventListener("change", onChange);
	}, [
		isOpen,
		resetPreview,
		stopAutoScroll
	]);
	(0, import_react.useEffect)(() => {
		if (isOpen && viewportRef.current) viewportRef.current.scrollTop = 0;
	}, [isOpen, imageSrc]);
	if (!isOpen || !mounted) return null;
	const liveHref = projectUrl ? projectUrl.startsWith("http") ? projectUrl : `https://${projectUrl}` : "";
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "project-modal__backdrop",
		role: "presentation",
		"aria-hidden": !isOpen,
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "project-modal",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "project-preview-modal-title",
			onClick: (event) => event.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "project-modal__topbar",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "project-preview-modal-title",
								className: "project-modal__title",
								children: projectName
							}), projectCategory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "project-modal__category",
								children: projectCategory
							}) : null]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 flex-shrink-0",
						children: [liveHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: liveHref,
							target: "_blank",
							rel: "noreferrer",
							className: "project-modal__visit-link",
							"aria-label": `Visit live website for ${projectName}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live Site" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								className: "size-3.5",
								"aria-hidden": "true"
							})]
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							ref: closeButtonRef,
							type: "button",
							className: "project-modal__close",
							"aria-label": `Close ${projectName} preview`,
							onClick: onClose,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								"aria-hidden": "true"
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "project-modal__browser",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-preview__header project-modal__browser-header",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "project-preview__dots",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "project-modal__address-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "size-3 text-muted-foreground opacity-80",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "project-preview__url project-modal__url",
								children: projectUrl
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: viewportRef,
						className: "project-modal__viewport",
						tabIndex: 0,
						"aria-label": `${projectName} expanded project preview. Scroll to explore.`,
						onPointerEnter,
						onPointerLeave,
						onPointerDown,
						onTouchMove,
						onWheel,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: imageSrc,
							alt: `${projectName} application workflow and interface screenshot`,
							width: 1280,
							height: 800,
							className: "project-preview__image",
							draggable: false,
							onDragStart: (e) => e.preventDefault()
						})
					})]
				}),
				!isAutoScrolling ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sr-only",
					children: "Scroll to explore"
				}) : null
			]
		})
	}), document.body);
}
function Ext({ href, children }) {
	if (!href) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		className: "text-link",
		target: "_blank",
		rel: "noreferrer",
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
			"aria-hidden": true,
			className: "size-3.5"
		})]
	});
}
function ProjectCover({ project }) {
	const [isExpanded, setIsExpanded] = (0, import_react.useState)(false);
	const triggerRef = (0, import_react.useRef)(null);
	if (!project.cover) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "project-cover bg-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid h-full place-items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-serif text-4xl",
					children: project.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground",
					children: "Screenshot coming"
				})]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectBrowserPreview, {
		project,
		onOpen: () => setIsExpanded(true),
		className: "project-cover",
		triggerRef
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectPreviewModal, {
		isOpen: isExpanded,
		onClose: () => {
			setIsExpanded(false);
			triggerRef.current?.focus();
		},
		projectName: project.name,
		projectCategory: project.category,
		projectUrl: project.browserDomain,
		imageSrc: project.cover
	})] });
}
function ProjectCard({ project, index, enhance = true }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const n = String(index + 1).padStart(2, "0");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `project grid gap-8 lg:grid-cols-12${enhance ? " reveal" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCover, { project })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xs text-muted-foreground",
						children: [
							n,
							" · selected",
							project.status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 rounded-full border px-2 py-0.5 text-accent-strong",
								children: project.status
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 text-3xl font-semibold tracking-tight",
						children: project.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 leading-relaxed text-muted-foreground",
						children: project.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground",
						children: project.tech.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t }, t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-center gap-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "text-link",
								"aria-expanded": open,
								"aria-controls": `${project.id}-details`,
								onClick: () => setOpen((v) => !v),
								children: [open ? "Hide details" : "Case study", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									"aria-hidden": true,
									className: `size-3.5 transition-transform ${open ? "rotate-180" : ""}`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
								href: project.live ?? "",
								children: "Live demo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
								href: project.github ?? "",
								children: "GitHub"
							})
						]
					})
				]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: `${project.id}-details`,
				className: "case-panel grid gap-8 border-t pt-8 md:grid-cols-3 lg:col-span-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "Overview"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed",
						children: project.summary
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "Technical implementation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-3 text-sm leading-relaxed",
						children: project.details.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: d }, d))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "Key functionality"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-2 text-sm",
						children: project.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border-b pb-2",
							children: f
						}, f))
					})] })
				]
			}) : null
		]
	});
}
//#endregion
export { ProjectCard };
