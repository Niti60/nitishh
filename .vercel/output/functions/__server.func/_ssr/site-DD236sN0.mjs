import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-DD236sN0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var STORAGE_KEY = "theme";
var ThemeContext = (0, import_react.createContext)(null);
/**
* Reads the system color scheme preference.
*/
function getSystemPreference() {
	if (typeof window === "undefined" || !window.matchMedia) return "light";
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
/**
* Reads stored preference from localStorage.
*/
function getStoredPreference() {
	if (typeof window === "undefined") return "system";
	try {
		const val = localStorage.getItem(STORAGE_KEY);
		if (val === "light" || val === "dark") return val;
	} catch {}
	return "system";
}
/**
* Updates the <html> element class and color-scheme style.
*/
function applyThemeToDocument(resolved) {
	if (typeof document === "undefined") return;
	const root = document.documentElement;
	const isDark = resolved === "dark";
	root.classList.toggle("dark", isDark);
	root.style.colorScheme = resolved;
}
function useTheme() {
	const context = (0, import_react.useContext)(ThemeContext);
	if (!context) return {
		theme: "system",
		resolvedTheme: "light",
		setTheme: () => {},
		toggleTheme: () => {},
		mounted: false
	};
	return context;
}
var SITE = {
	name: "Nitish Kumar Yadav",
	short: "Nitish Yadav",
	role: "Full Stack Developer · AI Engineer",
	location: "New Delhi, India",
	phone: "+91 96255 32559",
	website: "nitishyadav.com",
	canonicalUrl: "https://nitishyadav.com",
	status: "Full Stack Developer @ Admeasy",
	profileImage: "/profile.jpg"
};
var LINKS = {
	resume: "/Nitish-Kumar-Yadav-Resume.pdf",
	social: {
		github: "https://github.com/Niti60",
		linkedin: ""
	}
};
var SECTION_IDS = [
	"top",
	"work",
	"engineering",
	"experience",
	"journey",
	"about"
];
var NAV_ITEMS = [
	{
		id: "top",
		label: "Home",
		section: "top"
	},
	{
		id: "work-page",
		label: "Work",
		section: "work"
	},
	{
		id: "engineering",
		label: "Engineering",
		section: "engineering"
	},
	{
		id: "experience",
		label: "Experience",
		section: "experience"
	},
	{
		id: "journey",
		label: "Journey",
		section: "journey"
	},
	{
		id: "about",
		label: "About",
		section: "about"
	}
];
var SCROLL_TO_KEY = "portfolio-scroll-to";
function scrollToSection(id, behavior = "smooth") {
	const el = document.getElementById(id);
	if (!el) return;
	const top = el.getBoundingClientRect().top + window.scrollY - 72;
	window.scrollTo({
		top: Math.max(0, top),
		behavior
	});
}
function storePendingSection(id) {
	try {
		sessionStorage.setItem(SCROLL_TO_KEY, id);
	} catch {}
}
function consumePendingSection() {
	try {
		const id = sessionStorage.getItem(SCROLL_TO_KEY);
		if (id) sessionStorage.removeItem(SCROLL_TO_KEY);
		return id;
	} catch {
		return null;
	}
}
//#endregion
export { LINKS, NAV_ITEMS, SECTION_IDS, SITE, STORAGE_KEY, ThemeContext, applyThemeToDocument, consumePendingSection, getStoredPreference, getSystemPreference, scrollToSection, storePendingSection, useTheme };
