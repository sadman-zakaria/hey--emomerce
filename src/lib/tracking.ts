import type { Order, Product } from "./types";

export type PublicTrackingConfig = {
  enabled: boolean;
  metaPixelId: string;
  googleTagId: string;
  tiktokPixelId: string;
};

export type TrackingSettings = PublicTrackingConfig & {
  metaCapiToken: string;
  metaTestEventCode: string;
  tiktokAccessToken: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    ttq?: {
      load?: (id: string) => void;
      page?: () => void;
      track?: (
        event: string,
        data?: Record<string, unknown>,
        opts?: Record<string, unknown>,
      ) => void;
      [key: string]: unknown;
    };
    __maisonTrackingInitialized?: string;
  }
}

let activeConfig: PublicTrackingConfig = {
  enabled: false,
  metaPixelId: "",
  googleTagId: "",
  tiktokPixelId: "",
};

let configLoaded = false;
let scriptsReady = false;
let lastTrackedUrl = "";
let fallbackTimer: number | undefined;
const pendingEvents: Array<() => void> = [];

function canUseDom() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function flushPendingEvents() {
  while (pendingEvents.length > 0) {
    const fn = pendingEvents.shift();
    fn?.();
  }
}

function runWhenReady(fn: () => void) {
  if (!canUseDom()) return;
  if (!configLoaded || !scriptsReady) {
    pendingEvents.push(fn);
    return;
  }
  if (!activeConfig.enabled) return;
  fn();
}

function injectScript(id: string, src: string, innerHTML?: string, onLoad?: () => void) {
  if (document.getElementById(id)) {
    onLoad?.();
    return;
  }
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  if (src) script.src = src;
  if (innerHTML) script.innerHTML = innerHTML;
  if (onLoad) {
    script.onload = () => onLoad();
    script.onerror = () => onLoad();
  }
  document.head.appendChild(script);
}

function pushDataLayer(payload: Record<string, unknown>) {
  if (!canUseDom()) return;
  window.dataLayer = window.dataLayer || [];
  if ("ecommerce" in payload) {
    window.dataLayer.push({ ecommerce: null });
  }
  window.dataLayer.push(payload);
}

function parseTagIds(raw: string): string[] {
  return Array.from(
    new Set(
      raw
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean),
    ),
  );
}

function isGtmId(id: string) {
  return id.toUpperCase().startsWith("GTM-");
}

function hasDirectGtag(raw: string) {
  return parseTagIds(raw).some((id) => !isGtmId(id));
}

function firePageViewEvents() {
  if (!canUseDom() || !activeConfig.enabled) return;
  const currentUrl = window.location.href;
  if (lastTrackedUrl === currentUrl) return;
  lastTrackedUrl = currentUrl;

  if (activeConfig.metaPixelId) {
    window.fbq?.("track", "PageView");
  }

  if (activeConfig.googleTagId) {
    const pagePayload = {
      page_location: currentUrl,
      page_path: window.location.pathname,
      page_title: document.title,
    };
    pushDataLayer({
      event: "page_view",
      ...pagePayload,
    });
    if (hasDirectGtag(activeConfig.googleTagId)) {
      window.gtag?.("event", "page_view", pagePayload);
    }
  }

  if (activeConfig.tiktokPixelId) {
    window.ttq?.page?.();
  }
}

function markScriptsReady() {
  if (scriptsReady) return;
  scriptsReady = true;
  if (fallbackTimer !== undefined) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = undefined;
  }
  firePageViewEvents();
  flushPendingEvents();
}

