//#region node_modules/.nitro/vite/services/ssr/assets/store-C5Qwc7b0.js
var activeConfig = {
	enabled: false,
	metaPixelId: "",
	googleTagId: "",
	tiktokPixelId: ""
};
var lastTrackedUrl = "";
function canUseDom() {
	return typeof window !== "undefined" && typeof document !== "undefined";
}
function injectScript(id, src, innerHTML) {
	if (document.getElementById(id)) return;
	const script = document.createElement("script");
	script.id = id;
	script.async = true;
	if (src) script.src = src;
	if (innerHTML) script.innerHTML = innerHTML;
	document.head.appendChild(script);
}
function pushDataLayer(payload) {
	if (!canUseDom()) return;
	window.dataLayer = window.dataLayer || [];
	if ("ecommerce" in payload) window.dataLayer.push({ ecommerce: null });
	window.dataLayer.push(payload);
}
function parseTagIds(raw) {
	return raw.split(",").map((id) => id.trim()).filter(Boolean);
}
function isGtmId(id) {
	return id.toUpperCase().startsWith("GTM-");
}
function hasDirectGtag(raw) {
	return parseTagIds(raw).some((id) => !isGtmId(id));
}
function firePageViewEvents() {
	if (!canUseDom() || !activeConfig.enabled) return;
	const currentUrl = window.location.href;
	if (lastTrackedUrl === currentUrl) return;
	lastTrackedUrl = currentUrl;
	if (activeConfig.metaPixelId) window.fbq?.("track", "PageView");
	if (activeConfig.googleTagId) pushDataLayer({
		event: "page_view",
		page_location: currentUrl,
		page_path: window.location.pathname,
		page_title: document.title
	});
	if (activeConfig.tiktokPixelId) window.ttq?.page?.();
}
function initTrackingPixels(config) {
	activeConfig = config;
	if (!canUseDom() || !config.enabled) return;
	const signature = JSON.stringify(config);
	if (window.__maisonTrackingInitialized === signature) return;
	window.__maisonTrackingInitialized = signature;
	window.dataLayer = window.dataLayer || [];
	if (config.metaPixelId) {
		if (!window.fbq) injectScript("maison-meta-pixel", "", `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');`);
		window.fbq?.("init", config.metaPixelId);
	}
	const tagIds = parseTagIds(config.googleTagId);
	if (tagIds.length > 0) {
		const gtmIds = tagIds.filter(isGtmId);
		const gtagIds = tagIds.filter((id) => !isGtmId(id));
		if (gtmIds.length > 0) {
			pushDataLayer({
				"gtm.start": (/* @__PURE__ */ new Date()).getTime(),
				event: "gtm.js"
			});
			for (const gtmId of gtmIds) injectScript(`maison-gtm-script-${gtmId}`, `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
		}
		if (gtagIds.length > 0) {
			if (!window.gtag) window.gtag = function gtag(...args) {
				window.dataLayer.push(args);
			};
			injectScript("maison-google-tag", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagIds[0])}`);
			window.gtag("js", /* @__PURE__ */ new Date());
			for (const gtagId of gtagIds) window.gtag("config", gtagId);
		}
	}
	if (config.tiktokPixelId) {
		if (!window.ttq) injectScript("maison-tiktok-pixel", "", `!function (w, d, t) {
          w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
        }(window, document, 'ttq');`);
		window.ttq?.load?.(config.tiktokPixelId);
	}
	firePageViewEvents();
}
function trackPageView() {
	firePageViewEvents();
}
function trackViewItem(product) {
	if (!canUseDom() || !activeConfig.enabled) return;
	if (activeConfig.metaPixelId) window.fbq?.("track", "ViewContent", {
		content_ids: [product.id],
		content_name: product.name,
		content_type: "product",
		value: product.price,
		currency: "USD"
	});
	if (activeConfig.googleTagId) {
		const ecommerce = {
			currency: "USD",
			value: product.price,
			items: [{
				item_id: product.id,
				item_name: product.name,
				item_category: product.category,
				price: product.price,
				quantity: 1
			}]
		};
		pushDataLayer({
			event: "view_item",
			ecommerce
		});
		if (hasDirectGtag(activeConfig.googleTagId)) window.gtag?.("event", "view_item", ecommerce);
	}
	if (activeConfig.tiktokPixelId) window.ttq?.track?.("ViewContent", {
		content_id: product.id,
		content_name: product.name,
		quantity: 1,
		price: product.price,
		value: product.price,
		currency: "USD"
	});
}
function trackAddToCart(product, quantity = 1) {
	if (!canUseDom() || !activeConfig.enabled) return;
	const value = product.price * quantity;
	if (activeConfig.metaPixelId) window.fbq?.("track", "AddToCart", {
		content_ids: [product.id],
		content_name: product.name,
		content_type: "product",
		value,
		currency: "USD"
	});
	if (activeConfig.googleTagId) {
		const ecommerce = {
			currency: "USD",
			value,
			items: [{
				item_id: product.id,
				item_name: product.name,
				item_category: product.category,
				price: product.price,
				quantity
			}]
		};
		pushDataLayer({
			event: "add_to_cart",
			ecommerce
		});
		if (hasDirectGtag(activeConfig.googleTagId)) window.gtag?.("event", "add_to_cart", ecommerce);
	}
	if (activeConfig.tiktokPixelId) window.ttq?.track?.("AddToCart", {
		content_id: product.id,
		content_name: product.name,
		quantity,
		price: product.price,
		value,
		currency: "USD"
	});
}
function trackViewCart(items, total) {
	if (!canUseDom() || !activeConfig.enabled || items.length === 0) return;
	if (activeConfig.googleTagId) {
		const ecommerce = {
			currency: "USD",
			value: total,
			items: items.map((i) => ({
				item_id: i.productId,
				item_name: i.name,
				price: i.price,
				quantity: i.quantity
			}))
		};
		pushDataLayer({
			event: "view_cart",
			ecommerce
		});
		if (hasDirectGtag(activeConfig.googleTagId)) window.gtag?.("event", "view_cart", ecommerce);
	}
}
function trackBeginCheckout(items, total) {
	if (!canUseDom() || !activeConfig.enabled || items.length === 0) return;
	if (activeConfig.metaPixelId) window.fbq?.("track", "InitiateCheckout", {
		content_ids: items.map((i) => i.productId),
		num_items: items.reduce((sum, i) => sum + i.quantity, 0),
		value: total,
		currency: "USD"
	});
	if (activeConfig.googleTagId) {
		const ecommerce = {
			currency: "USD",
			value: total,
			items: items.map((i) => ({
				item_id: i.productId,
				item_name: i.name,
				price: i.price,
				quantity: i.quantity
			}))
		};
		pushDataLayer({
			event: "begin_checkout",
			ecommerce
		});
		if (hasDirectGtag(activeConfig.googleTagId)) window.gtag?.("event", "begin_checkout", ecommerce);
	}
	if (activeConfig.tiktokPixelId) window.ttq?.track?.("InitiateCheckout", {
		content_id: items.map((i) => i.productId).join(","),
		quantity: items.reduce((sum, i) => sum + i.quantity, 0),
		value: total,
		currency: "USD"
	});
}
function trackPurchase(order) {
	if (!canUseDom() || !activeConfig.enabled) return;
	const eventId = order.orderNumber || order.id;
	if (activeConfig.metaPixelId) window.fbq?.("track", "Purchase", {
		value: order.total,
		currency: "USD",
		content_ids: order.items.map((i) => i.productId),
		content_type: "product",
		num_items: order.items.reduce((sum, i) => sum + i.quantity, 0)
	}, { eventID: eventId });
	if (activeConfig.googleTagId) {
		const ecommerce = {
			transaction_id: eventId,
			value: order.total,
			currency: "USD",
			items: order.items.map((i) => ({
				item_id: i.productId,
				item_name: i.name,
				price: i.price,
				quantity: i.quantity
			}))
		};
		pushDataLayer({
			event: "purchase",
			event_id: eventId,
			customer_email: order.customerEmail,
			customer_phone: order.customerPhone,
			ecommerce
		});
		if (hasDirectGtag(activeConfig.googleTagId)) window.gtag?.("event", "purchase", ecommerce);
	}
	if (activeConfig.tiktokPixelId) window.ttq?.track?.("CompletePayment", {
		value: order.total,
		currency: "USD",
		content_id: order.items.map((i) => i.productId).join(",")
	}, { event_id: eventId });
}
var img = {
	headphones: "https://vibe.filesafe.space/1794935402280502050/assets/0882a596-3a84-46af-a89e-becef8adfbff.jpg",
	watch: "https://vibe.filesafe.space/1794935402280502050/assets/0298f033-e5ce-410e-a2bf-566695919f69.jpg",
	speaker: "https://vibe.filesafe.space/1794935402280502050/assets/3060c4c4-5cf1-4e8e-849b-34a5adc88773.jpg",
	camera: "https://vibe.filesafe.space/1794935402280502050/assets/9c9bd5ab-66c5-42ae-8d12-6fa68dda0911.jpg",
	keyboard: "https://vibe.filesafe.space/1794935402280502050/assets/de1636fe-431b-40b6-a449-7c63fa8ea4e3.jpg",
	case: "https://vibe.filesafe.space/1794935402280502050/assets/e26e6f3e-bb70-4ca2-a4de-d5700130d883.jpg",
	shirt: "https://vibe.filesafe.space/1794935402280502050/assets/ad9a1445-18c3-40d5-9cc8-0e75c6c48d6c.jpg",
	jacket: "https://vibe.filesafe.space/1794935402280502050/assets/f511848c-54c1-4a99-a989-0264d96c4402.jpg",
	boots: "https://vibe.filesafe.space/1794935402280502050/assets/27c0f058-f058-4358-b9c7-d5385f865293.jpg",
	scarf: "https://vibe.filesafe.space/1794935402280502050/assets/983ab564-ef20-4806-b939-9262d5da424f.jpg",
	vase: "https://vibe.filesafe.space/1794935402280502050/assets/5954beec-4276-4b62-a91e-f240dcb52581.jpg",
	lamp: "https://vibe.filesafe.space/1794935402280502050/assets/b488d72d-6863-4728-ab2c-76212c9c9b49.jpg"
};
var categories = [
	{
		id: "c1",
		name: "Electronics",
		slug: "electronics",
		description: "Cutting-edge gadgets and devices",
		image: img.headphones,
		productCount: 6
	},
	{
		id: "c2",
		name: "Fashion",
		slug: "fashion",
		description: "Apparel and accessories",
		image: img.shirt,
		productCount: 4
	},
	{
		id: "c3",
		name: "Home & Living",
		slug: "home-living",
		description: "Beautiful pieces for your space",
		image: img.vase,
		productCount: 2
	}
];
var products = [
	{
		id: "p1",
		name: "Aura Wireless Headphones",
		slug: "aura-wireless-headphones",
		description: "Immersive over-ear headphones with active noise cancellation, 40-hour battery life, and premium leather cushions. Studio-grade sound for music lovers.",
		price: 249,
		compareAtPrice: 329,
		image: img.headphones,
		category: "electronics",
		subcategory: "audio",
		tags: [
			"audio",
			"wireless",
			"premium",
			"bestseller"
		],
		stock: 34,
		sku: "AUR-WH-001",
		rating: 4.8,
		reviewCount: 214,
		featured: true,
		status: "active",
		createdAt: "2025-01-15"
	},
	{
		id: "p2",
		name: "Meridian Smartwatch",
		slug: "meridian-smartwatch",
		description: "Sleek smartwatch with AMOLED display, heart-rate tracking, GPS, and 7-day battery. Water-resistant to 50m.",
		price: 199,
		compareAtPrice: 259,
		image: img.watch,
		category: "electronics",
		subcategory: "wearables",
		tags: [
			"wearable",
			"fitness",
			"new"
		],
		stock: 52,
		sku: "MER-SW-002",
		rating: 4.6,
		reviewCount: 158,
		featured: true,
		status: "active",
		createdAt: "2025-02-10"
	},
	{
		id: "p3",
		name: "Resonance Bluetooth Speaker",
		slug: "resonance-bluetooth-speaker",
		description: "Portable speaker with 360° sound, deep bass, and 24-hour playback. IPX7 waterproof rating.",
		price: 89,
		compareAtPrice: 119,
		image: img.speaker,
		category: "electronics",
		subcategory: "audio",
		tags: [
			"audio",
			"portable",
			"waterproof"
		],
		stock: 78,
		sku: "RES-BS-003",
		rating: 4.5,
		reviewCount: 96,
		featured: true,
		status: "active",
		createdAt: "2025-01-20"
	},
	{
		id: "p4",
		name: "Vista Mirrorless Camera",
		slug: "vista-mirrorless-camera",
		description: "24MP mirrorless camera with interchangeable lens, 4K video, and built-in stabilization. Perfect for creators.",
		price: 899,
		compareAtPrice: 1099,
		image: img.camera,
		category: "electronics",
		subcategory: "cameras",
		tags: [
			"camera",
			"photography",
			"premium"
		],
		stock: 12,
		sku: "VIS-MC-004",
		rating: 4.9,
		reviewCount: 67,
		featured: true,
		status: "active",
		createdAt: "2025-03-01"
	},
	{
		id: "p5",
		name: "Tactile Mechanical Keyboard",
		slug: "tactile-mechanical-keyboard",
		description: "Hot-swappable mechanical keyboard with RGB backlight, aluminum frame, and tactile switches.",
		price: 149,
		compareAtPrice: 189,
		image: img.keyboard,
		category: "electronics",
		subcategory: "accessories",
		tags: [
			"keyboard",
			"gaming",
			"mechanical"
		],
		stock: 45,
		sku: "TAC-MK-005",
		rating: 4.7,
		reviewCount: 132,
		featured: false,
		status: "active",
		createdAt: "2025-02-15"
	},
	{
		id: "p6",
		name: "Fortify Phone Case",
		slug: "fortify-phone-case",
		description: "Military-grade phone case with shock absorption and MagSafe compatibility. Slim design.",
		price: 39,
		compareAtPrice: 49,
		image: img.case,
		category: "electronics",
		subcategory: "accessories",
		tags: [
			"case",
			"protection",
			"magsafe"
		],
		stock: 120,
		sku: "FOR-PC-006",
		rating: 4.3,
		reviewCount: 48,
		featured: false,
		status: "active",
		createdAt: "2025-03-05"
	},
	{
		id: "p7",
		name: "Linen Oversized Shirt",
		slug: "linen-oversized-shirt",
		description: "Breathable linen shirt with a relaxed drape. Perfect for warm days and layering.",
		price: 79,
		compareAtPrice: 99,
		image: img.shirt,
		category: "fashion",
		subcategory: "tops",
		tags: [
			"clothing",
			"linen",
			"summer"
		],
		stock: 65,
		sku: "LIN-OS-007",
		rating: 4.4,
		reviewCount: 54,
		featured: true,
		status: "active",
		createdAt: "2025-02-25"
	},
	{
		id: "p8",
		name: "Wax Field Jacket",
		slug: "wax-field-jacket",
		description: "Cotton-wax field jacket with multiple pockets and a timeless silhouette. Water-repellent.",
		price: 159,
		compareAtPrice: 199,
		image: img.jacket,
		category: "fashion",
		subcategory: "outerwear",
		tags: [
			"clothing",
			"jacket",
			"outerwear"
		],
		stock: 38,
		sku: "WAX-FJ-008",
		rating: 4.6,
		reviewCount: 41,
		featured: true,
		status: "active",
		createdAt: "2025-01-10"
	},
	{
		id: "p9",
		name: "Terra Leather Boots",
		slug: "terra-leather-boots",
		description: "Handcrafted leather boots with Goodyear-welted construction. Ages beautifully with wear.",
		price: 219,
		compareAtPrice: 279,
		image: img.boots,
		category: "fashion",
		subcategory: "footwear",
		tags: [
			"footwear",
			"leather",
			"handcrafted"
		],
		stock: 24,
		sku: "TER-LB-009",
		rating: 4.8,
		reviewCount: 38,
		featured: false,
		status: "active",
		createdAt: "2025-03-10"
	},
	{
		id: "p10",
		name: "Cashmere Scarf",
		slug: "cashmere-scarf",
		description: "Ultra-soft cashmere scarf in a neutral tone. Lightweight yet warm.",
		price: 129,
		compareAtPrice: 159,
		image: img.scarf,
		category: "fashion",
		subcategory: "accessories",
		tags: [
			"accessory",
			"cashmere",
			"luxury"
		],
		stock: 30,
		sku: "CAS-SC-010",
		rating: 4.7,
		reviewCount: 29,
		featured: false,
		status: "active",
		createdAt: "2025-02-28"
	},
	{
		id: "p11",
		name: "Ceramic Studio Vase",
		slug: "ceramic-studio-vase",
		description: "Hand-thrown ceramic vase with a matte glaze. Each piece is unique.",
		price: 69,
		compareAtPrice: 89,
		image: img.vase,
		category: "home-living",
		subcategory: "decor",
		tags: [
			"decor",
			"ceramic",
			"handmade"
		],
		stock: 42,
		sku: "CER-SV-011",
		rating: 4.5,
		reviewCount: 22,
		featured: true,
		status: "active",
		createdAt: "2025-03-15"
	},
	{
		id: "p12",
		name: "Arc Table Lamp",
		slug: "arc-table-lamp",
		description: "Minimalist table lamp with a warm LED glow and brass arc. Dimmable.",
		price: 119,
		compareAtPrice: 149,
		image: img.lamp,
		category: "home-living",
		subcategory: "lighting",
		tags: [
			"lighting",
			"decor",
			"minimalist"
		],
		stock: 36,
		sku: "ARC-TL-012",
		rating: 4.6,
		reviewCount: 31,
		featured: false,
		status: "active",
		createdAt: "2025-01-30"
	}
];
var seedOrders = [
	{
		id: "o1",
		orderNumber: "ORD-1001",
		customerName: "Elena Marsh",
		customerEmail: "elena@example.com",
		customerPhone: "+1 555 0101",
		shippingAddress: "12 Oak Street",
		city: "Portland",
		zipCode: "97201",
		items: [{
			productId: "p1",
			name: "Aura Wireless Headphones",
			price: 249,
			image: img.headphones,
			quantity: 1,
			slug: "aura-wireless-headphones"
		}],
		subtotal: 249,
		shipping: 0,
		total: 249,
		status: "delivered",
		paymentMethod: "cash_on_delivery",
		paymentStatus: "paid",
		createdAt: "2025-03-01"
	},
	{
		id: "o2",
		orderNumber: "ORD-1002",
		customerName: "Marcus Cole",
		customerEmail: "marcus@example.com",
		customerPhone: "+1 555 0102",
		shippingAddress: "88 Pine Ave",
		city: "Austin",
		zipCode: "73301",
		items: [{
			productId: "p2",
			name: "Meridian Smartwatch",
			price: 199,
			image: img.watch,
			quantity: 1,
			slug: "meridian-smartwatch"
		}, {
			productId: "p6",
			name: "Fortify Phone Case",
			price: 39,
			image: img.case,
			quantity: 2,
			slug: "fortify-phone-case"
		}],
		subtotal: 277,
		shipping: 0,
		total: 277,
		status: "shipped",
		paymentMethod: "cash_on_delivery",
		paymentStatus: "unpaid",
		createdAt: "2025-03-05"
	},
	{
		id: "o3",
		orderNumber: "ORD-1003",
		customerName: "Sofia Reyes",
		customerEmail: "sofia@example.com",
		customerPhone: "+1 555 0103",
		shippingAddress: "440 Birch Lane",
		city: "Denver",
		zipCode: "80202",
		items: [{
			productId: "p7",
			name: "Linen Oversized Shirt",
			price: 79,
			image: img.shirt,
			quantity: 2,
			slug: "linen-oversized-shirt"
		}, {
			productId: "p8",
			name: "Wax Field Jacket",
			price: 159,
			image: img.jacket,
			quantity: 1,
			slug: "wax-field-jacket"
		}],
		subtotal: 317,
		shipping: 0,
		total: 317,
		status: "confirmed",
		paymentMethod: "cash_on_delivery",
		paymentStatus: "unpaid",
		createdAt: "2025-03-08"
	},
	{
		id: "o4",
		orderNumber: "ORD-1004",
		customerName: "James Park",
		customerEmail: "james@example.com",
		customerPhone: "+1 555 0104",
		shippingAddress: "9 Maple Court",
		city: "Seattle",
		zipCode: "98101",
		items: [{
			productId: "p4",
			name: "Vista Mirrorless Camera",
			price: 899,
			image: img.camera,
			quantity: 1,
			slug: "vista-mirrorless-camera"
		}],
		subtotal: 899,
		shipping: 0,
		total: 899,
		status: "pending",
		paymentMethod: "cash_on_delivery",
		paymentStatus: "unpaid",
		createdAt: "2025-03-10"
	},
	{
		id: "o5",
		orderNumber: "ORD-1005",
		customerName: "Aria Stone",
		customerEmail: "aria@example.com",
		customerPhone: "+1 555 0105",
		shippingAddress: "23 Cedar Road",
		city: "Miami",
		zipCode: "33101",
		items: [{
			productId: "p3",
			name: "Resonance Bluetooth Speaker",
			price: 89,
			image: img.speaker,
			quantity: 1,
			slug: "resonance-bluetooth-speaker"
		}, {
			productId: "p11",
			name: "Ceramic Studio Vase",
			price: 69,
			image: img.vase,
			quantity: 1,
			slug: "ceramic-studio-vase"
		}],
		subtotal: 158,
		shipping: 0,
		total: 158,
		status: "delivered",
		paymentMethod: "cash_on_delivery",
		paymentStatus: "paid",
		createdAt: "2025-03-12"
	}
];
var seedUsers = [
	{
		id: "u1",
		name: "Admin User",
		email: "admin@store.com",
		role: "admin",
		status: "active",
		orderCount: 0,
		totalSpent: 0,
		createdAt: "2025-01-01",
		lastLogin: "2025-03-15"
	},
	{
		id: "u2",
		name: "Elena Marsh",
		email: "elena@example.com",
		role: "customer",
		status: "active",
		orderCount: 1,
		totalSpent: 249,
		createdAt: "2025-02-01",
		lastLogin: "2025-03-10"
	},
	{
		id: "u3",
		name: "Marcus Cole",
		email: "marcus@example.com",
		role: "customer",
		status: "active",
		orderCount: 1,
		totalSpent: 277,
		createdAt: "2025-02-15",
		lastLogin: "2025-03-09"
	},
	{
		id: "u4",
		name: "Sofia Reyes",
		email: "sofia@example.com",
		role: "customer",
		status: "active",
		orderCount: 1,
		totalSpent: 317,
		createdAt: "2025-02-20",
		lastLogin: "2025-03-08"
	},
	{
		id: "u5",
		name: "James Park",
		email: "james@example.com",
		role: "customer",
		status: "inactive",
		orderCount: 1,
		totalSpent: 899,
		createdAt: "2025-02-25",
		lastLogin: "2025-03-01"
	}
];
var heroImage = "https://vibe.filesafe.space/1794935402280502050/assets/cf048bd1-4a0a-45a9-a27c-c2e74312272c.png";
var seedBanners = [
	{
		id: "b1",
		title: "Objects worth keeping",
		subtitle: "A tightly curated edit of electronics, fashion, and home goods. Designed to last, delivered to your door — pay on delivery.",
		ctaText: "Shop the collection",
		ctaLink: "/shop",
		image: "https://vibe.filesafe.space/1794935402280502050/assets/cf048bd1-4a0a-45a9-a27c-c2e74312272c.png",
		align: "left",
		active: true,
		order: 1
	},
	{
		id: "b2",
		title: "New season · 2025 collection",
		subtitle: "Fresh arrivals across every category. Premium sound, considered fashion, and quiet home pieces — now in stock.",
		ctaText: "Explore what's new",
		ctaLink: "/shop?sort=newest",
		image: "https://vibe.filesafe.space/1794935402280502050/assets/0882a596-3a84-46af-a89e-becef8adfbff.jpg",
		align: "left",
		active: true,
		order: 2
	},
	{
		id: "b3",
		title: "Sound, refined",
		subtitle: "Studio-grade headphones and speakers built for music lovers. Active noise cancellation, 40-hour battery, premium leather.",
		ctaText: "Shop electronics",
		ctaLink: "/shop?category=electronics",
		image: "https://vibe.filesafe.space/1794935402280502050/assets/3060c4c4-5cf1-4e8e-849b-34a5adc88773.jpg",
		align: "left",
		active: true,
		order: 3
	}
];
var API_BASE = ({
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
}["VITE_API_URL"]?.trim() || "http://localhost:4000/api").replace(/\/+$/, "");
var ADMIN_TOKEN_KEY = "maison.admin.token";
var USER_TOKEN_KEY = "maison.user.token";
var OFFLINE_KEY = "maison.admin.offline";
var ApiError = class extends Error {
	status;
	offline;
	details;
	constructor(message, status = 0, offline = false, details) {
		super(message);
		this.name = "ApiError";
		this.status = status;
		this.offline = offline;
		this.details = details;
	}
};
function canUseStorage() {
	return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}
