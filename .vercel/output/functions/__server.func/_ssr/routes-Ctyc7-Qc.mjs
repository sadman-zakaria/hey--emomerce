import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { G as ChevronLeft, L as Headphones, W as ChevronRight, Y as ArrowRight, _ as ShieldCheck, b as RefreshCw, l as Truck } from "../_libs/lucide-react.mjs";
import { n as useStoreBootstrap, t as useStore } from "./use-store-CK-x0gmw.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { t as ProductCard } from "./product-card-CwkscBKY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Ctyc7-Qc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function parseLink(to) {
	const [rawPath = "", query = ""] = to.split("?");
	const search = {};
	if (query) for (const pair of query.split("&")) {
		const [k, v] = pair.split("=");
		if (!k) continue;
		const val = decodeURIComponent(v ?? "");
		if (val === "true") search[k] = true;
		else if (val === "false") search[k] = false;
		else if (val !== "") search[k] = val;
	}
	return {
		path: rawPath,
		search
	};
}
/**
* Internal-link-aware button. Banner CTAs can be internal paths
* (e.g. "/shop?category=electronics") or external URLs.
*/
function BannerCta({ to, label }) {
	const router = useRouter();
	if (to.startsWith("/")) {
		const { path, search } = parseLink(to);
		const hasSearch = Object.keys(search).length > 0;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "lg",
			className: "gap-2",
			onClick: () => {
				if (hasSearch) router.navigate({
					to: path,
					search
				});
				else router.navigate({ to: path });
			},
			children: [
				label,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: to,
		target: "_blank",
		rel: "noopener noreferrer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "lg",
			className: "gap-2",
			children: [
				label,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
			]
		})
	});
}
function BannerCarousel() {
	useStore();
	const banners = useStore().activeBanners;
	const [index, setIndex] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const next = (0, import_react.useCallback)(() => {
		setIndex((i) => banners.length === 0 ? 0 : (i + 1) % banners.length);
	}, [banners.length]);
	const prev = (0, import_react.useCallback)(() => {
		setIndex((i) => banners.length === 0 ? 0 : (i - 1 + banners.length) % banners.length);
	}, [banners.length]);
	(0, import_react.useEffect)(() => {
		if (index > banners.length - 1) setIndex(0);
	}, [banners.length, index]);
	(0, import_react.useEffect)(() => {
		if (paused || banners.length <= 1) return;
		const t = setInterval(next, 5e3);
		return () => clearInterval(t);
	}, [
		paused,
		banners.length,
		next
	]);
	if (banners.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative flex min-h-[60vh] items-center justify-center border-b border-border bg-muted text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "No active banners. Add one from the admin Banners panel."
		})
	});
	const current = banners[index];
	if (!current) return null;
	const alignClass = current.align === "center" ? "items-center text-center" : current.align === "right" ? "items-end text-right" : "items-start text-left";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative overflow-hidden border-b border-border",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		"aria-roledescription": "carousel",
		"aria-label": "Promotional banners",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-[58vh] md:min-h-[64vh]",
			children: [
				banners.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`,
					"aria-hidden": i !== index,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: b.image,
							alt: b.title,
							className: "absolute inset-0 h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative z-10 flex h-full items-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 md:px-6 md:py-24 ${alignClass}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl",
										children: b.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "max-w-xl text-base text-white/85 md:text-lg",
										children: b.subtitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BannerCta, {
										to: b.ctaLink,
										label: b.ctaText
									}) })
								]
							})
						})
					]
				}, b.id)),
				banners.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: prev,
					"aria-label": "Previous banner",
					className: "absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/30 text-white backdrop-blur-md transition-colors hover:bg-background/50 md:left-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: next,
					"aria-label": "Next banner",
					className: "absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/30 text-white backdrop-blur-md transition-colors hover:bg-background/50 md:right-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5" })
				})] }),
				banners.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2",
					children: banners.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setIndex(i),
						"aria-label": `Go to banner ${i + 1}`,
						className: `h-2 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2 bg-white/50"}`
					}, b.id))
				})
			]
		})
	});
}
function TrustBadges() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4 md:px-6",
			children: [
				{
					icon: Truck,
					title: "Free shipping",
					desc: "On orders over $100"
				},
				{
					icon: ShieldCheck,
					title: "2-year warranty",
					desc: "On all electronics"
				},
				{
					icon: RefreshCw,
					title: "30-day returns",
					desc: "No questions asked"
				},
				{
					icon: Headphones,
					title: "24/7 support",
					desc: "We're here to help"
				}
			].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-foreground",
					children: b.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: b.desc
				})] })]
			}, b.title))
		})
	});
}
function Index() {
	const store = useStore();
	useStoreBootstrap();
	const featured = store.products.filter((p) => p.featured).slice(0, 4);
	const rest = store.products.filter((p) => !p.featured).slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BannerCarousel, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-16 md:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-semibold text-foreground",
					children: "Shop by category"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Find exactly what you're looking for"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/categories",
					className: "hidden text-sm font-medium text-primary hover:underline md:block",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3",
				children: store.categories.map((cat) => {
					const count = store.products.filter((p) => p.category === cat.slug).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/shop",
						search: { category: cat.slug },
						className: "group relative aspect-[4/3] overflow-hidden rounded-xl border border-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: cat.image,
								alt: cat.name,
								loading: "lazy",
								className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute bottom-0 left-0 p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl font-semibold text-white",
									children: cat.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-white/80",
									children: [count, " products"]
								})]
							})
						]
					}, cat.id);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustBadges, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-border bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 py-16 md:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-semibold text-foreground",
						children: "Featured products"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Our handpicked favorites this season"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: { featured: true },
						className: "hidden text-sm font-medium text-primary hover:underline md:block",
						children: "Shop all"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-4 md:grid-cols-4",
					children: featured.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-16 md:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-semibold text-foreground",
						children: "More to explore"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "One by one, the rest of the collection"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-4 md:grid-cols-4",
					children: rest.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							variant: "outline",
							className: "gap-2",
							children: ["View all products ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						})
					})
				})
			]
		})
	] });
}
//#endregion
export { Index as component };
