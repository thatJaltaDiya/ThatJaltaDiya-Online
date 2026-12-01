import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export function ReturnPolicy() {
  return (
    <>
      <Helmet>
        <title>Return and Refund Policy | That Jalta Diya</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <Badge variant="accent">STORE POLICIES</Badge>
        <h1 className="font-editorial text-4xl font-extrabold text-primary">
          Return &amp; Cancellation Policy
        </h1>

        <Card className="p-6 sm:p-8 bg-white space-y-5 text-xs sm:text-sm text-primary/85 leading-relaxed font-medium">
          <p>
            At <strong>ThatJaltaDiya</strong>, our goal is to provide you with high-quality products and exceptional customer service. We understand that a return or refund may occasionally be necessary, and we are here to assist you.
          </p>

          <div className="space-y-2">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
              🚨 Important Note on Customized Items
            </h2>
            <p>
              Most of our products are customized (e.g., engraved with a name or unique design) specifically for you. To ensure timely delivery, our team begins working on your order immediately after it is placed.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
              Cancellation Policy
            </h2>
            <p>
              We are generally unable to accept cancellations once an order is placed.
            </p>
            <p>
              However, all approved cancellations will be subject to a Non-Refundable Processing Fee. This fee will be a minimum of <strong>35% deducted from your paid amount</strong>.
            </p>
            <p className="font-bold text-primary">Why is this fee charged?</p>
            <p>
              This fee is not a penalty. It covers the non-refundable charges we pay to platforms and, more importantly, the costs associated with materials, labor, and administrative work that have already begun for your unique item.
            </p>
            <p>
              <strong>Note:</strong> Orders placed under partial payment or half payments through WhatsApp cannot be cancelled due to additional services provided, products set aside, and assistance provided.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-editorial text-base sm:text-lg font-bold text-primary">
              RTO &amp; Refused Deliveries
            </h3>
            <p>
              If a prepaid order is refused at the doorstep or cannot be delivered due to the customer&apos;s unavailability (RTO), a refund will be processed only after deducting:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Forward and reverse shipping charges</li>
              <li>Payment gateway fees</li>
              <li>Customization costs (40% deduction, depending on the product weight)</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
              Return Policy
            </h2>
            <p>
              <strong>Change of Mind:</strong> Due to the personalized nature of our products, returns or exchanges are not applicable for &quot;change of mind&quot; or if you no longer want the item.
            </p>
            <p>
              <strong>Defective or Wrong Item:</strong> If you receive a product that is damaged, defective, or incorrect, please contact us within <strong>24 hours of delivery</strong>.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-primary">
              📹 Mandatory: Parcel Opening Video
            </h2>
            <p>
              For any claim (such as receiving a damaged, defective, or incorrect item), a clear parcel opening video is mandatory and must be sent to our email at{' '}
              <a
                href="mailto:thatjaltadiya@gmail.com"
                className="font-bold text-accent underline hover:text-primary transition-colors"
              >
                thatjaltadiya@gmail.com
              </a>
              .
            </p>
            <p>
              The video must be continuous (no cuts or pauses) and must show:
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>The unopened package.</li>
              <li>All shipping labels.</li>
              <li>The act of opening the package.</li>
              <li>The product(s) inside.</li>
            </ol>
            <p>
              We will refund or redeliver the specific damaged or missing product.
            </p>
            <p>
              <strong>Please note:</strong> No claims for damaged or incorrect items will be processed without a valid parcel opening video.
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
