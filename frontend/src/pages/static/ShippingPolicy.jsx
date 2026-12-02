import React from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { PolicyPageShell } from '../../components/ui/PolicyPageShell.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export function ShippingPolicy() {
  const { settings } = useSiteSettings();
  const storeName = settings.storeName || 'That Jalta Diya';

  return (
    <PolicyPageShell
      metaTitle={`Shipping Policy | ${storeName}`}
      badge="STORE POLICIES"
      badgeVariant="sage"
      heading="Shipping & Delivery Policy"
      customText={settings.shippingPolicyText}
    >
      <Card className="p-8 bg-white space-y-4 text-xs sm:text-sm text-primary/85 leading-relaxed font-medium">
        <h3 className="font-editorial text-lg font-bold text-primary">1. Dispatch Timelines</h3>
        <p>
          All {storeName} candles and bouquets are poured, set, and assembled by hand in our studio. Orders are prepared and handed over to our courier partners within <strong>2 to 4 business days</strong>.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">2. Shipping Charges</h3>
        <p>
          - Standard Courier Delivery: ₹{((settings.shippingFee ?? 0) / 100).toFixed(0)} across India
          {Number(settings.freeShippingThreshold) > 0
            ? ` (Free on orders ₹${(settings.freeShippingThreshold / 100).toFixed(0)}+)`
            : ' (Free delivery on all orders)'}
          .
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">3. Transit &amp; Couriers</h3>
        <p>
          We partner with reliable express couriers including Blue Dart, Delhivery, and DTDC. Once dispatched, a live tracking number and courier link is dispatched to your registered email and accessible in your customer dashboard.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">4. Heat &amp; Shock Protection</h3>
        <p>
          Candle wax is sensitive to temperature. We pack every bouquet with thermal-insulated wraps and custom honeycomb shock buffers so your gift arrives intact and pristine.
        </p>
      </Card>
    </PolicyPageShell>
  );
}
