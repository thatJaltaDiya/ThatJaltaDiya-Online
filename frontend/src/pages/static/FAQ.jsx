import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export function FAQ() {
  const faqs = [];

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | That Jalta Diya</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="text-center space-y-3">
          <Badge variant="butter" tilt={true}>FAQ</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-primary">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="space-y-4">
          {faqs.length === 0 ? (
            <Card className="p-8 bg-white text-center space-y-2">
              <p className="text-sm sm:text-base font-semibold text-primary/80">
                FAQs coming soon.
              </p>
              <p className="text-xs sm:text-sm text-primary/65 font-medium">
                Have a question right now?{' '}
                <Link to="/contact" className="font-bold text-accent underline hover:text-primary transition-colors">
                  Contact us
                </Link>
                .
              </p>
            </Card>
          ) : (
            faqs.map((faq, idx) => (
              <Card key={idx} className="p-6 bg-white space-y-2">
                <h3 className="font-editorial text-base sm:text-lg font-bold text-primary">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-primary/80 leading-relaxed font-medium">
                  {faq.a}
                </p>
              </Card>
            ))
          )}
        </div>
      </div>
    </>
  );
}
