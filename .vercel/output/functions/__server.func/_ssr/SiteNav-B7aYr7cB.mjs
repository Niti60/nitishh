import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { Menu, Moon, Sun, X } from "../_libs/lucide-react.mjs";
import { LINKS, NAV_ITEMS, SECTION_IDS, SITE, consumePendingSection, scrollToSection, storePendingSection, useTheme } from "./site-DD236sN0.mjs";
import { Link, useRouterState } from "../_libs/@tanstack/react-router+[4...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteNav-B7aYr7cB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Ext$1({ href, children, className = "text-link" }) {
	if (!href) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className,
		...href.startsWith("http") || href.endsWith(".pdf") ? {
			target: "_blank",
			rel: "noreferrer"
		} : {},
		children
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "page-shell flex flex-col gap-4 border-t py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["© 2026 ", SITE.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 font-mono text-xs",
			children: [SITE.role, " · New Delhi, India"]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext$1, {
					href: LINKS.social.github,
					children: "GitHub"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext$1, {
					href: LINKS.social.linkedin,
					children: "LinkedIn"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "text-link",
					children: "Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext$1, {
					href: LINKS.resume,
					children: "Resume"
				})
			]
		})]
	});
}
function useActiveSection(enabled = true) {
	const [active, setActive] = (0, import_react.useState)("top");
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		let frame = 0;
		const update = () => {
			frame = 0;
			const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter((el) => Boolean(el));
			if (!sections.length) return;
			const scrollY = window.scrollY;
			const viewportBottom = scrollY + window.innerHeight;
			const docHeight = document.documentElement.scrollHeight;
			if (scrollY < 48) {
				setActive("top");
				return;
			}
			if (viewportBottom >= docHeight - 48) {
				const lastSection = sections.at(-1);
				if (lastSection) setActive(lastSection.id);
				return;
			}
			const probe = scrollY + 72 + Math.min(120, window.innerHeight * .18);
			let current = "top";
			for (const section of sections) if (section.offsetTop <= probe) current = section.id;
			setActive(current);
		};
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			if (frame) window.cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [enabled]);
	return active;
}
function ThemeToggle({ className = "" }) {
	const { resolvedTheme, toggleTheme, mounted } = useTheme();
	const label = mounted ? resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode" : "Switch to dark mode";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: `theme-toggle-btn ${className}`.trim(),
		"aria-label": label,
		title: label,
		onClick: toggleTheme,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
			className: "theme-icon--sun size-3.5",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
			className: "theme-icon--moon size-3.5",
			"aria-hidden": "true"
		})]
	});
}
function Ext({ href, children, className = "text-link" }) {
	if (!href) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className,
		target: "_blank",
		rel: "noreferrer",
		children
	});
}
function SiteNav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isHome = pathname === "/";
	const isWorkPage = pathname === "/work";
	const activeSection = useActiveSection(isHome);
	(0, import_react.useEffect)(() => {
		if (!isHome) return;
		const pending = consumePendingSection();
		if (!pending) return;
		const run = () => scrollToSection(pending, "smooth");
		const t1 = window.setTimeout(run, 50);
		const t2 = window.setTimeout(run, 220);
		return () => {
			window.clearTimeout(t1);
			window.clearTimeout(t2);
		};
	}, [isHome, pathname]);
	const isItemActive = (item) => {
		if (isWorkPage) return item.id === "work-page";
		if (!isHome) return false;
		if (item.id === "work-page") return activeSection === "work";
		return activeSection === item.section;
	};
	const onHomeSection = (section) => {
		setOpen(false);
		if (isHome) {
			scrollToSection(section);
			return;
		}
		storePendingSection(section);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "site-nav",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "page-shell flex h-16 items-center justify-between gap-6",
			"aria-label": "Primary navigation",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "wordmark",
					onClick: () => {
						setOpen(false);
						if (isHome) scrollToSection("top");
						else storePendingSection("top");
					},
					children: SITE.short
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden items-center gap-5 md:flex",
					children: [
						NAV_ITEMS.map((item) => {
							const active = isItemActive(item);
							const className = `nav-link ${active ? "active" : ""}`;
							if (item.id === "work-page") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/work",
								className,
								"aria-current": active ? "page" : void 0,
								onClick: () => setOpen(false),
								children: item.label
							}, item.id);
							if (!isHome && item.section) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className,
								"aria-current": active ? "true" : void 0,
								onClick: () => onHomeSection(item.section),
								children: item.label
							}, item.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className,
								"aria-current": active ? "true" : void 0,
								onClick: () => item.section && onHomeSection(item.section),
								children: item.label
							}, item.id);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-4 w-px bg-border",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
							href: LINKS.resume,
							className: "nav-link inline-flex items-center gap-1 text-foreground!",
							children: "Resume"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "icon-btn",
						"aria-label": open ? "Close menu" : "Open menu",
						"aria-expanded": open,
						onClick: () => setOpen(!open),
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
					})]
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t bg-background md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "page-shell grid py-4",
				children: [NAV_ITEMS.map((item) => {
					const active = isItemActive(item);
					const className = `block w-full border-b py-3 text-left text-sm ${active ? "text-foreground" : "text-muted-foreground"}`;
					if (item.id === "work-page") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/work",
						className,
						"aria-current": active ? "page" : void 0,
						onClick: () => setOpen(false),
						children: item.label
					}) }, item.id);
					if (!isHome && item.section) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className,
						"aria-current": active ? "true" : void 0,
						onClick: () => onHomeSection(item.section),
						children: item.label
					}) }, item.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className,
						"aria-current": active ? "true" : void 0,
						onClick: () => item.section && onHomeSection(item.section),
						children: item.label
					}) }, item.id);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "flex gap-5 pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
						href: LINKS.resume,
						children: "Resume"
					})
				})]
			})
		})]
	});
}
//#endregion
export { SiteFooter, SiteNav };
