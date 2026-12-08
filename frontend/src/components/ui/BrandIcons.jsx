import React from 'react';

export function InstagramLogo({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppLogo({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.24.68-1.41 1.31-1.95 1.39-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.01.9 2.15.07.15.12.32.02.51-.1.2-.14.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.6 1.98 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function UpiLogo({ className = 'h-6 w-auto' }) {
  return (
    <svg
      viewBox="0 0 64 26"
      role="img"
      aria-label="UPI"
      className={className}
    >
      <rect width="64" height="26" rx="5" fill="#FFFFFF" />
      <text
        x="10"
        y="17.5"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="13"
        fill="#1E293B"
      >
        UPI
      </text>
      <polygon points="41,6 49,13 41,20" fill="#F97316" />
      <polygon points="47,6 55,13 47,20" fill="#16A34A" />
    </svg>
  );
}

export function VisaLogo({ className = 'h-6 w-auto' }) {
  return (
    <svg
      viewBox="0 0 54 26"
      role="img"
      aria-label="Visa"
      className={className}
    >
      <rect width="54" height="26" rx="5" fill="#FFFFFF" />
      <text
        x="27"
        y="17.5"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="13"
        letterSpacing="0.6"
        fill="#1A1F71"
      >
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogo({ className = 'h-6 w-auto' }) {
  return (
    <svg
      viewBox="0 0 42 26"
      role="img"
      aria-label="Mastercard"
      className={className}
    >
      <rect width="42" height="26" rx="5" fill="#FFFFFF" />
      <circle cx="16.5" cy="13" r="6.5" fill="#EB001B" />
      <circle cx="25.5" cy="13" r="6.5" fill="#F79E1B" fillOpacity="0.9" />
    </svg>
  );
}

export function RuPayLogo({ className = 'h-6 w-auto' }) {
  return (
    <svg
      viewBox="0 0 64 26"
      role="img"
      aria-label="RuPay"
      className={className}
    >
      <rect width="64" height="26" rx="5" fill="#FFFFFF" />
      <text
        x="27"
        y="17"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="11.5"
        fill="#1D3572"
      >
        RuPay
      </text>
      <polygon points="50,7 57,13 50,19" fill="#F26522" />
      <polygon points="53.5,7 60.5,13 53.5,19" fill="#008C45" />
    </svg>
  );
}
