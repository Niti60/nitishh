import { __toESM } from "../_runtime.mjs";
import { objectType, stringType } from "../_libs/zod.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowRight, CircleCheck, LoaderCircle } from "../_libs/lucide-react3.mjs";
import { u, useForm } from "../_libs/@hookform/resolvers+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useReveal-DWdGJa8a.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var API_BASE_URL = ((typeof import.meta !== "undefined" && {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
} ? {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
} : typeof process !== "undefined" && process.env ? process.env : {})["VITE_API_BASE_URL"] || "").trim().replace(/\/+$/, "");
/**
* Builds a clean API endpoint URL without double slashes.
*
* @param path - The API endpoint path, e.g. "/api/contact"
* @returns The full API URL or relative path
*/
function buildApiUrl(path) {
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;
	if (!API_BASE_URL) return normalizedPath;
	return `${API_BASE_URL}${normalizedPath}`;
}
var contactSchema = objectType({
	name: stringType().trim().min(1, "Name is required.").max(100, "Name must be 100 characters or less."),
	email: stringType().trim().email("Please enter a valid email address.").max(254, "Email must be 254 characters or less."),
	message: stringType().trim().min(10, "Message must be at least 10 characters.").max(5e3, "Message must be 5,000 characters or less."),
	website: stringType().trim().max(1e3).default("")
});
async function submitContact(data) {
	const endpoint = buildApiUrl("/api/contact");
	const response = await fetch(endpoint, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json"
		},
		body: JSON.stringify({
			name: data.name,
			email: data.email,
			message: data.message,
			website: data.website ?? ""
		})
	});
	let payload = null;
	try {
		payload = await response.json();
	} catch {
		payload = null;
	}
	if (!response.ok) {
		const message = payload && payload.success === false && typeof payload.error === "string" && payload.error.length > 0 ? payload.error : "Something went wrong while sending your message. Please try again.";
		throw new Error(message);
	}
	return { message: payload && payload.success === true && typeof payload.message === "string" && payload.message.length > 0 ? payload.message : "Thanks — your message has been sent." };
}
var defaultValues = {
	name: "",
	email: "",
	message: "",
	website: ""
};
function ContactSection({ standalone = false } = {}) {
	const [submitState, setSubmitState] = (0, import_react.useState)("idle");
	const [submitMessage, setSubmitMessage] = (0, import_react.useState)("");
	const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
		resolver: u(contactSchema),
		mode: "onBlur",
		defaultValues
	});
	const isSending = submitState === "sending" || isSubmitting;
	const formStateLabel = (0, import_react.useMemo)(() => {
		if (isSending) return "Sending...";
		if (submitState === "success") return "Message sent";
		return "Send message";
	}, [isSending, submitState]);
	const onSubmit = async (values) => {
		setSubmitState("sending");
		setSubmitMessage("");
		try {
			await submitContact(values);
			setSubmitState("success");
			setSubmitMessage("Thanks for reaching out — your message has been sent. I'll get back to you within 24–48 hours.");
			reset(defaultValues);
		} catch (error) {
			setSubmitState("error");
			setSubmitMessage(error instanceof Error && error.message ? error.message : "Something went wrong while sending your message. Please try again.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: standalone ? "" : "border-t bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: standalone ? "page-shell py-8 md:py-12" : "page-shell section-space",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reveal max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent-strong",
							children: "Get in touch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.03em]",
							children: "Let's build together."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-lg leading-relaxed text-muted-foreground",
							children: "Whether you have an engineering role, a software project to build, or want to discuss full-stack architecture and AI integrations, send me a message below."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "reveal grid gap-5 rounded-2xl border border-border bg-background p-4 shadow-sm sm:p-6",
					onSubmit: handleSubmit(onSubmit),
					noValidate: true,
					"aria-describedby": submitMessage ? "contact-status" : void 0,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:col-span-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "contact-name",
										className: "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground",
										children: "Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "contact-name",
										type: "text",
										maxLength: 100,
										autoComplete: "name",
										"aria-invalid": Boolean(errors.name),
										"aria-describedby": errors.name ? "contact-name-error" : void 0,
										className: "contact-field",
										...register("name")
									}),
									errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										id: "contact-name-error",
										className: "text-sm text-destructive",
										children: errors.name.message
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:col-span-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "contact-email",
										className: "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground",
										children: "Email"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "contact-email",
										type: "email",
										maxLength: 254,
										autoComplete: "email",
										"aria-invalid": Boolean(errors.email),
										"aria-describedby": errors.email ? "contact-email-error" : void 0,
										className: "contact-field",
										...register("email")
									}),
									errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										id: "contact-email-error",
										className: "text-sm text-destructive",
										children: errors.email.message
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "contact-message",
									className: "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground",
									children: "Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "contact-message",
									rows: 7,
									minLength: 10,
									maxLength: 5e3,
									"aria-invalid": Boolean(errors.message),
									"aria-describedby": errors.message ? "contact-message-error" : void 0,
									className: "contact-field contact-field--textarea",
									...register("message")
								}),
								errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									id: "contact-message-error",
									className: "text-sm text-destructive",
									children: errors.message.message
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "contact-website",
								children: "Website"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "contact-website",
								type: "text",
								tabIndex: -1,
								autoComplete: "off",
								...register("website")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isSending,
								className: "btn-primary inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70",
								children: [isSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									"aria-hidden": true,
									className: "size-4 animate-spin"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									"aria-hidden": true,
									className: "size-4"
								}), formStateLabel]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground",
								children: "Usually replies within 24–48 hours"
							})]
						}),
						submitMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							id: "contact-status",
							className: `flex items-start gap-2 rounded-xl border px-3 py-2 text-sm ${submitState === "success" ? "border-accent/40 bg-accent/10 text-foreground" : "border-destructive/40 bg-destructive/5 text-foreground"}`,
							role: submitState === "success" ? "status" : "alert",
							children: [submitState === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								"aria-hidden": true,
								className: "mt-0.5 size-4 text-accent-strong"
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitMessage })]
						}) : null
					]
				})]
			})
		})
	});
}
/**
* Progressive enhancement: content stays visible by default.
* When this hook runs, it opts into reveal animation via `data-reveal="on"`.
*/
function useReveal(root) {
	(0, import_react.useEffect)(() => {
		const scope = root ?? document;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		document.documentElement.setAttribute("data-reveal", "on");
		const els = Array.from(scope.querySelectorAll(".reveal"));
		if (!els.length) return;
		const reveal = (el) => el.classList.add("is-visible");
		const vh = window.innerHeight;
		els.forEach((el) => {
			const rect = el.getBoundingClientRect();
			if (rect.top < vh * .92 && rect.bottom > 0) reveal(el);
		});
		const io = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				reveal(entry.target);
				io.unobserve(entry.target);
			});
		}, {
			rootMargin: "0px 0px -6% 0px",
			threshold: .08
		});
		els.forEach((el) => {
			if (!el.classList.contains("is-visible")) io.observe(el);
		});
		const failSafe = window.setTimeout(() => {
			els.forEach(reveal);
		}, 2500);
		return () => {
			io.disconnect();
			window.clearTimeout(failSafe);
		};
	}, [root]);
}
//#endregion
export { ContactSection, useReveal };
