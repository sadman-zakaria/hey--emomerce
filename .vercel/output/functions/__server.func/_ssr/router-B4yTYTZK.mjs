import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, l as useLocation, m as createFileRoute, p as lazyRouteComponent, s as Scripts, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { E as Menu, T as Minus, Y as ArrowRight, f as Trash2, g as ShoppingBag, n as X, o as UserRound, v as Search, x as Plus } from "../_libs/lucide-react.mjs";
import { i as trackPageView, t as heroImage } from "./store-C5Qwc7b0.mjs";
import { t as useStore } from "./use-store-CK-x0gmw.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { t as Route$19 } from "./product._slug-DjI_iWKA.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetClose, o as SheetTrigger, r as SheetContent, t as Sheet } from "./sheet-cDLwrcIE.mjs";
import { t as Route$20 } from "./search-BFx3-J6Q.mjs";
import { n as Route$21 } from "./shop-D_OZIc60.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B4yTYTZK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C0aZaQ9v.css";
function reportVibeError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__vibeEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__vibeReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function Header() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const store = useStore();
	const router = useRouter();
	const navLinks = [
		{
			to: "/",
			label: "Home"
		},
		{
			to: "/shop",
			label: "Shop"
		},
		{
			to: "/categories",
			label: "Categories"
		},
		{
			to: "/about",
			label: "About"
		},
		{
			to: "/contact",
			label: "Contact"
		}
	];
	(0, import_react.useEffect)(() => {
		if (!searchOpen) return;
		const onKey = (event) => {
			if (event.key === "Escape") setSearchOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [searchOpen]);
	const handleSearch = (e) => {
		e.preventDefault();
		if (search.trim()) {
			router.navigate({
				to: "/search",
				search: { q: search }
			});
			setSearch("");
			setSearchOpen(false);
			setOpen(false);
		}
	};
	const query = search.trim().toLowerCase();
	const results = query ? store.products.filter((product) => product.status === "active").filter((product) => product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query) || product.tags.some((tag) => tag.toLowerCase().includes(query))).slice(0, 6) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl font-semibold tracking-tight text-foreground",
						children: "Maison"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-6 md:flex",
					children: navLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: link.to,
						className: "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
						activeProps: { className: "text-foreground" },
						children: link.label
					}, link.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 sm:gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": "Open search",
							onClick: () => setSearchOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/account",
							"aria-label": "Account",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "icon",
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-5 w-5" }), store.user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "icon",
							className: "relative",
							"aria-label": "Cart",
							onClick: () => store.openCart(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), store.cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-medium text-primary-foreground",
								children: store.cartCount
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
							open,
							onOpenChange: setOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "md:hidden",
									"aria-label": "Menu",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
								side: "right",
								className: "w-72",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
									className: "font-display text-xl",
									children: "Maison"
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									className: "mt-6 flex flex-col gap-2",
									children: [navLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: link.to,
											className: "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
											children: link.label
										})
									}, link.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/account",
											className: "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
											children: store.user ? "My account" : "Sign in / Register"
										})
									})]
								})]
							})]
						})
					]
				})
			]
		})
	}), searchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[100] bg-foreground/20 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-b border-border bg-background shadow-xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl p-4 md:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSearch,
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								autoFocus: true,
								value: search,
								onChange: (event) => setSearch(event.target.value),
								placeholder: "Search products, categories, SKUs...",
								className: "h-12 pl-11 text-base"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon",
							onClick: () => setSearchOpen(false),
							"aria-label": "Close search",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 max-h-[60vh] overflow-y-auto",
						children: results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "py-8 text-center text-sm text-muted-foreground",
							children: [
								"No products found for “",
								search.trim(),
								"”."
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [results.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/product/$slug",
								params: { slug: product.slug },
								onClick: () => {
									setSearch("");
									setSearchOpen(false);
								},
								className: "flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: product.image,
										alt: product.name,
										className: "h-12 w-12 rounded-md object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-sm font-medium text-foreground",
											children: product.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs capitalize text-muted-foreground",
											children: product.category.replace(/-/g, " ")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm font-semibold",
										children: ["$", product.price]
									})
								]
							}, product.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								className: "mt-2 w-full",
								onClick: () => {
									if (search.trim()) {
										router.navigate({
											to: "/search",
											search: { q: search }
										});
										setSearch("");
										setSearchOpen(false);
									}
								},
								children: "View all results"
							})]
						})
					}),
					!query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: store.categories.slice(0, 6).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSearchOpen(false);
								router.navigate({
									to: "/shop",
									search: { category: category.slug }
								});
							},
							className: "rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-foreground hover:text-foreground",
							children: category.name
						}, category.id))
					})
				]
			})
		})
	})] });
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-12 md:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-8 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 md:col-span-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl font-semibold",
							children: "Maison"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Curated objects for considered living. Cash on delivery available."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold text-foreground",
						children: "Shop"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								className: "text-sm text-muted-foreground hover:text-foreground",
								children: "All Products"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/categories",
								className: "text-sm text-muted-foreground hover:text-foreground",
								children: "Categories"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/search",
								className: "text-sm text-muted-foreground hover:text-foreground",
								children: "Search"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								search: { featured: true },
								className: "text-sm text-muted-foreground hover:text-foreground",
								children: "Featured"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold text-foreground",
						children: "Company"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "text-sm text-muted-foreground hover:text-foreground",
							children: "About"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "text-sm text-muted-foreground hover:text-foreground",
							children: "Contact"
						}) })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold text-foreground",
						children: "Support"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground",
							children: "Cash on Delivery"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground",
							children: "Guest Checkout"
						}) })]
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 border-t border-border pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "© 2025 Maison. Demo store — no real transactions."
				})
			})]
		})
	});
}
/**
* Right-side cart drawer with a sticky summary + checkout at the bottom.
* Open state lives in the store so any "Add to cart" can pop it open.
*/
function CartDrawer() {
	const store = useStore();
	const router = useRouter();
	const cart = store.cart;
	const subtotal = store.cartTotal;
	const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 9.99;
	const total = subtotal + shipping;
	const close = () => {
		store.closeCart();
	};
	const goToCheckout = () => {
		close();
		router.navigate({ to: "/checkout" });
	};
	const open = store.cartOpen;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `fixed inset-0 z-50 bg-foreground/50 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`,
		onClick: close,
		"aria-hidden": !open
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: `fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-background shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`,
		role: "dialog",
		"aria-label": "Shopping cart",
		"aria-hidden": !open,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between border-b border-border px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5 text-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold text-foreground",
						children: "Your cart"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted-foreground",
						children: [
							"(",
							store.cartCount,
							")"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: close,
				"aria-label": "Close cart",
				className: "rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
			})]
		}), cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col items-center justify-center px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-10 w-10 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-medium text-foreground",
					children: "Your cart is empty"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Browse the collection and add something you love."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-5 w-full",
					onClick: () => {
						close();
						router.navigate({ to: "/shop" });
					},
					children: "Shop now"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto px-5 py-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: cart.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 rounded-lg border border-border bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/product/$slug",
						params: { slug: item.slug },
						onClick: close,
						className: "shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.image,
							alt: item.name,
							className: "h-16 w-16 rounded-md object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/product/$slug",
								params: { slug: item.slug },
								onClick: close,
								className: "text-sm font-medium text-foreground hover:text-primary",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: ["$", item.price]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-auto flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center rounded-md border border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											className: "h-7 w-7",
											onClick: () => store.updateQuantity(item.productId, item.quantity - 1),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3 w-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 text-center text-xs font-medium",
											children: item.quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											className: "h-7 w-7",
											onClick: () => store.updateQuantity(item.productId, item.quantity + 1),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm font-semibold text-foreground",
										children: ["$", (item.price * item.quantity).toFixed(2)]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Remove ${item.name}`,
										onClick: () => {
											store.removeFromCart(item.productId);
											toast.success("Removed from cart");
										},
										className: "rounded-md p-1 text-muted-foreground transition-colors hover:text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})]
								})]
							})
						]
					})]
				}, item.productId))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky bottom-0 border-t border-border bg-background px-5 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Subtotal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-foreground",
								children: ["$", subtotal.toFixed(2)]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Shipping"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between border-t border-border pt-2 font-semibold text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["$", total.toFixed(2)] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 rounded-md bg-accent px-3 py-2 text-xs text-accent-foreground",
					children: "💵 Cash on delivery — pay when it arrives. No account needed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "mt-3 w-full gap-2",
					onClick: goToCheckout,
					children: ["Checkout ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})
			]
		})] })]
	})] });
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
	(0, import_react.useEffect)(() => {
		reportVibeError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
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
var Route$18 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Maison — Curated Objects for Considered Living" },
			{
				name: "description",
				content: "Premium electronics, fashion, and home goods. Cash on delivery, guest checkout."
			},
			{
				name: "author",
				content: "Maison"
			},
			{
				property: "og:title",
				content: "Maison — Curated Objects for Considered Living"
			},
			{
				property: "og:description",
				content: "Premium electronics, fashion, and home goods. Cash on delivery, guest checkout."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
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
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$18.useRouteContext();
	const location = useLocation();
	const isAdmin = location.pathname.startsWith("/admin");
	(0, import_react.useEffect)(() => {
		if (!isAdmin) trackPageView();
	}, [location.pathname, isAdmin]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			!isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-h-screen",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			!isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			!isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {})
		]
	});
}
var $$splitComponentImporter$17 = () => import("./routes-Ctyc7-Qc.mjs");
var Route$17 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Maison — Curated Objects for Considered Living" },
		{
			name: "description",
			content: "Discover premium electronics, fashion, and home goods. Cash on delivery, guest checkout available."
		},
		{
			property: "og:title",
			content: "Maison — Curated Objects for Considered Living"
		},
		{
			property: "og:description",
			content: "Discover premium electronics, fashion, and home goods. Cash on delivery, guest checkout available."
		},
		{
			property: "og:image",
			content: heroImage
		},
		{
			name: "twitter:image",
			content: heroImage
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./about-BXvqnBZ1.mjs");
var Route$16 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About — Maison" },
		{
			name: "description",
			content: "The story behind Maison — curating objects worth keeping since 2025."
		},
		{
			property: "og:title",
			content: "About — Maison"
		},
		{
			property: "og:description",
			content: "The story behind Maison — curating objects worth keeping since 2025."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./account-9KzPIMHG.mjs");
var Route$15 = createFileRoute("/account")({
	head: () => ({ meta: [
		{ title: "My Account — Maison" },
		{
			name: "description",
			content: "Sign in to see your Maison orders and account details."
		},
		{
			property: "og:title",
			content: "My Account — Maison"
		},
		{
			property: "og:description",
			content: "Sign in to see your Maison orders."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./admin-BnjauiLO.mjs");
var Route$14 = createFileRoute("/admin")({
	head: () => ({ meta: [
		{ title: "Admin Dashboard — Maison" },
		{
			name: "description",
			content: "Manage products, orders, users, categories, and inventory."
		},
		{
			property: "og:title",
			content: "Admin Dashboard — Maison"
		},
		{
			property: "og:description",
			content: "Manage products, orders, users, categories, and inventory."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./cart-CcAbh9zs.mjs");
var Route$13 = createFileRoute("/cart")({
	head: () => ({ meta: [
		{ title: "Cart — Maison" },
		{
			name: "description",
			content: "Review your cart and checkout with cash on delivery."
		},
		{
			property: "og:title",
			content: "Cart — Maison"
		},
		{
			property: "og:description",
			content: "Review your cart and checkout with cash on delivery."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./categories-4Nl4nHPt.mjs");
var Route$12 = createFileRoute("/categories")({
	head: () => ({ meta: [
		{ title: "Categories — Maison" },
		{
			name: "description",
			content: "Browse all product categories at Maison."
		},
		{
			property: "og:title",
			content: "Categories — Maison"
		},
		{
			property: "og:description",
			content: "Browse all product categories at Maison."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./checkout-_UDMDQri.mjs");
var Route$11 = createFileRoute("/checkout")({
	head: () => ({ meta: [
		{ title: "Checkout — Maison" },
		{
			name: "description",
			content: "Guest checkout with cash on delivery. No account needed."
		},
		{
			property: "og:title",
			content: "Checkout — Maison"
		},
		{
			property: "og:description",
			content: "Guest checkout with cash on delivery. No account needed."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./contact-BjKNieey.mjs");
var Route$10 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Maison" },
		{
			name: "description",
			content: "Get in touch with the Maison team."
		},
		{
			property: "og:title",
			content: "Contact — Maison"
		},
		{
			property: "og:description",
			content: "Get in touch with the Maison team."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./thank-you-CE5roAhO.mjs");
var Route$9 = createFileRoute("/thank-you")({
	validateSearch: (search) => ({ order: search["order"] ?? "" }),
	head: () => ({ meta: [
		{ title: "Thank You — Maison" },
		{
			name: "description",
			content: "Your order has been placed. Pay with cash on delivery."
		},
		{
			property: "og:title",
			content: "Thank You — Maison"
		},
		{
			property: "og:description",
			content: "Your order has been placed. Pay with cash on delivery."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./admin-BeVfZR74.mjs");
var Route$8 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./admins-GS14N7g7.mjs");
var Route$7 = createFileRoute("/admin/admins")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./banners-D07Y86Gc.mjs");
var Route$6 = createFileRoute("/admin/banners")({
	head: () => ({ meta: [
		{ title: "Banners — Maison Admin" },
		{
			name: "description",
			content: "Manage homepage hero banners."
		},
		{
			property: "og:title",
			content: "Banners — Maison Admin"
		},
		{
			property: "og:description",
			content: "Manage homepage hero banners."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./categories-DOolB07i.mjs");
var Route$5 = createFileRoute("/admin/categories")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./media-B0rrgAFJ.mjs");
var Route$4 = createFileRoute("/admin/media")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./orders-BJWOpI19.mjs");
var Route$3 = createFileRoute("/admin/orders")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./products-DlLDLDu3.mjs");
var Route$2 = createFileRoute("/admin/products")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./tracking-uA_zneme.mjs");
var Route$1 = createFileRoute("/admin/tracking")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./users-Ck3IqJ6d.mjs");
var Route = createFileRoute("/admin/users")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$17.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$18
});
var AboutRoute = Route$16.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$18
});
var AccountRoute = Route$15.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$18
});
var AdminRoute = Route$14.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$18
});
var CartRoute = Route$13.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$18
});
var CategoriesRoute = Route$12.update({
	id: "/categories",
	path: "/categories",
	getParentRoute: () => Route$18
});
var CheckoutRoute = Route$11.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$18
});
var ContactRoute = Route$10.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$18
});
var SearchRoute = Route$20.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$18
});
var ShopRoute = Route$21.update({
	id: "/shop",
	path: "/shop",
	getParentRoute: () => Route$18
});
var ThankYouRoute = Route$9.update({
	id: "/thank-you",
	path: "/thank-you",
	getParentRoute: () => Route$18
});
var AdminIndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminAdminsRoute = Route$7.update({
	id: "/admins",
	path: "/admins",
	getParentRoute: () => AdminRoute
});
var AdminBannersRoute = Route$6.update({
	id: "/banners",
	path: "/banners",
	getParentRoute: () => AdminRoute
});
var AdminCategoriesRoute = Route$5.update({
	id: "/categories",
	path: "/categories",
	getParentRoute: () => AdminRoute
});
var AdminMediaRoute = Route$4.update({
	id: "/media",
	path: "/media",
	getParentRoute: () => AdminRoute
});
var AdminOrdersRoute = Route$3.update({
	id: "/orders",
	path: "/orders",
	getParentRoute: () => AdminRoute
});
var AdminProductsRoute = Route$2.update({
	id: "/products",
	path: "/products",
	getParentRoute: () => AdminRoute
});
var AdminTrackingRoute = Route$1.update({
	id: "/tracking",
	path: "/tracking",
	getParentRoute: () => AdminRoute
});
var AdminUsersRoute = Route.update({
	id: "/users",
	path: "/users",
	getParentRoute: () => AdminRoute
});
var ProductSlugRoute = Route$19.update({
	id: "/product/$slug",
	path: "/product/$slug",
	getParentRoute: () => Route$18
});
var AdminRouteChildren = {
	AdminAdminsRoute,
	AdminBannersRoute,
	AdminCategoriesRoute,
	AdminMediaRoute,
	AdminOrdersRoute,
	AdminProductsRoute,
	AdminTrackingRoute,
	AdminUsersRoute,
	AdminIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AccountRoute,
	AdminRoute: AdminRoute._addFileChildren(AdminRouteChildren),
	CartRoute,
	CategoriesRoute,
	CheckoutRoute,
	ContactRoute,
	SearchRoute,
	ShopRoute,
	ThankYouRoute,
	ProductSlugRoute
};
var routeTree = Route$18._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
