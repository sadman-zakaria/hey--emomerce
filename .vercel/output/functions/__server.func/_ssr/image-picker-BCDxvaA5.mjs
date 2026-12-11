import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { F as ImagePlus, P as Images, c as Upload, j as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as store } from "./store-C5Qwc7b0.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as compressImage } from "./images-COARmJwB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/image-picker-BCDxvaA5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ImagePicker({ id = "image", label = "Image", value, onChange, required = false, previewClassName = "h-32 w-32" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const handleUpload = async (file) => {
		if (!file) return;
		setUploading(true);
		try {
			const dataUrl = await compressImage(file);
			onChange((await store.addMedia({
				name: file.name,
				dataUrl
			})).dataUrl);
			toast.success("Image uploaded");
			setOpen(false);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not upload image");
		} finally {
			setUploading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id,
					required,
					value,
					onChange: (event) => onChange(event.target.value),
					placeholder: "https://... or choose from media"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					open,
					onOpenChange: setOpen,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							className: "shrink-0 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "h-4 w-4" }), " Media"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-h-[90vh] max-w-3xl overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "font-display",
								children: "Media library"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground",
								children: [
									uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-5 w-5" }),
									uploading ? "Uploading..." : "Upload a new image",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										className: "hidden",
										disabled: uploading,
										onChange: (event) => {
											handleUpload(event.target.files?.[0]);
											event.target.value = "";
										}
									})
								]
							}),
							store.media.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-2 py-12 text-center text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-8 w-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: "No media yet. Upload your first image above."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4",
								children: store.media.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onChange(item.dataUrl);
										setOpen(false);
									},
									className: "group overflow-hidden rounded-lg border border-border text-left transition-colors hover:border-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.dataUrl,
										alt: item.name,
										className: "h-28 w-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate px-2 py-1.5 text-xs text-muted-foreground",
										children: item.name
									})]
								}, item.id))
							})
						]
					})]
				})]
			}),
			value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: value,
				alt: "Preview",
				className: `rounded-lg border border-border object-cover ${previewClassName}`
			})
		]
	});
}
//#endregion
export { ImagePicker as t };