export function initTrackingPixels(config: PublicTrackingConfig) {
  const normalizedConfig: PublicTrackingConfig = {
    enabled: config.enabled,
    metaPixelId: config.metaPixelId.trim(),
    googleTagId: config.googleTagId.trim(),
    tiktokPixelId: config.tiktokPixelId.trim(),
  };

  activeConfig = normalizedConfig;
  configLoaded = true;

  if (!canUseDom() || !normalizedConfig.enabled) {
    scriptsReady = true;
    if (fallbackTimer !== undefined) {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = undefined;
    }
    pendingEvents.length = 0;
    return;
  }

  const signature = JSON.stringify(normalizedConfig);
  if (window.__maisonTrackingInitialized === signature) {
    markScriptsReady();
    return;
  }

  if (fallbackTimer !== undefined) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = undefined;
  }

  window.__maisonTrackingInitialized = signature;
  scriptsReady = false;
  lastTrackedUrl = "";
  window.dataLayer = window.dataLayer || [];

  // 1. Meta Pixel
  if (normalizedConfig.metaPixelId) {
    if (!window.fbq) {
      injectScript(
        "maison-meta-pixel",
        "",
        `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');`,
      );
    }
    window.fbq?.("init", normalizedConfig.metaPixelId);
  }

  // 2. Multiple Google Tag Managers (GTM-XXXX, GTM-YYYY) & Google Tags (G-XXXX / AW-XXXX)
  const tagIds = parseTagIds(normalizedConfig.googleTagId);
  const gtmIds = tagIds.filter(isGtmId);
  const gtagIds = tagIds.filter((id) => !isGtmId(id));

  if (gtmIds.length > 0) {
    pushDataLayer({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });

    let remainingGtmLoads = gtmIds.length;
    const handleGtmLoaded = () => {
      remainingGtmLoads -= 1;
      if (remainingGtmLoads <= 0) {
        // Give GTM & Tag Assistant debug bridge 250ms to attach before firing page_view
        window.setTimeout(() => markScriptsReady(), 250);
      }
    };

    for (const gtmId of gtmIds) {
      injectScript(
        `maison-gtm-script-${gtmId}`,
        `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`,
        undefined,
        handleGtmLoaded,
      );
    }

    // Fallback if any GTM script is blocked or slow
    fallbackTimer = window.setTimeout(() => markScriptsReady(), 1500);
  }

  const primaryGtagId = gtagIds[0];
  if (primaryGtagId) {
    if (!window.gtag) {
      window.gtag = function gtag() {
        window.dataLayer = window.dataLayer || [];
        // gtag.js requires the Arguments object, not a plain rest array
        (window.dataLayer as unknown[]).push(arguments);
      };
    }
    injectScript(
      "maison-google-tag",
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`,
    );
    window.gtag("js", new Date());
    for (const gtagId of gtagIds) {
      window.gtag("config", gtagId, { send_page_view: false });
    }
  }

  // 3. TikTok Pixel
  if (normalizedConfig.tiktokPixelId) {
    if (!window.ttq) {
      injectScript(
        "maison-tiktok-pixel",
        "",
        `!function (w, d, t) {
          w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
        }(window, document, 'ttq');`,
      );
    }
    window.ttq?.load?.(normalizedConfig.tiktokPixelId);
  }

  if (gtmIds.length === 0) {
    markScriptsReady();
  }
}

export function trackPageView() {
  runWhenReady(() => {
    firePageViewEvents();
  });
}

export function trackViewItem(product: Product) {
  runWhenReady(() => {
    if (activeConfig.metaPixelId) {
      window.fbq?.("track", "ViewContent", {
        content_ids: [product.id],
        content_name: product.name,
        content_type: "product",
        value: product.price,
        currency: "USD",
      });
    }

    if (activeConfig.googleTagId) {
      const ecommerce = {
        currency: "USD",
        value: product.price,
        items: [
          {
            item_id: product.id,
            item_name: product.name,
            item_category: product.category,
            price: product.price,
            quantity: 1,
          },
        ],
      };
      pushDataLayer({ event: "view_item", ecommerce });
      if (hasDirectGtag(activeConfig.googleTagId)) {
        window.gtag?.("event", "view_item", ecommerce);
      }
    }

    if (activeConfig.tiktokPixelId) {
      window.ttq?.track?.("ViewContent", {
        content_id: product.id,
        content_name: product.name,
        quantity: 1,
        price: product.price,
        value: product.price,
        currency: "USD",
      });
    }
  });
}

export function trackAddToCart(product: Product, quantity = 1) {
  runWhenReady(() => {
    const value = product.price * quantity;

    if (activeConfig.metaPixelId) {
      window.fbq?.("track", "AddToCart", {
        content_ids: [product.id],
        content_name: product.name,
        content_type: "product",
        value,
        currency: "USD",
      });
    }

    if (activeConfig.googleTagId) {
      const ecommerce = {
        currency: "USD",
        value,
        items: [
          {
            item_id: product.id,
            item_name: product.name,
            item_category: product.category,
            price: product.price,
            quantity,
          },
        ],
      };
      pushDataLayer({ event: "add_to_cart", ecommerce });
      if (hasDirectGtag(activeConfig.googleTagId)) {
        window.gtag?.("event", "add_to_cart", ecommerce);
      }
    }

    if (activeConfig.tiktokPixelId) {
      window.ttq?.track?.("AddToCart", {
        content_id: product.id,
        content_name: product.name,
        quantity,
        price: product.price,
        value,
        currency: "USD",
      });
    }
  });
}

export function trackViewCart(
  items: Array<{ productId: string; name: string; price: number; quantity: number }>,
  total: number,
) {
  if (items.length === 0) return;
  runWhenReady(() => {
    if (activeConfig.googleTagId) {
      const ecommerce = {
        currency: "USD",
        value: total,
        items: items.map((i) => ({
          item_id: i.productId,
          item_name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
      };
      pushDataLayer({ event: "view_cart", ecommerce });
      if (hasDirectGtag(activeConfig.googleTagId)) {
        window.gtag?.("event", "view_cart", ecommerce);
      }
    }
  });
}

export function trackBeginCheckout(
  items: Array<{ productId: string; name: string; price: number; quantity: number }>,
  total: number,
) {
  if (items.length === 0) return;
  runWhenReady(() => {
    if (activeConfig.metaPixelId) {
      window.fbq?.("track", "InitiateCheckout", {
        content_ids: items.map((i) => i.productId),
        num_items: items.reduce((sum, i) => sum + i.quantity, 0),
        value: total,
        currency: "USD",
      });
    }

    if (activeConfig.googleTagId) {
      const ecommerce = {
        currency: "USD",
        value: total,
        items: items.map((i) => ({
          item_id: i.productId,
          item_name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
      };
      pushDataLayer({ event: "begin_checkout", ecommerce });
      if (hasDirectGtag(activeConfig.googleTagId)) {
        window.gtag?.("event", "begin_checkout", ecommerce);
      }
    }

    if (activeConfig.tiktokPixelId) {
      window.ttq?.track?.("InitiateCheckout", {
        content_id: items.map((i) => i.productId).join(","),
        quantity: items.reduce((sum, i) => sum + i.quantity, 0),
        value: total,
        currency: "USD",
      });
    }
  });
}

export function trackPurchase(order: Order) {
  runWhenReady(() => {
    const eventId = order.orderNumber || order.id;

    if (activeConfig.metaPixelId) {
      window.fbq?.(
        "track",
        "Purchase",
        {
          value: order.total,
          currency: "USD",
          content_ids: order.items.map((i) => i.productId),
          content_type: "product",
          num_items: order.items.reduce((sum, i) => sum + i.quantity, 0),
        },
        { eventID: eventId },
      );
    }

    if (activeConfig.googleTagId) {
      const ecommerce = {
        transaction_id: eventId,
        value: order.total,
        currency: "USD",
        items: order.items.map((i) => ({
          item_id: i.productId,
          item_name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
      };
      pushDataLayer({
        event: "purchase",
        event_id: eventId,
        customer_email: order.customerEmail,
        customer_phone: order.customerPhone,
        ecommerce,
      });
      if (hasDirectGtag(activeConfig.googleTagId)) {
        window.gtag?.("event", "purchase", ecommerce);
      }
    }

    if (activeConfig.tiktokPixelId) {
      window.ttq?.track?.(
        "CompletePayment",
        {
          value: order.total,
          currency: "USD",
          content_id: order.items.map((i) => i.productId).join(","),
        },
        { event_id: eventId },
      );
    }
  });
}