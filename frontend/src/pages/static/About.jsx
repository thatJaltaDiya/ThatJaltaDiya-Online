import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Heart } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export function About() {
  return (
    <>
      <Helmet>
        <title>Our Story &amp; About Us | That Jalta Diya</title>
        <meta
          name="description"
          content="About ThatJaltaDiya — a homegrown creative gifting brand creating handmade candles, bouquets, personalised hampers, and curated gifts."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="text-center space-y-3">
          <Badge variant="butter" tilt={true}>ABOUT THATJALTADIYA</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-primary">
            About Us
          </h1>
        </div>

        <Card className="p-6 sm:p-8 bg-surface space-y-4 text-sm sm:text-base text-primary/85 leading-relaxed font-medium">
          <p>
            At <strong>ThatJaltaDiya</strong>, we believe that the smallest gestures can create the biggest smiles.
          </p>
          <p>
            We are a homegrown creative gifting brand bringing happiness to everyday moments through handcrafted candles, beautiful bouquets, personalised hampers, accessories and thoughtfully curated gifts.
          </p>
          <p>
            Every product we create carries a little bit of creativity, care and love. From tiny surprises to unforgettable celebrations, we want to make gifting more personal, meaningful and memorable.
          </p>
          <p>
            We aren&apos;t just selling products; we&apos;re helping you turn feelings into little bundles of happiness.
          </p>
          <p className="font-semibold text-primary flex items-center gap-1.5">
            <span>Because every occasion deserves a little something special.</span>
            <Heart className="w-4 h-4 text-accent fill-accent flex-shrink-0" aria-hidden="true" />
          </p>
        </Card>

        <Card className="p-6 sm:p-8 bg-white space-y-4 text-sm sm:text-base text-primary/85 leading-relaxed font-medium">
          <h2 className="font-editorial text-2xl sm:text-3xl font-extrabold text-primary">
            Our Story
          </h2>
          <p>Every big dream starts with a small idea.</p>
          <p>
            ThatJaltaDiya began with a simple thought: what if we could turn creativity into something that makes people happy?
          </p>
          <p>
            What started as a small passion for making handmade products slowly became something much bigger. From experimenting with candles and creating little bouquets to putting together thoughtful hampers, every creation became a step towards building a brand of our own.
          </p>
          <p>
            There were late nights, endless experiments, packaging struggles, first orders, happy customers and countless lessons along the way.
          </p>
          <p>
            We built this brand one creation at a time, learning, growing and putting a little piece of ourselves into everything we make.
          </p>
          <p>
            Today, ThatJaltaDiya is our little world of creativity, where every candle tells a story, every bouquet carries a feeling and every hamper is packed with love.
          </p>
          <p>
            We may be a small business, but our dream is big: to make people feel special, one little gift at a time.
          </p>
          <p>
            Thank you for being a part of our journey. When you shop small, you become a part of someone&apos;s big dream.
          </p>
          <p className="pt-2 font-bold text-primary">
            With love,
            <br />
            <span className="inline-flex items-center gap-1.5">
              <span>Team ThatJaltaDiya</span>
              <Heart className="w-4 h-4 text-accent fill-accent flex-shrink-0" aria-hidden="true" />
            </span>
          </p>
        </Card>
      </div>
    </>
  );
}
