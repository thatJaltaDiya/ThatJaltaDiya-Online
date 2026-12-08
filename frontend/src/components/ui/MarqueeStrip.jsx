import React from 'react';

export function MarqueeStrip({
  text = "Handmade candles, crochet & gifts • Free delivery on all orders above ₹999 • Custom hampers on request • Order on WhatsApp 9007495070",
  className = "bg-accent text-white py-2.5",
}) {
  const items = Array(4).fill(text);

  return (
    <div className={`w-full overflow-hidden select-none border-y-2 border-border font-bold text-xs uppercase tracking-widest ${className}`}>
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((str, idx) => (
          <div key={idx} className="flex items-center gap-6 mx-4">
            <span>{str}</span>
            <span aria-hidden="true" className="text-butter">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
