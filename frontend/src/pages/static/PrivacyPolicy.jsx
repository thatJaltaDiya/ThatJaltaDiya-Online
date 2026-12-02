import React from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { PolicyPageShell } from '../../components/ui/PolicyPageShell.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export function PrivacyPolicy() {
  const { settings } = useSiteSettings();
  const storeName = settings.storeName || 'That Jalta Diya';
  const supportEmail = settings.supportEmail || 'thatjaltadiya@gmail.com';

  return (
    <PolicyPageShell
      metaTitle={`Privacy Policy | ${storeName}`}
      badge="PRIVACY"
      badgeVariant="sage"
      heading="Privacy Policy"
      customText={settings.privacyPolicyText}
    >
      <Card className="p-8 bg-white space-y-4 text-xs sm:text-sm text-primary/85 leading-relaxed font-medium">
        <h3 className="font-editorial text-lg font-bold text-primary">1. Information We Collect</h3>
        <p>
          We collect basic information you provide when creating an account or placing an order, including your name, email address, phone number, and delivery address.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">2. How We Use Your Information</h3>
        <p>
          Your details are used solely to process and deliver your orders, send order updates, and assist you with customer support. We do not sell or rent your personal information to third parties.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">3. Payments &amp; Security</h3>
        <p>
          All online payments are processed securely through trusted third-party payment providers. We do not store your credit card, debit card, or banking details.
        </p>

        <h3 className="font-editorial text-lg font-bold text-primary">4. Contact &amp; Data Requests</h3>
        <p>
          If you have any questions about your privacy or wish to update or delete your account information, please reach out to us at {supportEmail}.
        </p>
      </Card>
    </PolicyPageShell>
  );
}
