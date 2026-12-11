import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as store } from "./store-C5Qwc7b0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-DjI_iWKA.js
var $$splitNotFoundComponentImporter = () => import("./product._slug-Bqm9UAdf.mjs");
var $$splitComponentImporter = () => import("./product._slug-BLLZ6Idr.mjs");
var Route = createFileRoute("/product/$slug")({
	head: ({ params }) => {
		const product = store.getProduct(params.slug);
		return { meta: product ? [
			{ title: `${product.name} — Maison` },
			{
				name: "description",
				content: product.description.slice(0, 155)
			},
			{
				property: "og:title",
				content: `${product.name} — Maison`
			},
			{
				property: "og:description",
				content: product.description.slice(0, 155)
			},
			{
				property: "og:image",
				content: product.image
			},
			{
				name: "twitter:image",
				content: product.image
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] : [{ title: "Product not found — Maison" }, {
			name: "robots",
			content: "noindex"
		}] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
