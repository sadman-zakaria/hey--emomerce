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
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ttq?: {
      load?: (id: string) => void;
      page?: () => void;
      track?: (event: string, data?: Record<string, unknown>, opts?: Record<string, unknown>) => void;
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

function canUseDom() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function injectScript(id: string, src: string, innerHTML?: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  if (src) script.src = src;
  if (innerHTML) script.innerHTML = innerHTML;
  document.head.appendChild(script);
}

export function initTrackingPixels(config: PublicTrackingConfig) {
  activeConfig = config;
  if (!canUseDom() || !config.enabled) return;

  const signature = JSON.stringify(config);
  if (window.__maisonTrackingInitialized === signature) return;
  window.__maisonTrackingInitialized = signature;

  // 1. Meta Pixel
  if (config.metaPixelId) {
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
    window.fbq?.("init", config.metaPixelId);
    window.fbq?.("track", "PageView");
  }

  // 2. Google Tag (GA4 / Google Ads)
  if (config.googleTagId) {
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }
    injectScript(
      "maison-google-tag",
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.googleTagId)}`,
    );
    window.gtag("js", new Date());
    window.gtag("config", config.googleTagId);
  }

  // 3. TikTok Pixel
  if (config.tiktokPixelId) {
    if (!window.ttq) {
      injectScript(
        "maison-tiktok-pixel",
        "",
        `!function (w, d, t) {
          w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
        }(window, document, 'ttq');`,
      );
    }
    window.ttq?.load?.(config.tiktokPixelId);
    window.ttq?.page?.();
  }
}

export function trackAddToCart(product: Product, quantity = 1) {
  if (!canUseDom() || !activeConfig.enabled) return;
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
    window.gtag?.("event", "add_to_cart", {
      currency: "USD",
      value,
      items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity }],
    });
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
}

export function trackPurchase(order: Order) {
  if (!canUseDom() || !activeConfig.enabled) return;
  const eventId = order.orderNumber || order.id;

  if (activeConfig.metaPixelId) {
    // একই eventID দেওয়ায় Meta CAPI-এর সাথে ডুপ্লিকেট হবে না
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
    window.gtag?.("event", "purchase", {
      transaction_id: eventId,
      value: order.total,
      currency: "USD",
      items: order.items.map((i) => ({
        item_id: i.productId,
        item_name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
    });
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
}