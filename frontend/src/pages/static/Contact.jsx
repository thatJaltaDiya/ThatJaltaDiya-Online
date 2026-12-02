import React from "react";
import { Helmet } from "react-helmet-async";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import { Badge } from "../../components/ui/Badge.jsx";
import { useSiteSettings } from "../../context/SiteSettingsContext.jsx";

export function Contact() {
  const { settings } = useSiteSettings();
  const storeName = settings.storeName || "That Jalta Diya";
  const supportEmail = settings.supportEmail || "thatjaltadiya@gmail.com";

  return (
    <>
      <Helmet>
        <title>{`Contact Us | ${storeName}`}</title>
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-8">
          <Badge variant="butter" className="mb-3">
            SUPPORT
          </Badge>
          <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-primary mb-3">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-primary/80 font-medium">
            If any help is required, please contact:
          </p>
        </div>

        <div className="bg-surface rounded-2xl border border-border/20 shadow-sm p-8 sm:p-10 space-y-6 max-w-xl mx-auto">
          <div className="space-y-6 text-primary/90">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="block font-bold text-primary text-lg sm:text-xl">
                  Customer Care
                </span>
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-primary text-base sm:text-lg font-semibold block break-all hover:text-accent transition-colors"
                >
                  {supportEmail}
                </a>
              </div>
            </div>

            {settings.supportPhone && (
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-primary text-base sm:text-lg">
                    Phone / WhatsApp
                  </span>
                  <span className="text-primary text-sm sm:text-base font-semibold block">
                    {settings.supportPhone}
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Instagram className="w-6 h-6 text-accent" />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="block font-bold text-primary text-base sm:text-lg">
                  Instagram
                </span>
                <p className="text-primary/80 text-xs sm:text-sm font-medium">
                  Visit our Instagram for more products &amp; latest creations:
                </p>
                <a
                  href="https://www.instagram.com/thatjaltadiya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent text-sm sm:text-base font-bold underline hover:text-primary transition-colors break-all"
                >
                  @thatjaltadiya
                </a>
              </div>
            </div>

            {settings.storeAddress && (
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-primary text-base sm:text-lg">
                    Studio Address
                  </span>
                  <span className="text-primary/85 text-sm font-medium block whitespace-pre-line">
                    {settings.storeAddress}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
