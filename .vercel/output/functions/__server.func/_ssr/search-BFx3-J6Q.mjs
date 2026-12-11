import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-BFx3-J6Q.js
var $$splitComponentImporter = () => import("./search-BVVegMRZ.mjs");
var Route = createFileRoute("/search")({
	validateSearch: (search) => {
		const s = search;
		return {
			q: typeof s["q"] === "string" ? s["q"] : "",
			category: typeof s["category"] === "string" ? s["category"] : "",
			tags: Array.isArray(s["tags"]) ? s["tags"] : typeof s["tags"] === "string" ? [s["tags"]] : [],
			minPrice: typeof s["minPrice"] === "number" ? s["minPrice"] : 0,
			maxPrice: typeof s["maxPrice"] === "number" ? s["maxPrice"] : 1e3,
			sort: typeof s["sort"] === "string" ? s["sort"] : "featured",
			page: typeof s["page"] === "number" ? s["page"] : 1
		};
	},
	head: () => ({ meta: [
		{ title: "Search — Maison" },
		{
			name: "description",
			content: "Search across all products at Maison."
		},
		{
			property: "og:title",
			content: "Search — Maison"
		},
		{
			property: "og:description",
			content: "Search across all products at Maison."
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
export { Route as t };
