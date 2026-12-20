import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowRight } from "../_libs/lucide-react3.mjs";
import { ArrowUpRight } from "../_libs/lucide-react4.mjs";
import { ContactSection, useReveal } from "./useReveal-DWdGJa8a.mjs";
import { LINKS, SITE } from "./site-DD236sN0.mjs";
import { Link } from "../_libs/@tanstack/react-router+[4...].mjs";
import { SiteFooter, SiteNav } from "./SiteNav-B7aYr7cB.mjs";
import { PROJECTS } from "./projects-B1oqtzJh.mjs";
import { ProjectCard } from "./ProjectCard-Bs72gnzM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C4SbQWNX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MILESTONES = [
	{
		year: "2022",
		title: "Web Fundamentals",
		description: "Started with HTML, CSS, and modern JavaScript. Built responsive websites and developed an appreciation for browser fundamentals, accessibility, and semantic markup.",
		focus: [
			"HTML5",
			"CSS3",
			"JavaScript",
			"Responsive Design"
		]
	},
	{
		year: "2023",
		title: "React & Modern Frontend",
		description: "Shifted focus to React and the modern frontend ecosystem. Built modular UI components, managed client state, and learned how to build fluid user interfaces.",
		focus: [
			"React",
			"TypeScript",
			"Tailwind CSS",
			"UI Systems"
		]
	},
	{
		year: "2024",
		title: "Backend, APIs & Databases",
		description: "Expanded into backend development with Node.js, Express, and MongoDB. Designed REST APIs, implemented JWT authentication, and worked on real-world freelance client deliveries.",
		focus: [
			"Node.js",
			"Express",
			"MongoDB",
			"REST APIs",
			"Git"
		]
	},
	{
		year: "2025",
		title: "Production Systems at Scale",
		description: "Joined Admeasy to architect admissions and student management software. Built full-stack workflows with Next.js, added Redis caching and BullMQ queues, and shipped mobile apps.",
		focus: [
			"Next.js",
			"Redis",
			"BullMQ",
			"Capacitor",
			"React Native",
			"Docker"
		]
	},
	{
		year: "2026",
		title: "AI Engineering & Architecture",
		description: "Developing practical AI-powered software with FastAPI, Gemini API, and LangGraph while deepening system design, database indexing, and backend performance.",
		focus: [
			"AI Engineering",
			"Python",
			"FastAPI",
			"Gemini API",
			"System Design"
		],
		exploring: [
			"PyTorch",
			"TensorFlow",
			"FastAPI"
		]
	}
];
var HIGHLIGHTS = [
	{
		index: "01",
		title: "Practical Startup Experience",
		body: "Working on early-stage products taught me how to balance speed with maintainability, handle production bugs under pressure, and ship working features that users rely on.",
		figure: "03"
	},
	{
		index: "02",
		title: "4,000+ GitHub Contributions",
		body: "A continuous year of writing code, building APIs, fixing edge cases, and pushing production commits.",
		figure: "4K+"
	},
	{
		index: "03",
		title: "BCA — IGNOU",
		body: "Pursuing a Bachelor of Computer Applications while working as an active full-stack software engineer in New Delhi.",
		figure: "BCA"
	}
];
function Journey() {
	const sectionRef = (0, import_react.useRef)(null);
	const trackRef = (0, import_react.useRef)(null);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [activeYear, setActiveYear] = (0, import_react.useState)(MILESTONES[0]?.year ?? null);
	(0, import_react.useEffect)(() => {
		const section = sectionRef.current;
		const track = trackRef.current;
		if (!section || !track) return;
		const revealNodes = section.querySelectorAll(".journey-enhance");
		const revealNode = (el) => {
			el.classList.add("is-visible");
		};
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			revealNodes.forEach(revealNode);
			setProgress(1);
			setActiveYear(MILESTONES[MILESTONES.length - 1]?.year ?? null);
			return;
		}
		revealNodes.forEach(revealNode);
		const milestoneNodes = section.querySelectorAll("[data-journey-year]");
		const activeObserver = new IntersectionObserver((entries) => {
			const year = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]?.target.getAttribute("data-journey-year");
			if (year) setActiveYear(year);
		}, {
			rootMargin: "-30% 0px -45% 0px",
			threshold: [
				.2,
				.4,
				.6
			]
		});
		milestoneNodes.forEach((el) => activeObserver.observe(el));
		let frame = 0;
		const updateProgress = () => {
			frame = 0;
			const rect = track.getBoundingClientRect();
			const raw = (window.innerHeight * .62 - rect.top) / Math.max(rect.height, 1);
			setProgress(Math.min(1, Math.max(0, raw)));
		};
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(updateProgress);
		};
		updateProgress();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		const failSafe = window.setTimeout(() => {
			revealNodes.forEach(revealNode);
		}, 2500);
		return () => {
			activeObserver.disconnect();
			if (frame) window.cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			window.clearTimeout(failSafe);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "journey",
		ref: sectionRef,
		className: "journey-section border-y bg-surface",
		"aria-labelledby": "journey-heading",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-shell section-space",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "journey-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "journey-main",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "journey-intro journey-enhance",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "journey-eyebrow",
								children: "The Journey"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "journey-heading",
								className: "journey-title",
								children: "Every year, a new layer."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "journey-lede",
								children: "From writing my first lines of code to building products and exploring AI systems — here's how the journey has unfolded."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "journey-timeline",
						ref: trackRef,
						style: { ["--journey-progress"]: String(progress) },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "journey-timeline__rail",
							"aria-hidden": true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "journey-timeline__track" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "journey-timeline__fill" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "journey-timeline__list",
							children: MILESTONES.map((milestone) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: `journey-item journey-enhance${activeYear === milestone.year ? " is-active" : ""}`,
									"data-journey-year": milestone.year,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "journey-item__meta",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "journey-item__year",
											children: milestone.year
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "journey-item__node",
											"aria-hidden": true
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "journey-item__body",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "journey-item__title",
												children: milestone.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "journey-item__copy",
												children: milestone.description
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "journey-item__focus",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "journey-item__focus-label",
													children: "Focus"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: milestone.focus.join(" · ") })]
											}),
											milestone.exploring?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "journey-item__exploring",
												children: ["Currently learning / exploring: ", milestone.exploring.join(" · ")]
											}) : null
										]
									})]
								}, milestone.year);
							})
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "journey-aside",
					"aria-label": "Beyond the milestones",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "journey-aside__panel journey-enhance",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "journey-aside__heading",
								children: "Beyond the milestones"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "journey-highlights",
								children: HIGHLIGHTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "journey-highlight",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "journey-highlight__top",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "journey-highlight__index",
												children: item.index
											}), item.figure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "journey-highlight__figure",
												"aria-hidden": true,
												children: item.figure
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "journey-highlight__title",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "journey-highlight__body",
											children: item.body
										})
									]
								}, item.index))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "journey-aside__footer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "journey-aside__statement",
									children: "Still building. Still learning. Still curious."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/work",
									className: "journey-aside__cta",
									children: ["Explore my work", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										"aria-hidden": true,
										className: "size-3.5"
									})]
								})]
							})
						]
					})
				})]
			})
		})
	});
}
var FEATURED_PROJECTS = PROJECTS.filter((project) => project.category === "selected").slice(0, 3);
var ENGINEERING = [
	{
		n: "01",
		title: "Full Stack Development",
		summary: "Production web applications, customer portals, and internal dashboards built for responsiveness, accessibility, and real-world utility.",
		items: [
			"React",
			"Next.js",
			"TypeScript",
			"Node.js",
			"Express",
			"REST APIs"
		]
	},
	{
		n: "02",
		title: "Backend & Architecture",
		summary: "Designing RESTful APIs, relational and NoSQL databases, authentication flows, caching layers, and background job queues.",
		items: [
			"API Design",
			"Authentication",
			"MongoDB",
			"SQL",
			"Redis",
			"BullMQ",
			"Database Architecture"
		]
	},
	{
		n: "03",
		title: "AI Engineering",
		summary: "Integrating LLMs, building intent classification pipelines, and creating practical conversational tools using Python, FastAPI, and the Gemini API.",
		items: [
			"Python",
			"FastAPI",
			"Gemini API",
			"AI Integration",
			"LangGraph",
			"Prompt Engineering"
		]
	},
	{
		n: "04",
		title: "Infrastructure & Performance",
		summary: "Setting up CI/CD pipelines, Docker containers, caching strategies, and optimizing server response times.",
		items: [
			"Docker",
			"CI/CD",
			"GitHub Actions",
			"Redis Caching",
			"Background Jobs",
			"Cloud Deployment"
		]
	},
	{
		n: "05",
		title: "Engineering Focus",
		summary: "Prioritizing clean API contracts, database indexing, predictable state management, and reliable deployment workflows.",
		items: [
			"System Design",
			"Backend Architecture",
			"Performance Engineering",
			"Data Structures",
			"Production Reliability"
		]
	}
];
var EXPERIENCE = [
	{
		company: "Admeasy Admission Solutions Pvt. Ltd.",
		role: "Full Stack Developer",
		period: "Mar 2026 – Present",
		current: true,
		points: [
			"Architected and developed full-stack web applications using React.js, Node.js, Express, and MongoDB with secure JWT authentication and optimized REST APIs.",
			"Integrated Redis caching and BullMQ background jobs to process asynchronous notifications and automated email delivery.",
			"Delivered **50+ responsive UI/UX pages** with mobile-first layouts, consistent component systems, and accessible interactions.",
			"Independently developed and deployed mobile applications to the Google Play Store using Capacitor and Android Studio."
		]
	},
	{
		company: "Rishiwar Industries Pvt. Ltd.",
		role: "Full Stack Developer Intern — Paid Internship (₹11,000/month)",
		period: "Nov 2025 – Feb 2026",
		points: [
			"Developed Order Management and Authentication APIs with role-based permissions and input validation.",
			"Built a real-time Admin Verification Dashboard for tracking applicant reviews, status changes, and operational audits.",
			"Engineered **2 cross-platform mobile applications** using React Native and Android Studio for on-site staff.",
			"Used AI-assisted coding and debugging workflows to accelerate feature delivery while maintaining code quality."
		]
	},
	{
		company: "Hindustan Soft Education Ltd.",
		role: "Web Developer Intern — Non-Monetary",
		period: "Sep 2025 – Oct 2025",
		points: [
			"Maintained and debugged client web applications by resolving UI regressions, styling inconsistencies, and functional bugs.",
			"Collaborated with developers to fix frontend and backend issues across multiple active student portals.",
			"Improved overall system stability, performance, and code quality across active client projects."
		]
	}
];
function Rich({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: text.split(/\*\*(.+?)\*\*/g).map((p, i) => i % 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
		className: "metric",
		children: p
	}, i) : p) });
}
function Ext({ href, children, className = "text-link" }) {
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
function SectionHead({ n, title, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "section-heading reveal",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: n }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }), sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted-foreground",
			children: sub
		})] })]
	});
}
function Portfolio() {
	useReveal();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "#main",
			className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:bg-background focus:p-2",
			children: "Skip to content"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Engineering, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journey, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactSection, {})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
