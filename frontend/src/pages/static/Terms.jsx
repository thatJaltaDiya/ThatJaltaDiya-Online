import React from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { PolicyPageShell } from '../../components/ui/PolicyPageShell.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export function Terms() {
  const { settings } = useSiteSettings();
  const storeName = settings.storeName || 'That Jalta Diya';

  return (
    <PolicyPageShell
      metaTitle={`Terms of Service | ${storeName}`}
      badge="LEGAL"
      badgeVariant="butter"
      heading="Terms of Service"
      customText={settings.termsPolicyText}
    >
      <Card className="p-8 bg-white space-y-4 text-xs sm:text-sm text-primary/85 leading-relaxed font-medium">
        <h3 className="font-editorial text-lg font-bold text-primary">1. Using Our Store</h3>
        <p>
          By visiting or placing an order on {storeName}, you agree to follow these terms and our store policies.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">2. Products &amp; Pricing</h3>
        <p>
          Because our candles, bouquets, and gifts are handcrafted, minor variations in color, shape, or appearance may occur. Product prices and availability may change at any time without prior notice.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">3. Orders &amp; Delivery</h3>
        <p>
          Please make sure your delivery address and contact information are accurate at checkout. Delivery timelines may vary depending on your location and courier availability.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">4. Candle Safety</h3>
        <p>
          Please burn candles responsibly. Never leave a lit candle unattended, and keep it away from flammable objects, children, and pets.
        </p>
      </Card>
    </PolicyPageShell>
  );
}
