import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';

/**
 * Shared layout for store policy pages that renders admin-customized text
 * when configured, falling back to default policy JSX when left blank.
 */
export function PolicyPageShell({
  metaTitle,
  badge,
  badgeVariant = 'accent',
  heading,
  customText,
  children,
}) {
  const trimmed = typeof customText === 'string' ? customText.trim() : '';

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <Badge variant={badgeVariant}>{badge}</Badge>
        <h1 className="font-editorial text-4xl font-extrabold text-primary">{heading}</h1>
        {trimmed ? (
          <Card className="p-6 sm:p-8 bg-white text-xs sm:text-sm text-primary/85 leading-relaxed font-medium whitespace-pre-line">
            {trimmed}
          </Card>
        ) : (
          children
        )}
      </div>
    </>
  );
}