function readToken(key) {
	if (!canUseStorage()) return null;
	return window.localStorage.getItem(key);
}
function writeToken(key, token) {
	if (!canUseStorage()) return;
	if (token) window.localStorage.setItem(key, token);
	else window.localStorage.removeItem(key);
}
function getToken() {
	return readToken(ADMIN_TOKEN_KEY);
}
function setToken(token) {
	writeToken(ADMIN_TOKEN_KEY, token);
}
function getUserToken() {
	return readToken(USER_TOKEN_KEY);
}
function setUserToken(token) {
	writeToken(USER_TOKEN_KEY, token);
}
function getOfflineSession() {
	if (!canUseStorage()) return false;
	return window.localStorage.getItem(OFFLINE_KEY) === "1";
}
function setOfflineSession(enabled) {
	if (!canUseStorage()) return;
	if (enabled) window.localStorage.setItem(OFFLINE_KEY, "1");
	else window.localStorage.removeItem(OFFLINE_KEY);
}
async function request(path, options = {}) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 1e4);
	const headers = {};
	if (options.body !== void 0) headers["Content-Type"] = "application/json";
	const token = options.token !== void 0 ? options.token : getToken();
	if (options.auth !== false && token) headers["Authorization"] = `Bearer ${token}`;
	const init = {
		method: options.method ?? "GET",
		headers,
		signal: controller.signal
	};
	if (options.body !== void 0) init.body = JSON.stringify(options.body);
	let response;
	try {
		response = await fetch(`${API_BASE}${path}`, init);
	} catch {
		throw new ApiError("Could not reach the API server. Check that the backend is running and VITE_API_URL is correct.", 0, true);
	} finally {
		clearTimeout(timeout);
	}
	const payload = (response.headers.get("content-type") ?? "").includes("application/json") ? await response.json().catch(() => null) : await response.text().catch(() => "");
	if (!response.ok) {
		const message = payload && typeof payload === "object" && "error" in payload ? String(payload.error) : `Request failed with status ${response.status}`;
		const details = payload && typeof payload === "object" && "details" in payload ? payload.details : void 0;
		throw new ApiError(message, response.status, false, details);
	}
	return payload;
}
function queryString(params) {
	const search = new URLSearchParams();
	for (const [key, value] of Object.entries(params)) {
		if (value === void 0 || value === "" || value === false) continue;
		search.set(key, String(value));
	}
	const text = search.toString();
	return text ? `?${text}` : "";
}
var api = {
	health: () => request("/health", { timeoutMs: 4e3 }),
	bootstrap: () => request("/bootstrap"),
	trackingConfig: () => request("/tracking-config", { auth: false }),
	login: (email, password) => request("/auth/login", {
		method: "POST",
		body: {
			email,
			password
		},
		auth: false
	}),
	adminLogin: (email, password) => request("/auth/admin/login", {
		method: "POST",
		body: {
			email,
			password
		},
		auth: false
	}),
	register: (name, email, password) => request("/auth/register", {
		method: "POST",
		body: {
			name,
			email,
			password
		},
		auth: false
	}),
	me: () => request("/auth/me"),
	customerMe: (token = getUserToken()) => request("/auth/me", { token }),
	logout: () => request("/auth/logout", { method: "POST" }),
	account: {
		orders: (token = getUserToken()) => request("/account/orders", { token }),
		updateProfile: (name, token = getUserToken()) => request("/account/profile", {
			method: "PATCH",
			body: { name },
			token
		})
	},
	createOrder: (body) => request("/orders", {
		method: "POST",
		body,
		auth: false
	}),
	admin: {
		stats: () => request("/admin/stats"),
		products: {
			list: (params = {}) => request(`/admin/products${queryString(params)}`),
			create: (body) => request("/admin/products", {
				method: "POST",
				body
			}),
			update: (id, body) => request(`/admin/products/${id}`, {
				method: "PATCH",
				body
			}),
			remove: (id) => request(`/admin/products/${id}`, { method: "DELETE" })
		},
		categories: {
			list: () => request("/admin/categories"),
			create: (body) => request("/admin/categories", {
				method: "POST",
				body
			}),
			update: (id, body) => request(`/admin/categories/${id}`, {
				method: "PATCH",
				body
			}),
			remove: (id) => request(`/admin/categories/${id}`, { method: "DELETE" })
		},
		banners: {
			list: () => request("/admin/banners"),
			create: (body) => request("/admin/banners", {
				method: "POST",
				body
			}),
			update: (id, body) => request(`/admin/banners/${id}`, {
				method: "PATCH",
				body
			}),
			remove: (id) => request(`/admin/banners/${id}`, { method: "DELETE" })
		},
		orders: {
			list: (params = {}) => request(`/admin/orders${queryString(params)}`),
			get: (id) => request(`/admin/orders/${id}`),
			updateStatus: (id, status) => request(`/admin/orders/${id}/status`, {
				method: "PATCH",
				body: { status }
			}),
			remove: (id) => request(`/admin/orders/${id}`, { method: "DELETE" })
		},
		users: {
			list: (params = {}) => request(`/admin/users${queryString(params)}`),
			create: (body) => request("/admin/users", {
				method: "POST",
				body
			}),
			update: (id, body) => request(`/admin/users/${id}`, {
				method: "PATCH",
				body
			}),
			remove: (id) => request(`/admin/users/${id}`, { method: "DELETE" })
		},
		media: {
			list: () => request("/admin/media"),
			create: (body) => request("/admin/media", {
				method: "POST",
				body
			}),
			remove: (id) => request(`/admin/media/${id}`, { method: "DELETE" })
		},
		tracking: {
			get: () => request("/admin/tracking"),
			update: (body) => request("/admin/tracking", {
				method: "PUT",
				body
			})
		}
	}
};
var OFFLINE_EMAIL = "tanjinairin62@gmail.com";
var OFFLINE_PASSWORD = "tanjina1234";
var OFFLINE_ADMIN = {
	id: "offline-admin",
	name: "Tanjina Irin",
	email: OFFLINE_EMAIL,
	role: "admin",
	status: "active",
	orderCount: 0,
	totalSpent: 0,
	createdAt: "2025-01-01",
	lastLogin: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
};
function messageOf(error) {
	return error instanceof Error ? error.message : "Something went wrong";
}
function nextOrderNumber(orders) {
	return `ORD-${orders.reduce((max, order) => {
		const parsed = Number.parseInt(order.orderNumber.replace(/\D/g, ""), 10);
		return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
	}, 1e3) + 1}`;
}
function createStore() {
	const state = {
		products: [],
		categories: [],
		orders: [],
		users: [],
		banners: [],
		media: [],
		customerOrders: [],
		cart: [],
		cartOpen: false,
		mode: "offline",
		apiReachable: false,
		ready: false,
		authReady: false,
		userAuthReady: false,
		adminUser: null,
		user: null
	};
	const listeners = /* @__PURE__ */ new Set();
	const subscribe = (fn) => {
		listeners.add(fn);
		return () => listeners.delete(fn);
	};
	const notify = () => listeners.forEach((listener) => listener());
	let version = 0;
	const getVersion = () => version;
	const bump = () => {
		version++;
		notify();
	};
	let bootstrapPromise = null;
	let authPromise = null;
	let userAuthPromise = null;
	const isLive = () => state.mode === "online" && state.apiReachable && Boolean(getToken());
	async function refreshAdminData() {
		if (!state.apiReachable || !getToken()) return;
		const [orders, users, media] = await Promise.all([
			api.admin.orders.list({ limit: 200 }),
			api.admin.users.list(),
			api.admin.media.list()
		]);
		state.orders = orders.items;
		state.users = users;
		state.media = media;
		bump();
	}
	async function refreshCustomerOrders() {
		if (!state.apiReachable || !getUserToken()) {
			state.customerOrders = [];
			return;
		}
		const result = await api.account.orders();
		state.customerOrders = result.items;
		bump();
	}
	async function bootstrap() {
		if (state.ready) return Promise.resolve();
		if (bootstrapPromise) return bootstrapPromise;
		bootstrapPromise = (async () => {
			try {
				const data = await api.bootstrap();
				state.products = data.products;
				state.categories = data.categories;
				state.banners = data.banners;
				state.apiReachable = true;
				state.mode = "online";
				api.trackingConfig().then((cfg) => initTrackingPixels(cfg)).catch(() => void 0);
			} catch (error) {
				state.products = [...products];
				state.categories = [...categories];
				state.banners = [...seedBanners];
				state.apiReachable = false;
				state.mode = "offline";
				console.warn("[store] API unavailable, using local demo data:", messageOf(error));
			} finally {
				state.ready = true;
				bootstrapPromise = null;
				bump();
			}
			await Promise.all([restoreSession(), restoreUserSession()]);
		})();
		return bootstrapPromise;
	}
	async function restoreSession() {
		if (authPromise) return authPromise;
		authPromise = (async () => {
			try {
				if (getToken()) try {
					const { user } = await api.me();
					if (user.role !== "admin") {
						setToken(null);
						state.adminUser = null;
					} else {
						state.adminUser = user;
						state.mode = "online";
						state.apiReachable = true;
						await refreshAdminData();
					}
					state.authReady = true;
					return state.adminUser;
				} catch (error) {
					if (!(error instanceof ApiError && error.offline)) {
						setToken(null);
						state.adminUser = null;
					}
				}
				if (getOfflineSession()) {
					state.adminUser = OFFLINE_ADMIN;
					if (state.orders.length === 0) state.orders = [...seedOrders];
					if (state.users.length === 0) state.users = [...seedUsers];
				}
				state.authReady = true;
				return state.adminUser;
			} finally {
				authPromise = null;
				bump();
			}
		})();
		return authPromise;
	}
	async function restoreUserSession() {
		if (userAuthPromise) return userAuthPromise;
		userAuthPromise = (async () => {
			try {
				if (getUserToken()) try {
					const { user } = await api.customerMe();
					state.user = user;
					await refreshCustomerOrders();
				} catch (error) {
					if (!(error instanceof ApiError && error.offline)) {
						setUserToken(null);
						state.user = null;
						state.customerOrders = [];
					}
				}
				state.userAuthReady = true;
				return state.user;
			} finally {
				userAuthPromise = null;
				bump();
			}
		})();
		return userAuthPromise;
	}
	async function login(email, password) {
		const normalizedEmail = email.trim().toLowerCase();
		try {
			const result = await api.adminLogin(normalizedEmail, password);
			if (result.user.role !== "admin") throw new ApiError("This account does not have admin access.", 403);
			setToken(result.token);
			setOfflineSession(false);
			state.mode = "online";
			state.apiReachable = true;
			state.adminUser = result.user;
			state.authReady = true;
			await refreshAdminData();
			bump();
			return result.user;
		} catch (error) {
			if (error instanceof ApiError && error.offline) {
				if (normalizedEmail === OFFLINE_EMAIL && password === OFFLINE_PASSWORD) {
					setToken(null);
					setOfflineSession(true);
					state.mode = "offline";
					state.apiReachable = false;
					state.adminUser = OFFLINE_ADMIN;
					state.authReady = true;
					if (state.orders.length === 0) state.orders = [...seedOrders];
					if (state.users.length === 0) state.users = [...seedUsers];
					bump();
					return OFFLINE_ADMIN;
				}
				throw new ApiError("Invalid email or password.", 401);
			}
			throw error;
		}
	}
	function logout() {
		const hadOnlineSession = Boolean(getToken());
		setToken(null);
		setOfflineSession(false);
		state.adminUser = null;
		state.orders = [];
		state.users = [];
		state.authReady = true;
		bump();
		if (hadOnlineSession) api.logout().catch(() => void 0);
	}
	async function customerLogin(email, password) {
		const result = await api.login(email.trim().toLowerCase(), password);
		if (result.user.role !== "customer") throw new ApiError("Please use the admin sign-in page for admin accounts.", 403);
		setUserToken(result.token);
		state.user = result.user;
		state.userAuthReady = true;
		state.mode = "online";
		state.apiReachable = true;
		await refreshCustomerOrders();
		bump();
		return result.user;
	}
	async function register(name, email, password) {
		const result = await api.register(name.trim(), email.trim().toLowerCase(), password);
		setUserToken(result.token);
		state.user = result.user;
		state.userAuthReady = true;
		state.mode = "online";
		state.apiReachable = true;
		state.customerOrders = [];
		bump();
		return result.user;
	}
	function customerLogout() {
		setUserToken(null);
		state.user = null;
		state.customerOrders = [];
		state.userAuthReady = true;
		bump();
	}
	return {
		state,
		subscribe,
		getVersion,
		get ready() {
			return state.ready;
		},
		get authReady() {
			return state.authReady;
		},
		get userAuthReady() {
			return state.userAuthReady;
		},
		get adminUser() {
			return state.adminUser;
		},
		get user() {
			return state.user;
		},
		get mode() {
			return state.mode;
		},
		get apiReachable() {
			return state.apiReachable;
		},
		get isAuthenticated() {
			return Boolean(state.adminUser);
		},
		bootstrap,
		restoreSession,
		restoreUserSession,
		login,
		logout,
		refreshAdminData,
		customerLogin,
		register,
		customerLogout,
		refreshCustomerOrders,
		get products() {
			return state.products;
		},
		get categories() {
			return state.categories;
		},
		get orders() {
			return state.orders;
		},
		get myOrders() {
			return state.customerOrders;
		},
		get users() {
			return state.users;
		},
		get customers() {
			return state.users.filter((user) => user.role === "customer");
		},
		get admins() {
			return state.users.filter((user) => user.role === "admin");
		},
		get banners() {
			return state.banners;
		},
		get media() {
			return state.media;
		},
		get activeBanners() {
			return [...state.banners].filter((banner) => banner.active).sort((a, b) => a.order - b.order);
		},
		get cart() {
			return state.cart;
		},
		get cartOpen() {
			return state.cartOpen;
		},
		openCart() {
			state.cartOpen = true;
			bump();
		},
		closeCart() {
			state.cartOpen = false;
			bump();
		},
		addToCart(product, quantity = 1) {
			const existing = state.cart.find((item) => item.productId === product.id);
			if (existing) existing.quantity += quantity;
			else state.cart.push({
				productId: product.id,
				name: product.name,
				price: product.price,
				image: product.image,
				quantity,
				slug: product.slug
			});
			trackAddToCart(product, quantity);
			bump();
		},
		removeFromCart(productId) {
			state.cart = state.cart.filter((item) => item.productId !== productId);
			bump();
		},
		updateQuantity(productId, quantity) {
			const item = state.cart.find((cartItem) => cartItem.productId === productId);
			if (!item) return;
			if (quantity <= 0) state.cart = state.cart.filter((cartItem) => cartItem.productId !== productId);
			else item.quantity = quantity;
			bump();
		},
		clearCart() {
			state.cart = [];
			bump();
		},
		get cartCount() {
			return state.cart.reduce((sum, item) => sum + item.quantity, 0);
		},
		get cartTotal() {
			return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
		},
		getProduct(slug) {
			return state.products.find((product) => product.slug === slug);
		},
		getProductById(id) {
			return state.products.find((product) => product.id === id);
		},
		async addProduct(input) {
			if (isLive()) {
				const created = await api.admin.products.create(input);
				state.products.unshift(created);
				bump();
				return created;
			}
			const product = {
				...input,
				id: `p${Date.now()}`,
				createdAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
			};
			state.products.unshift(product);
			bump();
			return product;
		},
		async updateProduct(id, updates) {
			if (isLive()) {
				const updated = await api.admin.products.update(id, updates);
				const index = state.products.findIndex((product) => product.id === id);
				if (index !== -1) state.products[index] = updated;
				bump();
				return updated;
			}
			const product = state.products.find((item) => item.id === id);
			if (product) {
				Object.assign(product, updates);
				bump();
			}
			return product;
		},
		async deleteProduct(id) {
			if (isLive()) await api.admin.products.remove(id);
			state.products = state.products.filter((product) => product.id !== id);
			bump();
		},
		async createOrder(input) {
			if (state.mode === "online" && state.apiReachable) {
				const created = await api.createOrder({
					customerName: input.customerName,
					customerEmail: input.customerEmail,
					customerPhone: input.customerPhone,
					shippingAddress: input.shippingAddress,
					city: input.city,
					zipCode: input.zipCode,
					...input.notes ? { notes: input.notes } : {},
					items: input.items.map((item) => ({
						productId: item.productId,
						quantity: item.quantity
					}))
				});
				state.orders.unshift(created);
				if (state.user && state.user.email.toLowerCase() === created.customerEmail.toLowerCase()) state.customerOrders.unshift(created);
				for (const item of created.items) {
					const product = state.products.find((candidate) => candidate.id === item.productId);
					if (product) product.stock = Math.max(0, product.stock - item.quantity);
				}
				bump();
				trackPurchase(created);
				return created;
			}
			const order = {
				...input,
				id: `o${Date.now()}`,
				orderNumber: nextOrderNumber(state.orders),
				paymentStatus: "unpaid",
				createdAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
			};
			state.orders.unshift(order);
			if (state.user && state.user.email.toLowerCase() === order.customerEmail.toLowerCase()) state.customerOrders.unshift(order);
			for (const item of order.items) {
				const product = state.products.find((candidate) => candidate.id === item.productId);
				if (product) product.stock = Math.max(0, product.stock - item.quantity);
			}
			bump();
			trackPurchase(order);
			return order;
		},
		async updateOrderStatus(id, status) {
			if (isLive()) {
				const updated = await api.admin.orders.updateStatus(id, status);
				const index = state.orders.findIndex((order) => order.id === id);
				if (index !== -1) state.orders[index] = updated;
				bump();
				return updated;
			}
			const order = state.orders.find((item) => item.id === id);
			if (order) {
				order.status = status;
				order.paymentStatus = status === "delivered" ? "paid" : "unpaid";
				bump();
				return order;
			}
			return null;
		},
		async deleteOrder(id) {
			if (isLive()) await api.admin.orders.remove(id);
			state.orders = state.orders.filter((order) => order.id !== id);
			bump();
		},
		async addUser(input) {
			if (isLive()) {
				const created = await api.admin.users.create(input);
				state.users.unshift(created);
				bump();
				return created;
			}
			const { password, ...rest } = input;
			const user = {
				...rest,
				id: `u${Date.now()}`,
				createdAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
			};
			state.users.unshift(user);
			bump();
			return user;
		},
		async updateUser(id, updates) {
			if (isLive()) {
				const updated = await api.admin.users.update(id, updates);
				const index = state.users.findIndex((user) => user.id === id);
				if (index !== -1) state.users[index] = updated;
				if (state.adminUser?.id === id) state.adminUser = updated;
				bump();
				return updated;
			}
			const user = state.users.find((item) => item.id === id);
			if (user) {
				const { password, ...rest } = updates;
				Object.assign(user, rest);
				if (state.adminUser?.id === id) state.adminUser = {
					...state.adminUser,
					...rest
				};
				bump();
			}
			return user;
		},
		async deleteUser(id) {
			if (isLive()) await api.admin.users.remove(id);
			state.users = state.users.filter((user) => user.id !== id);
			bump();
		},
		async addCategory(input) {
			if (isLive()) {
				const created = await api.admin.categories.create(input);
				state.categories.push(created);
				bump();
				return created;
			}
			const category = {
				...input,
				id: `c${Date.now()}`,
				productCount: 0
			};
			state.categories.push(category);
			bump();
			return category;
		},
		async updateCategory(id, updates) {
			if (isLive()) {
				const updated = await api.admin.categories.update(id, updates);
				const index = state.categories.findIndex((category) => category.id === id);
				if (index !== -1) state.categories[index] = updated;
				bump();
				return updated;
			}
			const category = state.categories.find((item) => item.id === id);
			if (category) {
				Object.assign(category, updates);
				bump();
			}
			return category;
		},
		async deleteCategory(id) {
			if (isLive()) await api.admin.categories.remove(id);
			const category = state.categories.find((item) => item.id === id);
			state.categories = state.categories.filter((item) => item.id !== id);
			if (category) state.products = state.products.map((product) => product.category === category.slug ? {
				...product,
				category: ""
			} : product);
			bump();
		},
		async addBanner(input) {
			if (isLive()) {
				const created = await api.admin.banners.create(input);
				state.banners.push(created);
				bump();
				return created.id;
			}
			const id = `b${Date.now()}`;
			state.banners.push({
				...input,
				id
			});
			bump();
			return id;
		},
		async updateBanner(id, updates) {
			if (isLive()) {
				const updated = await api.admin.banners.update(id, updates);
				const index = state.banners.findIndex((banner) => banner.id === id);
				if (index !== -1) state.banners[index] = updated;
				bump();
				return updated;
			}
			const banner = state.banners.find((item) => item.id === id);
			if (banner) {
				Object.assign(banner, updates);
				bump();
			}
			return banner;
		},
		async deleteBanner(id) {
			if (isLive()) await api.admin.banners.remove(id);
			state.banners = state.banners.filter((banner) => banner.id !== id);
			bump();
		},
		async addMedia(input) {
			if (isLive()) {
				const created = await api.admin.media.create(input);
				state.media.unshift(created);
				bump();
				return created;
			}
			const item = {
				id: `m${Date.now()}`,
				name: input.name,
				mimeType: input.dataUrl.slice(5, input.dataUrl.indexOf(";")),
				size: Math.floor(input.dataUrl.length * 3 / 4),
				dataUrl: input.dataUrl,
				createdAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
			};
			state.media.unshift(item);
			bump();
			return item;
		},
		async deleteMedia(id) {
			if (isLive()) await api.admin.media.remove(id);
			state.media = state.media.filter((item) => item.id !== id);
			bump();
		},
		get totalRevenue() {
			return state.orders.filter((order) => order.status === "delivered" || order.paymentStatus === "paid").reduce((sum, order) => sum + order.total, 0);
		},
		get totalOrders() {
			return state.orders.length;
		},
		get pendingOrdersCount() {
			return state.orders.filter((order) => order.status === "pending").length;
		},
		get totalProducts() {
			return state.products.length;
		},
		get totalUsers() {
			return state.users.length;
		},
		get totalCustomers() {
			return state.users.filter((user) => user.role === "customer").length;
		},
		get lowStockProducts() {
			return state.products.filter((product) => product.stock < 20);
		},
		async getAdminTracking() {
			return api.admin.tracking.get();
		},
		async saveAdminTracking(settings) {
			const saved = await api.admin.tracking.update(settings);
			initTrackingPixels({
				enabled: saved.enabled,
				metaPixelId: saved.metaPixelId,
				googleTagId: saved.googleTagId,
				tiktokPixelId: saved.tiktokPixelId
			});
			return saved;
		}
	};
}
var store = createStore();
//#endregion
export { trackViewCart as a, trackPageView as i, store as n, trackViewItem as o, trackBeginCheckout as r, heroImage as t };
