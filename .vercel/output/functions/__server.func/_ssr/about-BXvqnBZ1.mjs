import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { X as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-BXvqnBZ1.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-16 md:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back home"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-semibold text-foreground",
				children: "Our story"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-4 text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Maison began with a simple belief: the things we live with should be made to last. In a world of disposable everything, we curate a tight edit of electronics, fashion, and home goods chosen for craft, longevity, and quiet design." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every product on our shelves is one we use ourselves. We work directly with makers, skip the middlemen, and pass the savings on — with the convenience of cash on delivery and no account required to check out." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is a demo store. Orders are simulated and no real payment is processed." })
				]
			})
		]
	});
}
//#endregion
export { AboutPage as component };
