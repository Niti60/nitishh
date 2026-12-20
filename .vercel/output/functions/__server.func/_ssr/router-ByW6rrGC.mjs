import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { SITE, STORAGE_KEY, ThemeContext, applyThemeToDocument, getStoredPreference, getSystemPreference } from "./site-DD236sN0.mjs";
import { useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { Outlet } from "../_libs/@tanstack/react-router+[3...].mjs";
import { Link, useRouterState } from "../_libs/@tanstack/react-router+[4...].mjs";
import { HeadContent, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent } from "../_libs/@tanstack/react-router+[5...].mjs";
import { SELECTED } from "./work-5jsz6muH.mjs";
import { QueryClient } from "../_libs/tanstack__query-core.mjs";
import { QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-ByW6rrGC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BtLdAwzL.css";
function ThemeProvider({ children }) {
	const [theme, setThemeState] = (0, import_react.useState)("system");
	const [systemTheme, setSystemTheme] = (0, import_react.useState)("light");
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const stored = getStoredPreference();
		const system = getSystemPreference();
		setThemeState(stored);
		setSystemTheme(system);
		setMounted(true);
		applyThemeToDocument(stored === "system" ? system : stored);
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !window.matchMedia) return;
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (e) => {
			const nextSystem = e.matches ? "dark" : "light";
			setSystemTheme(nextSystem);
			if (getStoredPreference() === "system") applyThemeToDocument(nextSystem);
		};
		mediaQuery.addEventListener("change", handleChange);
		return () => mediaQuery.removeEventListener("change", handleChange);
	}, []);
	const resolvedTheme = (0, import_react.useMemo)(() => {
		if (theme === "system") return systemTheme;
		return theme;
	}, [theme, systemTheme]);
	const setTheme = (0, import_react.useCallback)((preference) => {
		setThemeState(preference);
		try {
			if (preference === "system") localStorage.removeItem(STORAGE_KEY);
			else localStorage.setItem(STORAGE_KEY, preference);
		} catch {}
		applyThemeToDocument(preference === "system" ? getSystemPreference() : preference);
	}, []);
	const toggleTheme = (0, import_react.useCallback)(() => {
		setTheme(resolvedTheme === "dark" ? "light" : "dark");
	}, [resolvedTheme, setTheme]);
	const value = (0, import_react.useMemo)(() => ({
		theme,
		resolvedTheme,
		setTheme,
		toggleTheme,
		mounted
	}), [
		theme,
		resolvedTheme,
		setTheme,
		toggleTheme,
		mounted
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value,
		children
	});
}
/**
* Calculates scroll percentage from 0 to 100 based on the actual scrollable element.
* Accounts for browser subpixel rounding differences at the bottom.
*/
function calculateScrollProgress(scrollTop, scrollHeight, clientHeight) {
	const scrollable = scrollHeight - clientHeight;
	if (scrollable <= 0) return 0;
	if (scrollTop + clientHeight >= scrollHeight - 2) return 100;
	const progress = scrollTop / scrollable * 100;
	return Math.min(100, Math.max(0, progress));
}
function ScrollProgress() {
	const barRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let rafId = null;
		let isTicking = false;
		const update = () => {
			isTicking = false;
			if (!barRef.current) return;
			const doc = document.documentElement;
			const body = document.body;
			const progress = calculateScrollProgress(window.scrollY || doc.scrollTop || (body ? body.scrollTop : 0) || 0, Math.max(doc.scrollHeight, doc.offsetHeight, doc.clientHeight, body ? body.scrollHeight : 0, body ? body.offsetHeight : 0), window.innerHeight || doc.clientHeight || 0);
			barRef.current.style.transform = `scaleX(${progress / 100})`;
		};
		const handleScrollOrResize = () => {
			if (!isTicking) {
				isTicking = true;
				rafId = window.requestAnimationFrame(update);
			}
		};
		update();
		window.addEventListener("scroll", handleScrollOrResize, { passive: true });
		window.addEventListener("resize", handleScrollOrResize, { passive: true });
		let resizeObserver = null;
		if (typeof ResizeObserver !== "undefined" && document.body) {
			resizeObserver = new ResizeObserver(() => {
				handleScrollOrResize();
			});
			resizeObserver.observe(document.body);
		}
		return () => {
			if (rafId !== null) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", handleScrollOrResize);
			window.removeEventListener("resize", handleScrollOrResize);
			if (resizeObserver) resizeObserver.disconnect();
		};
	}, [useRouterState({ select: (s) => s.location.pathname })]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: barRef,
		className: "scroll-rule",
		"aria-hidden": "true"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$3 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "description",
				content: "Nitish Kumar Yadav is a Full Stack Developer & AI Engineer in New Delhi, building scalable web applications, REST APIs, and practical AI tools."
			},
			{
				name: "author",
				content: "Nitish Kumar Yadav"
			},
			{
				property: "og:site_name",
				content: "Nitish Kumar Yadav"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:image",
				content: "https://nitishyadav.com/profile.jpg"
			},
			{
				property: "og:locale",
				content: "en_US"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: "https://nitishyadav.com/profile.jpg"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif&family=Manrope:wght@400;500;600;700&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			}
		],
		scripts: [{ children: `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(!t&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(d){r.classList.add("dark");r.style.colorScheme="dark";}else{r.classList.remove("dark");r.style.colorScheme="light";}}catch(e){}})();` }]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$3.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ThemeProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollProgress, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] })
	});
}
var $$splitComponentImporter$2 = () => import("./routes-C4SbQWNX.mjs");
var TITLE$2 = "Nitish Kumar Yadav | Full Stack Developer & AI Engineer in New Delhi";
var DESC$2 = "Nitish Kumar Yadav is a Full Stack Developer & AI Engineer in New Delhi. Building scalable web apps, REST APIs, and AI tools with React, Node.js, and Python.";
var HOMEPAGE_SCHEMA = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Person",
			"@id": "https://nitishyadav.com/#person",
			name: "Nitish Kumar Yadav",
			alternateName: ["Nitish Yadav"],
			url: "https://nitishyadav.com",
			image: "https://nitishyadav.com/profile.jpg",
			jobTitle: "Full Stack Developer & AI Engineer",
			worksFor: {
				"@type": "Organization",
				name: "Admeasy Admission Solutions Pvt. Ltd."
			},
			address: {
				"@type": "PostalAddress",
				addressLocality: "New Delhi",
				addressCountry: "IN"
			},
			sameAs: ["https://github.com/Niti60"],
			knowsAbout: [
				"Full Stack Web Development",
				"React.js",
				"Next.js",
				"Node.js",
				"TypeScript",
				"Python",
				"FastAPI",
				"MongoDB",
				"Redis",
				"BullMQ",
				"REST APIs",
				"AI Engineering",
				"System Design"
			],
			description: DESC$2
		},
		{
			"@type": "WebSite",
			"@id": "https://nitishyadav.com/#website",
			url: "https://nitishyadav.com",
			name: "Nitish Kumar Yadav — Full Stack Developer & AI Engineer",
			description: DESC$2,
			publisher: { "@id": "https://nitishyadav.com/#person" }
		},
		{
			"@type": "ProfilePage",
			"@id": "https://nitishyadav.com/#webpage",
			url: "https://nitishyadav.com",
			name: TITLE$2,
			description: DESC$2,
			isPartOf: { "@id": "https://nitishyadav.com/#website" },
			about: { "@id": "https://nitishyadav.com/#person" },
			mainEntity: { "@id": "https://nitishyadav.com/#person" }
		}
	]
};
var Route$2 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: TITLE$2 },
			{
				name: "description",
				content: DESC$2
			},
			{
				name: "author",
				content: SITE.name
			},
			{
				property: "og:title",
				content: TITLE$2
			},
			{
				property: "og:description",
				content: DESC$2
			},
			{
				property: "og:type",
				content: "profile"
			},
			{
				property: "og:url",
				content: "https://nitishyadav.com"
			},
			{
				property: "og:image",
				content: "https://nitishyadav.com/profile.jpg"
			},
			{
				property: "og:image:alt",
				content: "Nitish Kumar Yadav — Full Stack Developer & AI Engineer in New Delhi"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: TITLE$2
			},
			{
				name: "twitter:description",
				content: DESC$2
			},
			{
				name: "twitter:image",
				content: "https://nitishyadav.com/profile.jpg"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://nitishyadav.com"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(HOMEPAGE_SCHEMA)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./contact-BxN_XCwE.mjs");
var TITLE$1 = "Contact Nitish Kumar Yadav | Full Stack Developer & AI Engineer";
var DESC$1 = "Get in touch with Nitish Kumar Yadav in New Delhi, India. Discuss full-stack engineering roles, software projects, or AI integrations.";
var CONTACT_SCHEMA = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "ContactPage",
		"@id": "https://nitishyadav.com/contact#webpage",
		url: "https://nitishyadav.com/contact",
		name: TITLE$1,
		description: DESC$1,
		isPartOf: {
			"@type": "WebSite",
			"@id": "https://nitishyadav.com/#website",
			name: `${SITE.name} — Portfolio`,
			url: "https://nitishyadav.com"
		},
		about: {
			"@type": "Person",
			name: SITE.name,
			url: "https://nitishyadav.com"
		}
	}, {
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: "https://nitishyadav.com"
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Contact",
			item: "https://nitishyadav.com/contact"
		}]
	}]
};
var Route$1 = createFileRoute("/contact")({
	head: () => ({
		meta: [
			{ title: TITLE$1 },
			{
				name: "description",
				content: DESC$1
			},
			{
				name: "author",
				content: SITE.name
			},
			{
				property: "og:title",
				content: TITLE$1
			},
			{
				property: "og:description",
				content: DESC$1
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "https://nitishyadav.com/contact"
			},
			{
				property: "og:image",
				content: "https://nitishyadav.com/profile.jpg"
			},
			{
				property: "og:image:alt",
				content: "Nitish Kumar Yadav — Full Stack Developer & AI Engineer"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: TITLE$1
			},
			{
				name: "twitter:description",
				content: DESC$1
			},
			{
				name: "twitter:image",
				content: "https://nitishyadav.com/profile.jpg"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://nitishyadav.com/contact"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(CONTACT_SCHEMA)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./work-DP8QLzIa.mjs");
var TITLE = "Selected Work & Projects | Nitish Kumar Yadav — Full Stack Developer";
var DESC = "Explore production web applications, SaaS platforms, and AI systems built by Nitish Kumar Yadav using React, Next.js, Node.js, FastAPI, and MongoDB.";
var WORK_SCHEMA = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "CollectionPage",
		"@id": "https://nitishyadav.com/work#webpage",
		url: "https://nitishyadav.com/work",
		name: TITLE,
		description: DESC,
		isPartOf: {
			"@type": "WebSite",
			"@id": "https://nitishyadav.com/#website",
			name: `${SITE.name} — Portfolio`,
			url: "https://nitishyadav.com"
		},
		about: {
			"@type": "Person",
			name: SITE.name,
			url: "https://nitishyadav.com"
		},
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: SELECTED.length,
			itemListElement: SELECTED.map((project, index) => ({
				"@type": "ListItem",
				position: index + 1,
				item: {
					"@type": "SoftwareApplication",
					name: project.name,
					applicationCategory: "BusinessApplication",
					operatingSystem: "Web",
					url: project.live || "https://nitishyadav.com/work",
					description: project.summary,
					author: {
						"@type": "Person",
						name: SITE.name
					}
				}
			}))
		}
	}, {
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: "https://nitishyadav.com"
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Work",
			item: "https://nitishyadav.com/work"
		}]
	}]
};
var Route = createFileRoute("/work")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{
				name: "description",
				content: DESC
			},
			{
				name: "author",
				content: SITE.name
			},
			{
				property: "og:title",
				content: TITLE
			},
			{
				property: "og:description",
				content: DESC
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "https://nitishyadav.com/work"
			},
			{
				property: "og:image",
				content: "https://nitishyadav.com/profile.jpg"
			},
			{
				property: "og:image:alt",
				content: "Nitish Kumar Yadav — Full Stack Developer & AI Engineer"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: TITLE
			},
			{
				name: "twitter:description",
				content: DESC
			},
			{
				name: "twitter:image",
				content: "https://nitishyadav.com/profile.jpg"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://nitishyadav.com/work"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(WORK_SCHEMA)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	ContactRoute: Route$1.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$3
	}),
	WorkRoute: Route.update({
		id: "/work",
		path: "/work",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
