import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as store } from "./store-C5Qwc7b0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-store-CK-x0gmw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Subscribe to the in-memory store so components re-render on mutations
* (cart changes, admin edits, order placement, banner updates, etc.).
*/
function useStore() {
	(0, import_react.useSyncExternalStore)(store.subscribe, store.getVersion, store.getVersion);
	return store;
}
/**
* Load catalogue data from the API once this page has hydrated. Running this
* from a page effect (instead of the root shell) keeps server-rendered seed
* data and the first client render identical, so hydration stays clean.
*/
function useStoreBootstrap() {
	(0, import_react.useEffect)(() => {
		store.bootstrap();
	}, []);
}
//#endregion
export { useStoreBootstrap as n, useStore as t };
