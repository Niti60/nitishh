import { require_jsx_runtime } from "../_libs/react2.mjs";
import { Link } from "../_libs/@tanstack/react-router+[4...].mjs";
import { SiteFooter, SiteNav } from "./SiteNav-B7aYr7cB.mjs";
import { PROJECTS } from "./projects-B1oqtzJh.mjs";
import { SELECTED } from "./work-5jsz6muH.mjs";
import { ProjectCard } from "./ProjectCard-Bs72gnzM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work-DP8QLzIa.js
var import_jsx_runtime = require_jsx_runtime();
function WorkPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "page-shell py-10 md:py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Breadcrumb",
						className: "mb-8 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "text-link",
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "/"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								"aria-current": "page",
								children: "Work"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent-strong",
								children: "Engineering Portfolio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-6 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] tracking-[-0.03em]",
								children: "Production software and engineering projects."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground",
								children: "A breakdown of full-stack web applications, backend APIs, and AI integrations I've built — covering the problem solved, technical implementation, and core features."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground",
								children: [
									SELECTED.length,
									" featured projects · ",
									PROJECTS.length,
									" active in portfolio"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-16 space-y-20 border-t pt-14",
						children: SELECTED.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
							project,
							index,
							enhance: false
						}, project.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-20 border-t pt-10",
						"aria-label": "Future project areas",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground",
							children: "Upcoming Areas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-5 grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border border-dashed border-border px-4 py-5 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "SaaS Tools"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs",
										children: "Self-contained productivity and developer utilities."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border border-dashed border-border px-4 py-5 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "AI Workflows"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs",
										children: "Autonomous routing pipelines with LangGraph and FastAPI."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border border-dashed border-border px-4 py-5 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Systems Architecture"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs",
										children: "Experiments in database indexing, caching, and rate limiting."
									})]
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { WorkPage as component };