function ProfileImage() {
	const [failed, setFailed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "profile-frame select-none",
		children: failed || !SITE.profileImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid h-full w-full select-none place-items-center rounded-full bg-muted font-serif text-6xl text-muted-foreground",
			children: "NY"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: SITE.profileImage,
			alt: "Portrait of Nitish Kumar Yadav — Full Stack Developer and AI Engineer based in New Delhi",
			width: 400,
			height: 400,
			draggable: false,
			onDragStart: (e) => e.preventDefault(),
			className: "h-full w-full select-none object-cover",
			onError: () => setFailed(true)
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "top",
		className: "page-shell pb-20 pt-16 md:pb-28 md:pt-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hero-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "hero-enter status-chip",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "status-dot",
							"aria-hidden": true
						}),
						" ",
						SITE.status
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "hero-enter mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground",
					children: [
						SITE.name,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-2",
							children: "/"
						}),
						" ",
						SITE.role
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hero-enter mt-5 max-w-3xl font-serif text-[clamp(2.4rem,5.8vw,5.2rem)] leading-[0.98] tracking-[-0.01em]",
					children: "Building web applications, backend systems, and AI tools."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hero-enter mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground",
					children: "I'm a Full Stack Developer and AI Engineer based in New Delhi, India. I build production web applications, REST APIs, and practical AI tools — working across frontend interfaces, server architecture, databases, and deployment."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hero-enter mt-6 font-mono text-xs text-muted-foreground",
					children: "React · Next.js · TypeScript · Node.js · Express · MongoDB · Python · FastAPI"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-enter mt-9 flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								window.location.href = "/contact";
							},
							className: "btn-cta inline-flex items-center gap-2",
							children: ["Contact Me ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								"aria-hidden": true,
								className: "size-4"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
							href: LINKS.resume,
							className: "btn-secondary",
							children: "Resume"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
							href: LINKS.social.github,
							className: "text-link ml-2",
							children: "GitHub"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ext, {
							href: LINKS.social.linkedin,
							className: "text-link ml-2",
							children: "LinkedIn"
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hero-aside profile-enter",
				"aria-label": "Profile",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileImage, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-6 grid gap-1 font-mono text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "sr-only",
							children: "Location"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: SITE.location }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "sr-only",
							children: "Roles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-foreground",
							children: "Full Stack Developer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-foreground",
							children: "AI Engineer"
						})
					]
				})]
			})]
		})
	});
}
function Work() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "work",
		className: "page-shell section-space",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				n: "02",
				title: "Selected Work",
				sub: "Production web applications, client systems, and engineering projects I've built."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-20",
				children: FEATURED_PROJECTS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project: p,
					index: i
				}, p.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "work-cta",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/work",
					className: "btn-secondary inline-flex items-center gap-2",
					children: ["View all work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						"aria-hidden": true,
						className: "size-4"
					})]
				})
			})
		]
	});
}
function Engineering() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "engineering",
		className: "border-y bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-shell section-space",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				n: "03",
				title: "Engineering",
				sub: "Areas of software engineering I focus on."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-px overflow-hidden border bg-border sm:grid-cols-2 lg:grid-cols-5",
				children: ENGINEERING.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reveal bg-background p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-muted-foreground",
							children: e.n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-6 text-lg font-semibold",
							children: e.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: e.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 grid gap-1.5 text-sm text-muted-foreground",
							children: e.items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: it }, it))
						})
					]
				}, e.n))
			})]
		})
	});
}
function Experience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "experience",
		className: "page-shell section-space",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			n: "04",
			title: "Experience"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-14",
			children: EXPERIENCE.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "reveal grid gap-4 border-t py-10 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs text-muted-foreground",
							children: [x.period, x.current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-accent-strong",
								children: "● Current"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 text-xl font-semibold",
							children: x.company
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: x.role
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-3 leading-relaxed lg:col-span-8",
					children: x.points.map((pt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: pt })
					}, pt))
				})]
			}, x.company))
		})]
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "border-t bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-shell section-space grid gap-10 lg:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					n: "06",
					title: "About"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal grid max-w-2xl gap-5 text-lg leading-relaxed lg:col-span-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I'm Nitish Kumar Yadav, a Full Stack Developer and AI Engineer based in New Delhi. I build production software across the entire web stack — writing clean TypeScript and React on the frontend, designing reliable Node.js and Express APIs, and engineering AI pipelines in Python." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "I care about what happens underneath the user interface: reliable authentication, schema design in MongoDB, Redis caching layers, background queue processing with BullMQ, and automated CI/CD pipelines."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "I'm currently pursuing my BCA at IGNOU while working full-time at Admeasy. When I'm not shipping software, I'm exploring machine learning workflows, studying distributed system design, and building open-source projects on GitHub."
					})
				]
			})]
		})
	});
}
//#endregion
export { Portfolio as component };
