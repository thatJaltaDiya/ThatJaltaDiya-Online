import React from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { PolicyPageShell } from '../../components/ui/PolicyPageShell.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export function ReturnPolicy() {
  const { settings } = useSiteSettings();
  const supportEmail = settings.supportEmail || 'thatjaltadiya@gmail.com';
  const supportPhone = (settings.supportPhone || '').trim() || '9007495070';
  const storeName = settings.storeName || 'That Jalta Diya';

  return (
    <PolicyPageShell
      metaTitle={`Return & Refund Policy | ${storeName}`}
      badge="STORE POLICIES"
      badgeVariant="accent"
      heading="Return & Refund Policy"
      customText={settings.returnPolicyText}
    >
      <Card className="p-6 sm:p-8 bg-white space-y-5 text-xs sm:text-sm text-primary/85 leading-relaxed font-medium">
        <p>
          At <strong>{storeName}</strong>, we want you to love every piece you receive. Because our candles, crochet flowers, miniatures, and hampers are handmade in small batches, here is how we handle cancellations, returns, and replacements.
        </p>

        <div className="space-y-2">
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
            Handmade &amp; Customized Items
          </h2>
          <p>
            Most of our pieces are made to order or personalized specifically for you, and our team begins preparing your order soon after it is placed.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
            Cancellations
          </h2>
          <p>
            Once preparation begins, we are generally unable to cancel an order. If a cancellation is approved before dispatch, a processing fee (minimum 35% of the paid amount) is deducted to cover materials, handcraft labor, and non-refundable payment fees.
          </p>
          <p>
            <strong>Note:</strong> Custom orders placed with partial payment via WhatsApp cannot be cancelled once work has started.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-editorial text-base sm:text-lg font-bold text-primary">
            Refused or Undelivered Orders (RTO)
          </h3>
          <p>
            If a prepaid parcel is refused at delivery or returned due to customer unavailability, a refund is issued after deducting forward and return shipping charges, payment gateway fees, and customization costs (40% deduction depending on product weight).
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
            Damaged or Wrong Item
          </h2>
          <p>
            <strong>Change of Mind:</strong> Because items are handcrafted and personalized, returns or exchanges for a change of mind are not available.
          </p>
          <p>
            <strong>If something goes wrong:</strong> If your order arrives damaged or wrong, message us within <strong>48 hours</strong> with photos or an unboxing video, and we&apos;ll make it right with a refund or replacement.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
            Unboxing Video &amp; How to Reach Us
          </h2>
          <p>
            To help us resolve damage or missing-item claims quickly, please share a continuous unboxing video (no cuts or pauses) showing the unopened parcel, shipping label, opening process, and the item inside.
          </p>
          <p>
            Send your photos or video to{' '}
            <a
              href={`mailto:${supportEmail}`}
              className="font-bold text-accent underline hover:text-primary transition-colors"
            >
              {supportEmail}
            </a>{' '}
            or message us on WhatsApp at <strong>{supportPhone}</strong>.
          </p>
        </div>
      </Card>
    </PolicyPageShell>
  );
}
