import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { Q as Activity, _ as ShieldCheck, j as LoaderCircle, y as Save } from "../_libs/lucide-react.mjs";
import { t as useStore } from "./use-store-CK-x0gmw.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tracking-uA_zneme.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_SETTINGS = {
	enabled: true,
	metaPixelId: "",
	metaCapiToken: "",
	metaTestEventCode: "",
	googleTagId: "",
	tiktokPixelId: "",
	tiktokAccessToken: ""
};
function AdminTrackingPage() {
	const store = useStore();
	const [form, setForm] = (0, import_react.useState)(EMPTY_SETTINGS);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		store.getAdminTracking().then((data) => {
			if (active) setForm(data);
		}).catch(() => {
			toast.error("Could not load tracking settings");
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [store]);
	const handleSave = async (event) => {
		event.preventDefault();
		setSaving(true);
		try {
			const saved = await store.saveAdminTracking(form);
			setForm(saved);
			toast.success("Tracking & CAPI settings saved");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to save settings");
		} finally {
			setSaving(false);
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[50vh] items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-4xl p-6 md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-semibold text-foreground",
					children: "Tracking & Pixels"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: "Manage Meta Pixel, Meta Conversions API (CAPI), Google Tag, and TikTok Events API."
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-start gap-3 rounded-xl border border-border bg-accent p-4 text-sm text-accent-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-5 w-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Pixel IDs load automatically in your storefront header. Server API tokens stay encrypted on the backend and fire deduplicated ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Purchase" }),
					" events on every order."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSave,
				className: "mt-6 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							id: "tracking-enabled",
							checked: form.enabled,
							onCheckedChange: (checked) => setForm({
								...form,
								enabled: checked === true
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "tracking-enabled",
							className: "text-sm font-medium",
							children: "Enable all tracking scripts & server events"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Uncheck to temporarily pause all pixels and CAPI calls across the site."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center gap-2 font-display text-xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-5 w-5 text-primary" }), " Meta Pixel & Conversions API (CAPI)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Tracks PageView, AddToCart, and deduplicated browser + server Purchase events." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "meta-pixel-id",
									children: "Meta Pixel ID"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "meta-pixel-id",
									placeholder: "e.g. 123456789012345",
									value: form.metaPixelId,
									onChange: (e) => setForm({
										...form,
										metaPixelId: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "meta-capi-token",
									children: "Conversions API Access Token"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "meta-capi-token",
									type: "password",
									placeholder: "EAAB...",
									value: form.metaCapiToken,
									onChange: (e) => setForm({
										...form,
										metaCapiToken: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "meta-test-code",
									children: "Test Event Code (optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "meta-test-code",
									placeholder: "e.g. TEST12345 (remove after testing in Events Manager)",
									value: form.metaTestEventCode,
									onChange: (e) => setForm({
										...form,
										metaTestEventCode: e.target.value
									})
								})]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "font-display text-xl",
						children: "Google Analytics 4 / Google Ads"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Injects the global gtag.js snippet into the head and tracks e-commerce conversions." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "google-tag-id",
								children: "Google Tag / Measurement ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "google-tag-id",
								placeholder: "e.g. G-XXXXXXXXXX or AW-XXXXXXXXX",
								value: form.googleTagId,
								onChange: (e) => setForm({
									...form,
									googleTagId: e.target.value
								})
							})]
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "font-display text-xl",
						children: "TikTok Pixel & Events API"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Tracks browser pixel events and server-side CompletePayment conversions." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tiktok-pixel-id",
								children: "TikTok Pixel ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tiktok-pixel-id",
								placeholder: "e.g. CXXXXXXXXXXXXXXXXX",
								value: form.tiktokPixelId,
								onChange: (e) => setForm({
									...form,
									tiktokPixelId: e.target.value
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tiktok-token",
								children: "TikTok Events API Access Token"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tiktok-token",
								type: "password",
								placeholder: "Paste your TikTok Events API token",
								value: form.tiktokAccessToken,
								onChange: (e) => setForm({
									...form,
									tiktokAccessToken: e.target.value
								})
							})]
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: saving,
							className: "gap-2",
							children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), saving ? "Saving..." : "Save tracking settings"]
						})
					})
				]
			})
		]
	});
}
//#endregion
export { AdminTrackingPage as component };
