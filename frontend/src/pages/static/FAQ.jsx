import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export function FAQ() {
  const faqs = [
    {
      q: '1. How can I place an order?',
      a: 'You can browse our website, select your favourite products, add them to your cart and complete the checkout process.',
    },
    {
      q: '2. Do you offer customisation?',
      a: 'Yes! We offer customisation on selected products, hampers, bouquets and gifts. Contact us with your requirements.',
    },
    {
      q: '3. What payment methods do you accept?',
      a: 'We accept online payments through our secure payment gateway.',
    },
    {
      q: '4. How long does it take to prepare an order?',
      a: 'Most orders are prepared within 1–3 working days. Customised orders may take additional time.',
    },
    {
      q: '5. How long does delivery take?',
      a: 'Delivery usually takes 5–7 working days, depending on your location and courier service.',
    },
    {
      q: '6. Do you deliver across India?',
      a: 'Yes! We deliver our products across India.',
    },
    {
      q: '7. Can I track my order?',
      a: 'Yes. Once your order is shipped, tracking details will be shared with you.',
    },
    {
      q: '8. Can I cancel or modify my order?',
      a: 'Orders can only be modified or cancelled before they are processed or dispatched. Contact us as soon as possible.',
    },
    {
      q: '9. Can I return or exchange a product?',
      a: 'Since our products are handmade and often customised, we do not accept returns or exchanges unless the product arrives damaged or incorrect.',
    },
    {
      q: '10. What if my order arrives damaged?',
      a: 'Please contact us within 24 hours of delivery with clear pictures or an unboxing video. We will help resolve the issue.',
    },
    {
      q: '11. Do you offer gift wrapping?',
      a: 'Yes! Our products are designed for gifting, and selected products come with beautiful gift packaging.',
    },
    {
      q: '12. Can I place bulk or corporate orders?',
      a: 'Absolutely! Contact us for bulk gifting, special occasions, events and customised orders.',
    },
    {
      q: '13. Are your products handmade?',
      a: 'Yes! Our products are handcrafted with love, care and attention to detail. Slight variations may occur, making every piece unique.',
    },
    {
      q: '14. How can I contact you for queries?',
      a: "You can reach us through our website's contact section or Instagram DM at @thatjaltadiya.",
    },
    {
      q: '15. Can I order a product that is currently out of stock?',
      a: 'Yes, you can contact us to check whether the product can be restocked or made on request.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | That Jalta Diya</title>
        <meta
          name="description"
          content="Frequently asked questions about ordering, customisation, delivery, returns, and handmade gifts at That Jalta Diya."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="text-center space-y-3">
          <Badge variant="butter" tilt={true}>FAQ</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-primary">
            Frequently Asked Questions (FAQs)
          </h1>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <Card key={faq.q} className="p-6 bg-white space-y-2">
              <h2 className="font-editorial text-base sm:text-lg font-bold text-primary">
                {faq.q}
              </h2>
              <p className="text-xs sm:text-sm text-primary/80 leading-relaxed font-medium">
                {faq.a}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
