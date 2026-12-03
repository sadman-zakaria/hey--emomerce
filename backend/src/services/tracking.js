import crypto from "crypto";
import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema(
  {
    key: { type: String, default: "default", unique: true },
    enabled: { type: Boolean, default: true },
    metaPixelId: { type: String, default: "" },
    metaCapiToken: { type: String, default: "" },
    metaTestEventCode: { type: String, default: "" },
    googleTagId: { type: String, default: "" },
    tiktokPixelId: { type: String, default: "" },
    tiktokAccessToken: { type: String, default: "" },
  },
  { timestamps: true },
);

const TrackingModel =
  mongoose.models.TrackingSettings ||
  mongoose.model("TrackingSettings", trackingSchema);

let memoryFallback = {
  enabled: true,
  metaPixelId: "",
  metaCapiToken: "",
  metaTestEventCode: "",
  googleTagId: "",
  tiktokPixelId: "",
  tiktokAccessToken: "",
};

function normalizeDoc(doc) {
  return {
    enabled: doc.enabled !== false,
    metaPixelId: String(doc.metaPixelId || "").trim(),
    metaCapiToken: String(doc.metaCapiToken || "").trim(),
    metaTestEventCode: String(doc.metaTestEventCode || "").trim(),
    googleTagId: String(doc.googleTagId || "").trim(),
    tiktokPixelId: String(doc.tiktokPixelId || "").trim(),
    tiktokAccessToken: String(doc.tiktokAccessToken || "").trim(),
  };
}

export async function getTrackingSettings() {
  if (mongoose.connection.readyState === 1) {
    let doc = await TrackingModel.findOne({ key: "default" }).lean();
    if (!doc) {
      doc = await TrackingModel.create({ key: "default" });
    }
    return normalizeDoc(doc);
  }
  return { ...memoryFallback };
}

export async function getPublicTrackingConfig() {
  const settings = await getTrackingSettings();
  // নিরাপত্তার জন্য CAPI/TikTok Access Token কখনোই ফ্রন্টএন্ডে পাঠানো হবে না
  return {
    enabled: settings.enabled,
    metaPixelId: settings.metaPixelId,
    googleTagId: settings.googleTagId,
    tiktokPixelId: settings.tiktokPixelId,
  };
}

export async function updateTrackingSettings(input = {}) {
  const clean = normalizeDoc(input);
  if (mongoose.connection.readyState === 1) {
    const updated = await TrackingModel.findOneAndUpdate(
      { key: "default" },
      { $set: { key: "default", ...clean } },
      { new: true, upsert: true },
    ).lean();
    return normalizeDoc(updated);
  }
  memoryFallback = { ...clean };
  return { ...memoryFallback };
}

function sha256(value) {
  if (!value) return undefined;
  const normalized = String(value).trim().toLowerCase();
  if (!normalized) return undefined;
  return crypto.createHash("sha256").update(normalized).digest("hex");
}

function normalizePhone(phone) {
  if (!phone) return undefined;
  const digits = String(phone).replace(/\D/g, "");
  return digits || undefined;
}

export async function sendServerPurchaseEvents(order, req = null) {
  try {
    const settings = await getTrackingSettings();
    if (!settings.enabled || !order) return;

    const eventId = String(order.orderNumber || order.id || Date.now());
    const eventTime = Math.floor(Date.now() / 1000);
    const totalValue = Number(order.total || 0);
    const currency = "USD";
    const clientIp =
      req?.headers?.["x-forwarded-for"]?.split(",")[0]?.trim() ||
      req?.socket?.remoteAddress ||
      undefined;
    const userAgent = req?.headers?.["user-agent"] || undefined;

    const hashedEmail = sha256(order.customerEmail);
    const hashedPhone = sha256(normalizePhone(order.customerPhone));

    // 1. Meta Conversions API (CAPI)
    if (settings.metaPixelId && settings.metaCapiToken) {
      const metaPayload = {
        data: [
          {
            event_name: "Purchase",
            event_time: eventTime,
            event_id: eventId,
            action_source: "website",
            user_data: {
              ...(hashedEmail ? { em: [hashedEmail] } : {}),
              ...(hashedPhone ? { ph: [hashedPhone] } : {}),
              ...(clientIp ? { client_ip_address: clientIp } : {}),
              ...(userAgent ? { client_user_agent: userAgent } : {}),
            },
            custom_data: {
              currency,
              value: totalValue,
              order_id: eventId,
              num_items: Array.isArray(order.items)
                ? order.items.reduce((sum, i) => sum + (i.quantity || 1), 0)
                : 1,
            },
          },
        ],
        ...(settings.metaTestEventCode
          ? { test_event_code: settings.metaTestEventCode }
          : {}),
      };

      const metaUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(
        settings.metaPixelId,
      )}/events?access_token=${encodeURIComponent(settings.metaCapiToken)}`;

      const metaRes = await fetch(metaUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(metaPayload),
      });
      if (!metaRes.ok) {
        const errText = await metaRes.text().catch(() => "");
        console.warn("[tracking] Meta CAPI error:", metaRes.status, errText);
      }
    }

    // 2. TikTok Events API
    if (settings.tiktokPixelId && settings.tiktokAccessToken) {
      const tiktokPayload = {
        pixel_code: settings.tiktokPixelId,
        event: "CompletePayment",
        event_id: eventId,
        timestamp: new Date().toISOString(),
        context: {
          user: {
            ...(hashedEmail ? { email: hashedEmail } : {}),
            ...(hashedPhone ? { phone_number: hashedPhone } : {}),
          },
          ...(clientIp ? { ip: clientIp } : {}),
          ...(userAgent ? { user_agent: userAgent } : {}),
        },
        properties: {
          currency,
          value: totalValue,
          order_id: eventId,
        },
      };

      const ttRes = await fetch(
        "https://business-api.tiktok.com/open_api/v1.3/event/track/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Access-Token": settings.tiktokAccessToken,
          },
          body: JSON.stringify(tiktokPayload),
        },
      );
      if (!ttRes.ok) {
        const errText = await ttRes.text().catch(() => "");
        console.warn("[tracking] TikTok Events API error:", ttRes.status, errText);
      }
    }
  } catch (error) {
    console.warn("[tracking] Server event failed:", error?.message || error);
  }
}