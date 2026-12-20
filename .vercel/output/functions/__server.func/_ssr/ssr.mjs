import { objectType, stringType } from "../_libs/zod.mjs";
import { Resend } from "../_libs/resend+standardwebhooks.mjs";
//#region node_modules/.nitro/vite/services/ssr/index.js
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
function renderErrorPage() {
	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
var DEFAULT_LIMIT = 5;
var DEFAULT_WINDOW_MS = 900 * 1e3;
var memoryStore = /* @__PURE__ */ new Map();
var hasLoggedBackendType = false;
function logBackendStatusOnce(isProd) {
	if (hasLoggedBackendType) return;
	hasLoggedBackendType = true;
	if (isProd) console.log("[RateLimiter] Configured with Upstash Redis (Distributed production mode active across serverless instances).");
	else console.warn("[RateLimiter] UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN is not configured. Running with in-memory rate limiter fallback (development only — not shared across distributed serverless instances).");
}
function checkMemoryRateLimit(key, limit, windowMs, now) {
	logBackendStatusOnce(false);
	let record = memoryStore.get(key);
	if (!record) {
		record = { timestamps: [] };
		memoryStore.set(key, record);
	}
	const windowStart = now - windowMs;
	record.timestamps = record.timestamps.filter((ts) => ts > windowStart);
	const resetTime = record.timestamps.length > 0 ? record.timestamps[0] + windowMs : now + windowMs;
	if (record.timestamps.length >= limit) return {
		success: false,
		limit,
		remaining: 0,
		resetTime,
		isProductionBackend: false,
		backendName: "In-Memory (Development Fallback)"
	};
	record.timestamps.push(now);
	return {
		success: true,
		limit,
		remaining: Math.max(0, limit - record.timestamps.length),
		resetTime,
		isProductionBackend: false,
		backendName: "In-Memory (Development Fallback)"
	};
}
async function checkUpstashRateLimit(url, token, key, limit, windowMs, now) {
	logBackendStatusOnce(true);
	const redisKey = `ratelimit:contact:${key}`;
	const windowSeconds = Math.ceil(windowMs / 1e3);
	const clearBefore = now - windowMs;
	try {
		const member = `${now}:${Math.random().toString(36).substring(2, 9)}`;
		const pipelineUrl = `${url.replace(/\/$/, "")}/pipeline`;
		const response = await fetch(pipelineUrl, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify([
				[
					"ZREMRANGEBYSCORE",
					redisKey,
					"0",
					String(clearBefore)
				],
				[
					"ZADD",
					redisKey,
					String(now),
					member
				],
				["ZCARD", redisKey],
				[
					"EXPIRE",
					redisKey,
					String(windowSeconds)
				]
			])
		});
		if (!response.ok) throw new Error(`Upstash returned HTTP ${response.status}`);
		const zcardResult = (await response.json())[2]?.result;
		const currentCount = typeof zcardResult === "number" ? zcardResult : 1;
		const resetTime = now + windowMs;
		if (currentCount > limit) return {
			success: false,
			limit,
			remaining: 0,
			resetTime,
			isProductionBackend: true,
			backendName: "Upstash Redis (Distributed Production)"
		};
		return {
			success: true,
			limit,
			remaining: Math.max(0, limit - currentCount),
			resetTime,
			isProductionBackend: true,
			backendName: "Upstash Redis (Distributed Production)"
		};
	} catch (error) {
		console.error("[RateLimiter] Upstash Redis request failed, falling back to local memory limiter:", error instanceof Error ? error.message : error);
		return checkMemoryRateLimit(key, limit, windowMs, now);
	}
}
/**
* Check whether a request from the given identifier (e.g. client IP) is permitted.
*/
async function checkRateLimit(identifier, options) {
	const limit = options?.limit ?? DEFAULT_LIMIT;
	const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
	const now = Date.now();
	const upstashUrl = process.env["UPSTASH_REDIS_REST_URL"]?.trim();
	const upstashToken = process.env["UPSTASH_REDIS_REST_TOKEN"]?.trim();
	if (upstashUrl && upstashToken) return checkUpstashRateLimit(upstashUrl, upstashToken, identifier, limit, windowMs, now);
	return checkMemoryRateLimit(identifier, limit, windowMs, now);
}
/**
* Counts the number of words in a string by splitting on whitespace.
*/
function countWords(value) {
	const trimmed = value.trim();
	if (!trimmed) return 0;
	return trimmed.split(/\s+/).filter(Boolean).length;
}
/**
* Strips CRLF characters to prevent email header injection.
*/
function sanitizeHeaderValue(value) {
	return value.replace(/[\r\n]+/g, " ").trim();
}
/**
* Authoritative Zod schema enforced on both frontend and backend.
* Limits:
* - Name: Required, non-empty, max 200 chars, max 30 words.
* - Email: Required, valid email format, max 70 chars.
* - Message: Required, non-empty, min 10 chars, max 1,000 chars.
* - Website: Honeypot field, must be empty.
*/
var contactSchema = objectType({
	name: stringType({ required_error: "Name is required." }).trim().min(1, "Name is required.").max(200, "Name must be 200 characters or less.").refine((val) => countWords(val) <= 30, { message: "Name must be 30 words or less." }),
	email: stringType({ required_error: "Email is required." }).trim().min(1, "Email is required.").max(70, "Email must be 70 characters or less.").email("Please enter a valid email address."),
	message: stringType({ required_error: "Message is required." }).trim().min(1, "Message is required.").min(10, "Message must be at least 10 characters.").max(1e3, "Message must be 1,000 characters or less."),
	website: stringType().trim().max(1e3).optional().default("")
});
var RESEND_TIMEOUT_MS = 1e4;
var DEFAULT_ALLOWED_ORIGINS = [
	"http://localhost:5173",
	"http://localhost:3000",
	"http://localhost:5001",
	"http://127.0.0.1:5173",
	"http://127.0.0.1:3000",
	"http://127.0.0.1:5001",
	"https://nitishh.vercel.app",
	"https://nitishyadav.com",
	"https://www.nitishyadav.com",
	"https://nitishh.netlify.app"
];
/**
* Safely parses and normalizes an origin string into standard protocol://host(:port) lowercase format.
* Returns null if the origin is invalid or not an http/https URL.
*/
function normalizeOrigin(origin) {
	try {
		const trimmed = origin.trim().replace(/^['"]|['"]$/g, "");
		if (!trimmed) return null;
		const url = new URL(trimmed);
		if (url.protocol !== "http:" && url.protocol !== "https:") return null;
		return url.origin.toLowerCase();
	} catch {
		return null;
	}
}
/**
* Retrieves the explicit list of allowed origins from defaults and environment variables.
*/
function getAllowedOrigins() {
	const origins = /* @__PURE__ */ new Set();
	for (const origin of DEFAULT_ALLOWED_ORIGINS) {
		const normalized = normalizeOrigin(origin);
		if (normalized) origins.add(normalized);
	}
	const envAllowed = process.env["ALLOWED_ORIGINS"];
	if (envAllowed) {
		const parts = envAllowed.split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean);
		for (const part of parts) {
			const normalized = normalizeOrigin(part);
			if (normalized) origins.add(normalized);
		}
	}
	const singularAllowed = process.env["ALLOWED_ORIGIN"]?.trim().replace(/^['"]|['"]$/g, "");
	if (singularAllowed) {
		const normalized = normalizeOrigin(singularAllowed);
		if (normalized) origins.add(normalized);
	}
	const appUrl = process.env["APP_URL"]?.trim().replace(/^['"]|['"]$/g, "");
	if (appUrl) {
		const normalized = normalizeOrigin(appUrl);
		if (normalized) origins.add(normalized);
	}
	return Array.from(origins);
}
/**
* Validates whether an incoming Origin header is permitted.
* Missing origins are safely accepted for non-browser/server-to-server calls unless REQUIRE_ORIGIN=true.
* Automatically accepts legitimate Vercel production and preview deployment URLs (*.vercel.app).
*/
function isValidOrigin(origin) {
	if (origin === void 0 || origin === null || origin === "") return process.env["REQUIRE_ORIGIN"] !== "true";
	if (typeof origin !== "string") return false;
	const normalized = normalizeOrigin(origin);
	if (!normalized) return false;
	if (getAllowedOrigins().includes(normalized)) return true;
	try {
		const url = new URL(normalized);
		if (url.hostname === "vercel.app" || url.hostname.endsWith(".vercel.app")) return true;
	} catch {}
	return false;
}
function escapeHtml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function buildPlainTextEmail(data) {
	const cleanName = sanitizeHeaderValue(data.name);
	const cleanEmail = sanitizeHeaderValue(data.email);
	return [
		"New Portfolio Enquiry",
		"",
		`Name: ${cleanName}`,
		`Email: ${cleanEmail}`,
		`Submitted at: ${(/* @__PURE__ */ new Date()).toISOString()}`,
		"",
		"Message:",
		data.message
	].join("\n");
}
function buildHtmlEmail(data) {
	const safeName = escapeHtml(sanitizeHeaderValue(data.name));
	const safeEmail = escapeHtml(sanitizeHeaderValue(data.email));
	const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");
	return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1b1b1b; background: #f6f3ee; padding: 24px;">
      <div style="max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid #d9d3c9; border-radius: 12px; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid #e9e3d8; background: #f1eee8;">
          <div style="font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #4b5a4d; font-weight: 700;">Portfolio enquiry</div>
          <h2 style="margin: 8px 0 0; font-size: 24px; font-weight: 700; color: #161616;">New contact message</h2>
        </div>
        <div style="padding: 24px;">
          <p style="margin: 0 0 12px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 12px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #2b4a30;">${safeEmail}</a></p>
          <p style="margin: 0 0 12px;"><strong>Submitted:</strong> ${(/* @__PURE__ */ new Date()).toISOString()}</p>
          <div style="margin-top: 18px; padding-top: 18px; border-top: 1px solid #ebe3d7;">
            <p style="margin: 0 0 10px; font-weight: 700; color: #161616;">Message</p>
            <div style="white-space: pre-wrap; color: #2b2b2b;">${safeMessage}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}
function isNodeException(val) {
	return typeof val === "object" && val !== null && "code" in val;
}
function getErrorCode(exception) {
	if (isNodeException(exception)) {
		const { code } = exception;
		if (typeof code === "string") return code;
	}
	return "";
}
function analyzeResendFailure(error, exception) {
	const errCode = getErrorCode(exception);
	const errMessage = error?.message || (exception instanceof Error ? exception.message : "") || "";
	const errName = error?.name || (exception instanceof Error ? exception.name : "");
	const statusCode = error?.statusCode ?? null;
	const isDnsError = errCode === "ENOTFOUND" || errCode === "EAI_AGAIN" || errMessage.includes("ENOTFOUND") || errMessage.includes("EAI_AGAIN");
	const isConnError = errCode === "ECONNREFUSED" || errCode === "ECONNRESET" || errCode === "ETIMEDOUT" || errMessage.includes("ECONNREFUSED") || errMessage.includes("ECONNRESET") || errMessage.includes("ETIMEDOUT") || errMessage.includes("fetch failed") || errMessage.includes("The request could not be resolved");
	const isTlsError = errCode.startsWith("ERR_TLS_") || errCode.startsWith("DEPTH_ZERO_SELF_SIGNED_CERT") || errMessage.includes("certificate") || errMessage.includes("SSL") || errMessage.includes("TLS");
	if (isDnsError) {
		console.error(`[Contact Diagnostic] Resend DNS resolution failure (code=${errCode || "ENOTFOUND"}): api.resend.com could not be resolved. Ensure host network connectivity or run outside an isolated network sandbox.`);
		return {
			status: 503,
			clientMessage: "Service temporarily unavailable due to network DNS resolution failure."
		};
	}
	if (isTlsError) {
		console.error(`[Contact Diagnostic] Resend TLS/SSL negotiation failure (code=${errCode || "TLS_ERR"}): Check local system certificates and proxy SSL settings.`);
		return {
			status: 502,
			clientMessage: "Secure connection to email service failed. Please try again later."
		};
	}
	if (isConnError) {
		console.error(`[Contact Diagnostic] Resend outbound connectivity error (code=${errCode || "CONN_ERR"}, name=${errName}): Outbound HTTPS connection to api.resend.com was refused or timed out.`);
		return {
			status: 502,
			clientMessage: "The email could not be sent right now due to a network connection issue."
		};
	}
	if (statusCode === 401 || statusCode === 403) {
		console.error(`[Contact Diagnostic] Resend API authorization or domain rejection (status=${statusCode}, name=${errName}): ${errMessage}`);
		return {
			status: 502,
			clientMessage: statusCode === 403 ? "The email service rejected the sending domain or configuration." : "The email service authentication failed."
		};
	}
	console.error(`[Contact Diagnostic] Resend API error (status=${statusCode ?? "unknown"}, name=${errName}): ${errMessage}`);
	return {
		status: 502,
		clientMessage: "The email could not be sent right now. Please try again later."
	};
}
/**
* Race a promise against a timeout timer.
*/
async function withTimeout(promise, timeoutMs = RESEND_TIMEOUT_MS) {
	let timer;
	const timeoutPromise = new Promise((_, reject) => {
		timer = setTimeout(() => {
			const err = /* @__PURE__ */ new Error("Email provider request timed out.");
			err.code = "ETIMEDOUT";
			reject(err);
		}, timeoutMs);
	});
	return Promise.race([promise, timeoutPromise]).finally(() => {
		if (timer) clearTimeout(timer);
	});
}
async function processContactSubmission(rawBody) {
	if (!rawBody || typeof rawBody !== "object") return {
		success: false,
		status: 400,
		error: "Invalid request body."
	};
	const result = contactSchema.safeParse(rawBody);
	if (!result.success) {
		const fieldErrors = {};
		for (const issue of result.error.issues) {
			const field = issue.path[0];
			if (typeof field === "string" && !fieldErrors[field]) fieldErrors[field] = issue.message;
		}
		return {
			success: false,
			status: 400,
			error: "Please check your details and try again.",
			fieldErrors
		};
	}
	const validatedData = result.data;
	if (validatedData.website && validatedData.website.trim().length > 0) return {
		success: false,
		status: 400,
		error: "Submission rejected."
	};
	const apiKey = process.env["RESEND_API_KEY"];
	const fromEmail = process.env["CONTACT_FROM_EMAIL"];
	const toEmail = process.env["CONTACT_TO_EMAIL"];
	if (!apiKey || !fromEmail || !toEmail) return {
		success: false,
		status: 500,
		error: "Email configuration is missing."
	};
	try {
		const resend = new Resend(apiKey);
		const cleanName = sanitizeHeaderValue(validatedData.name);
		const cleanEmail = sanitizeHeaderValue(validatedData.email);
		const { data, error } = await withTimeout(resend.emails.send({
			from: fromEmail,
			to: [toEmail],
			replyTo: cleanEmail,
			subject: `New Portfolio Enquiry — ${cleanName}`,
			html: buildHtmlEmail(validatedData),
			text: buildPlainTextEmail(validatedData)
		}), RESEND_TIMEOUT_MS);
		if (error) {
			const diagnosis = analyzeResendFailure(error);
			return {
				success: false,
				status: diagnosis.status,
				error: diagnosis.clientMessage
			};
		}
		if (!data?.id) {
			console.error("[Contact Diagnostic] Resend returned no error but no email ID");
			return {
				success: false,
				status: 502,
				error: "The email could not be verified as delivered. Please try again."
			};
		}
		return {
			success: true,
			message: "Thanks — your message has been sent."
		};
	} catch (err) {
		const diagnosis = analyzeResendFailure(null, err);
		return {
			success: false,
			status: diagnosis.status,
			error: diagnosis.clientMessage
		};
	}
}
/**
* Safely extracts client IP from Web API Request headers on Vercel, Netlify, or standard reverse proxies.
*/
function getRequestClientIp(request) {
	const headers = request.headers;
	return headers.get("x-vercel-ip") || headers.get("x-real-ip") || headers.get("x-nf-client-connection-ip") || headers.get("client-ip") || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
}
/**
* Universal Web Standard request handler for /api/contact.
* Compatible with TanStack Start server entries, Vercel Serverless/Edge Functions, and Netlify Functions.
*/
async function handleContactWebRequest(request) {
	const origin = request.headers.get("origin");
	const normalizedOrigin = origin ? normalizeOrigin(origin) : null;
	const isOriginValid = isValidOrigin(origin);
	const defaultHeaders = {
		"Content-Type": "application/json",
		Vary: "Origin"
	};
	if (normalizedOrigin && isOriginValid) {
		defaultHeaders["Access-Control-Allow-Origin"] = normalizedOrigin;
		defaultHeaders["Access-Control-Allow-Methods"] = "POST, OPTIONS";
		defaultHeaders["Access-Control-Allow-Headers"] = "Content-Type, Accept";
		defaultHeaders["Access-Control-Max-Age"] = "86400";
	}
	if (request.method === "OPTIONS") {
		if (origin && !isOriginValid) return new Response(JSON.stringify({
			success: false,
			error: "Origin not allowed."
		}), {
			status: 403,
			headers: { "Content-Type": "application/json" }
		});
		return new Response(null, {
			status: 204,
			headers: defaultHeaders
		});
	}
	if (request.method !== "POST") return new Response(JSON.stringify({
		success: false,
		error: "Method not allowed."
	}), {
		status: 405,
		headers: defaultHeaders
	});
	if (!isOriginValid) return new Response(JSON.stringify({
		success: false,
		error: "Origin not allowed."
	}), {
		status: 403,
		headers: { "Content-Type": "application/json" }
	});
	if (Number(request.headers.get("content-length") ?? 0) > 32768) return new Response(JSON.stringify({
		success: false,
		error: "Payload too large."
	}), {
		status: 413,
		headers: defaultHeaders
	});
	if (!(request.headers.get("content-type") ?? "").includes("application/json")) return new Response(JSON.stringify({
		success: false,
		error: "Unsupported media type."
	}), {
		status: 415,
		headers: defaultHeaders
	});
	const rateLimit = await checkRateLimit(getRequestClientIp(request));
	if (!rateLimit.success) return new Response(JSON.stringify({
		success: false,
		error: "Too many requests. Please try again later."
	}), {
		status: 429,
		headers: {
			...defaultHeaders,
			"Retry-After": String(Math.ceil((rateLimit.resetTime - Date.now()) / 1e3))
		}
	});
	let rawBody;
	try {
		rawBody = await request.json();
	} catch {
		return new Response(JSON.stringify({
			success: false,
			error: "Invalid JSON payload."
		}), {
			status: 400,
			headers: defaultHeaders
		});
	}
	const result = await processContactSubmission(rawBody);
	if (result.success) return new Response(JSON.stringify(result), {
		status: 200,
		headers: defaultHeaders
	});
	return new Response(JSON.stringify({
		success: false,
		error: result.error,
		...result.fieldErrors ? { fieldErrors: result.fieldErrors } : {}
	}), {
		status: result.status,
		headers: defaultHeaders
	});
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-BPT0W2WA.mjs").then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var server_default = { async fetch(request, env, ctx) {
	try {
		const url = new URL(request.url, "http://localhost");
		if (url.pathname === "/api/contact" || url.pathname === "/api/contact/") return await handleContactWebRequest(request);
		return await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx));
	} catch (error) {
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { server_default as default, renderErrorPage };
