import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { g as ShoppingBag, p as Star, t as Zap } from "../_libs/lucide-react.mjs";
import { t as useStore } from "./use-store-CK-x0gmw.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { t as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-CwkscBKY.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const store = useStore();
	const discount = product.compareAtPrice ? Math.round((product.compareAtPrice - product.price) / product.compareAtPrice * 100) : 0;
	const handleAdd = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (product.stock <= 0) {
			toast.error("Out of stock");
			return;
		}
		store.addToCart(product, 1);
		store.openCart();
		toast.success(`${product.name} added to cart`);
	};
	const handleBuyNow = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (product.stock <= 0) {
			toast.error("Out of stock");
			return;
		}
		store.addToCart(product, 1);
		store.openCart();
	};
	const outOfStock = product.stock <= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-square overflow-hidden bg-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/product/$slug",
					params: { slug: product.slug },
					className: "block h-full w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: product.name,
						loading: "lazy",
						className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
					})
				}),
				discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "pointer-events-none absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground",
					children: [
						"-",
						discount,
						"%"
					]
				}),
				outOfStock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-background/60 text-sm font-medium text-foreground",
					children: "Out of stock"
				}),
				product.featured && !outOfStock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pointer-events-none absolute left-3 bottom-3 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground",
					children: "Featured"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleAdd,
					disabled: outOfStock,
					"aria-label": `Add ${product.name} to cart`,
					className: "absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110 active:scale-95 disabled:pointer-events-none disabled:opacity-50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/product/$slug",
					params: { slug: product.slug },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: product.category
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-1 font-display text-base font-semibold text-foreground line-clamp-1",
						children: product.name
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1 flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-primary text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [
							product.rating,
							" (",
							product.reviewCount,
							")"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-baseline gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg font-semibold text-foreground",
						children: ["$", product.price]
					}), product.compareAtPrice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted-foreground line-through",
						children: ["$", product.compareAtPrice]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto pt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "default",
						className: "w-full gap-2 text-xs font-semibold sm:text-sm",
						onClick: handleBuyNow,
						disabled: outOfStock,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Buy now" })]
					})
				})
			]
		})]
	});
}
//#endregion
export { ProductCard as t };
