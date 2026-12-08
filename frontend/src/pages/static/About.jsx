import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export function About() {
  return (
    <>
      <Helmet>
        <title>Our Story | That Jalta Diya</title>
        <meta
          name="description"
          content="Our Story at That Jalta Diya — handmade candles, crochet flowers, miniature bouquets, and gift hampers."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="text-center space-y-3">
          <Badge variant="butter" tilt={true}>OUR STORY</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-primary">
            Our Story
          </h1>
        </div>

        <Card className="p-8 bg-white text-center space-y-2">
          <p className="text-sm sm:text-base font-semibold text-primary/80">
            Our Story coming soon.
          </p>
          <p className="text-xs sm:text-sm text-primary/65 font-medium">
            In the meantime, explore our{' '}
            <Link to="/shop" className="font-bold text-accent underline hover:text-primary transition-colors">
              catalog
            </Link>{' '}
            or{' '}
            <Link to="/contact" className="font-bold text-accent underline hover:text-primary transition-colors">
              get in touch
            </Link>
            .
          </p>
        </Card>
      </div>
    </>
  );
}
