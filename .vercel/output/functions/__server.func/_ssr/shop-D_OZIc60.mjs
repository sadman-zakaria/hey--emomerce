import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-D_OZIc60.js
var DEFAULTS = {
	q: "",
	category: "",
	featured: false,
	tags: [],
	minPrice: 0,
	maxPrice: void 0,
	sort: "featured",
	page: 1
};
var $$splitComponentImporter = () => import("./shop-BVPd--ti.mjs");
var Route = createFileRoute("/shop")({
	validateSearch: (search) => {
		const s = search;
		return {
			q: typeof s["q"] === "string" ? s["q"] : DEFAULTS.q,
			category: typeof s["category"] === "string" ? s["category"] : DEFAULTS.category,
			featured: s["featured"] === true ? true : DEFAULTS.featured,
			tags: Array.isArray(s["tags"]) ? s["tags"] : typeof s["tags"] === "string" ? [s["tags"]] : DEFAULTS.tags,
			minPrice: typeof s["minPrice"] === "number" ? s["minPrice"] : DEFAULTS.minPrice,
			maxPrice: typeof s["maxPrice"] === "number" ? s["maxPrice"] : DEFAULTS.maxPrice,
			sort: typeof s["sort"] === "string" ? s["sort"] : DEFAULTS.sort,
			page: typeof s["page"] === "number" ? s["page"] : DEFAULTS.page
		};
	},
	head: () => ({ meta: [
		{ title: "Shop — Maison" },
		{
			name: "description",
			content: "Browse all products with filters for price, category, and tags."
		},
		{
			property: "og:title",
			content: "Shop — Maison"
		},
		{
			property: "og:description",
			content: "Browse all products with filters for price, category, and tags."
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
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as n, DEFAULTS as t };
