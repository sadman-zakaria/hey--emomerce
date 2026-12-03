import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Activity, Loader2, Save, ShieldCheck } from "lucide-react";
import { useStore } from "@/lib/use-store";
import type { TrackingSettings } from "@/lib/tracking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/tracking")({
  component: AdminTrackingPage,
});

const EMPTY_SETTINGS: TrackingSettings = {
  enabled: true,
  metaPixelId: "",
  metaCapiToken: "",
  metaTestEventCode: "",
  googleTagId: "",
  tiktokPixelId: "",
  tiktokAccessToken: "",
};

function AdminTrackingPage() {
  const store = useStore();
  const [form, setForm] = useState<TrackingSettings>(EMPTY_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    store
      .getAdminTracking()
      .then((data) => {
        if (active) setForm(data);
      })
      .catch(() => {
        toast.error("Could not load tracking settings");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [store]);

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      const saved = await store.saveAdminTracking(form);
      setForm(saved);
      toast.success("Tracking & CAPI settings saved");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            Tracking &amp; Pixels
          </h1>
          <p className="mt-1 text-muted-foreground">
            Manage Meta Pixel, Meta Conversions API (CAPI), Google Tag, and TikTok Events API.
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-accent p-4 text-sm text-accent-foreground">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
        <p>
          Pixel IDs load automatically in your storefront header. Server API tokens stay encrypted
          on the backend and fire deduplicated <strong>Purchase</strong> events on every order.
        </p>
      </div>

      <form onSubmit={handleSave} className="mt-6 space-y-6">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
          <Checkbox
            id="tracking-enabled"
            checked={form.enabled}
            onCheckedChange={(checked) => setForm({ ...form, enabled: checked === true })}
          />
          <div>
            <Label htmlFor="tracking-enabled" className="text-sm font-medium">
              Enable all tracking scripts &amp; server events
            </Label>
            <p className="text-xs text-muted-foreground">
              Uncheck to temporarily pause all pixels and CAPI calls across the site.
            </p>
          </div>
        </div>

        {/* Meta Pixel & CAPI */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-xl">
              <Activity className="h-5 w-5 text-primary" /> Meta Pixel &amp; Conversions API (CAPI)
            </CardTitle>
            <CardDescription>
              Tracks PageView, AddToCart, and deduplicated browser + server Purchase events.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="meta-pixel-id">Meta Pixel ID</Label>
              <Input
                id="meta-pixel-id"
                placeholder="e.g. 123456789012345"
                value={form.metaPixelId}
                onChange={(e) => setForm({ ...form, metaPixelId: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meta-capi-token">Conversions API Access Token</Label>
              <Input
                id="meta-capi-token"
                type="password"
                placeholder="EAAB..."
                value={form.metaCapiToken}
                onChange={(e) => setForm({ ...form, metaCapiToken: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meta-test-code">Test Event Code (optional)</Label>
              <Input
                id="meta-test-code"
                placeholder="e.g. TEST12345 (remove after testing in Events Manager)"
                value={form.metaTestEventCode}
                onChange={(e) => setForm({ ...form, metaTestEventCode: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Google Tag */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl">Google Analytics 4 / Google Ads</CardTitle>
            <CardDescription>
              Injects the global gtag.js snippet into the head and tracks e-commerce conversions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="google-tag-id">Google Tag / Measurement ID</Label>
              <Input
                id="google-tag-id"
                placeholder="e.g. G-XXXXXXXXXX or AW-XXXXXXXXX"
                value={form.googleTagId}
                onChange={(e) => setForm({ ...form, googleTagId: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* TikTok Pixel & Events API */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl">TikTok Pixel &amp; Events API</CardTitle>
            <CardDescription>
              Tracks browser pixel events and server-side CompletePayment conversions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tiktok-pixel-id">TikTok Pixel ID</Label>
              <Input
                id="tiktok-pixel-id"
                placeholder="e.g. CXXXXXXXXXXXXXXXXX"
                value={form.tiktokPixelId}
                onChange={(e) => setForm({ ...form, tiktokPixelId: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tiktok-token">TikTok Events API Access Token</Label>
              <Input
                id="tiktok-token"
                type="password"
                placeholder="Paste your TikTok Events API token"
                value={form.tiktokAccessToken}
                onChange={(e) => setForm({ ...form, tiktokAccessToken: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} className="gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? "Saving..." : "Save tracking settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}