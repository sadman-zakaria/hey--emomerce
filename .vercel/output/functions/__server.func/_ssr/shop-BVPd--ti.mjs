import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { m as SlidersHorizontal, n as X } from "../_libs/lucide-react.mjs";
import { n as useStoreBootstrap, t as useStore } from "./use-store-CK-x0gmw.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { t as ProductCard } from "./product-card-CwkscBKY.mjs";
import { a as SheetTitle, i as SheetHeader, o as SheetTrigger, r as SheetContent, t as Sheet } from "./sheet-cDLwrcIE.mjs";
import { n as Route, t as DEFAULTS } from "./shop-D_OZIc60.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/radix-ui__react-slider.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-BVPd--ti.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
var ALL_TAGS = [
	"bestseller",
	"new",
	"premium",
	"wireless",
	"audio",
	"clothing",
	"handmade",
	"minimalist",
	"fitness",
	"luxury"
];
var PAGE_SIZE = 12;
function ShopPage() {
	const store = useStore();
	useStoreBootstrap();
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	const [mobileFiltersOpen, setMobileFiltersOpen] = (0, import_react.useState)(false);
	const catalogMaxPrice = (0, import_react.useMemo)(() => {
		const highest = store.products.reduce((max, p) => Math.max(max, p.price), 1e3);
		return Math.ceil(highest / 100) * 100;
	}, [store.products]);
	const q = search.q ?? "";
	const category = search.category ?? "";
	const featured = search.featured ?? false;
	const tags = search.tags ?? [];
	const minPrice = search.minPrice ?? 0;
	const maxPrice = search.maxPrice ?? catalogMaxPrice;
	const sort = search.sort ?? "featured";
	const page = search.page ?? 1;
	const filtered = (0, import_react.useMemo)(() => {
		let list = store.products.filter((p) => (p.status ?? "active").toLowerCase() === "active");
		if (q) {
			const ql = q.toLowerCase();
			list = list.filter((p) => p.name.toLowerCase().includes(ql) || p.description.toLowerCase().includes(ql) || p.tags.some((t) => t.includes(ql)));
		}
		if (category) list = list.filter((p) => p.category === category);
		if (featured) list = list.filter((p) => p.featured);
		if (tags.length > 0) list = list.filter((p) => tags.every((t) => p.tags.includes(t)));
		list = list.filter((p) => p.price >= minPrice && p.price <= maxPrice);
		switch (sort) {
			case "price-asc":
				list = [...list].sort((a, b) => a.price - b.price);
				break;
			case "price-desc":
				list = [...list].sort((a, b) => b.price - a.price);
				break;
			case "rating":
				list = [...list].sort((a, b) => b.rating - a.rating);
				break;
			case "newest":
				list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
				break;
			default: list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
		}
		return list;
	}, [
		store.products,
		q,
		category,
		featured,
		tags,
		minPrice,
		maxPrice,
		sort
	]);
	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const currentPage = Math.min(page, totalPages);
	const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
	const updateSearch = (updates) => {
		navigate({ search: (prev) => ({
			...prev,
			...updates,
			page: updates.page ?? 1
		}) });
	};
	const toggleTag = (tag) => {
		const next = tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag];
		updateSearch({ tags: next });
	};
	const clearAll = () => {
		navigate({ search: () => ({ ...DEFAULTS }) });
	};
	const hasFilters = !!q || !!category || featured || tags.length > 0 || minPrice > 0 || search.maxPrice !== void 0 && search.maxPrice < catalogMaxPrice;
	const FilterContent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mb-3 text-sm font-semibold text-foreground",
				children: "Price range"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					defaultValue: [minPrice, maxPrice],
					min: 0,
					max: catalogMaxPrice,
					step: 10,
					onValueCommit: (value) => updateSearch({
						minPrice: value[0],
						maxPrice: value[1]
					}),
					className: "mb-3"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["$", minPrice] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["$", maxPrice] })]
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mb-3 text-sm font-semibold text-foreground",
				children: "Category"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => updateSearch({ category: "" }),
					className: `block w-full text-left text-sm ${!category ? "font-medium text-primary" : "text-muted-foreground hover:text-foreground"}`,
					children: "All categories"
				}), store.categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => updateSearch({ category: cat.slug }),
					className: `block w-full text-left text-sm ${category === cat.slug ? "font-medium text-primary" : "text-muted-foreground hover:text-foreground"}`,
					children: cat.name
				}, cat.id))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mb-3 text-sm font-semibold text-foreground",
				children: "Tags"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: ALL_TAGS.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => toggleTag(tag),
					className: `rounded-full border px-3 py-1 text-xs transition-colors ${tags.includes(tag) ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-foreground"}`,
					children: tag
				}, tag))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mb-3 text-sm font-semibold text-foreground",
				children: "Special"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					id: "featured",
					checked: featured,
					onCheckedChange: (c) => updateSearch({ featured: c === true })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "featured",
					className: "text-sm text-muted-foreground",
					children: "Featured only"
				})]
			})] }),
			hasFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "w-full",
				onClick: clearAll,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-2 h-4 w-4" }), " Clear filters"]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 py-8 md:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-semibold text-foreground",
				children: "Shop"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-muted-foreground",
				children: [
					filtered.length,
					" product",
					filtered.length !== 1 ? "s" : "",
					category && ` in ${store.categories.find((c) => c.slug === category)?.name ?? category}`
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "hidden w-64 shrink-0 md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sticky top-24",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterContent, {})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
							open: mobileFiltersOpen,
							onOpenChange: setMobileFiltersOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									className: "md:hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "mr-2 h-4 w-4" }), " Filters"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
								side: "left",
								className: "w-80 overflow-y-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Filters" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterContent, {})
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden text-sm text-muted-foreground sm:block",
								children: "Sort by"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: sort,
								onValueChange: (v) => updateSearch({ sort: v }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-44",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "featured",
										children: "Featured"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "price-asc",
										children: "Price: Low to High"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "price-desc",
										children: "Price: High to Low"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "rating",
										children: "Top rated"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "newest",
										children: "Newest"
									})
								] })]
							})]
						})]
					}),
					paged.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-24 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: "No products match your filters."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "mt-4",
							onClick: clearAll,
							children: "Clear filters"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4",
						children: paged.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
					}),
					totalPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex items-center justify-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								disabled: currentPage <= 1,
								onClick: () => updateSearch({ page: currentPage - 1 }),
								children: "Previous"
							}),
							Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: p === currentPage ? "default" : "outline",
								size: "sm",
								className: "h-9 w-9 p-0",
								onClick: () => updateSearch({ page: p }),
								children: p
							}, p)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								disabled: currentPage >= totalPages,
								onClick: () => updateSearch({ page: currentPage + 1 }),
								children: "Next"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-center text-xs text-muted-foreground",
						children: [
							"Showing ",
							paged.length,
							" of ",
							filtered.length,
							" products · Page ",
							currentPage,
							" of",
							" ",
							totalPages
						]
					})
				]
			})]
		})]
	});
}
//#endregion
export { ShopPage as component };
