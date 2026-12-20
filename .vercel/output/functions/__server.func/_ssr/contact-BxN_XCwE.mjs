import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowLeft } from "../_libs/lucide-react2.mjs";
import { ContactSection, useReveal } from "./useReveal-DWdGJa8a.mjs";
import { Link } from "../_libs/@tanstack/react-router+[4...].mjs";
import { SiteFooter, SiteNav } from "./SiteNav-B7aYr7cB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BxN_XCwE.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	useReveal();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "page-shell py-10 md:py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Breadcrumb",
					className: "mb-8 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "text-link inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								"aria-hidden": true,
								className: "size-3"
							}), " Home"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground",
							"aria-current": "page",
							children: "Contact"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactSection, { standalone: true })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { ContactPage as component };
