import React from "react";
import { Helmet } from "react-helmet-async";
import { Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Badge } from "../../components/ui/Badge.jsx";
import { InstagramLogo, WhatsAppLogo } from "../../components/ui/BrandIcons.jsx";
import { useSiteSettings } from "../../context/SiteSettingsContext.jsx";

export function Contact() {
  const { settings } = useSiteSettings();
  const storeName = settings.storeName || "That Jalta Diya";
  const supportEmail = settings.supportEmail || "thatjaltadiya@gmail.com";
  const supportPhone = (settings.supportPhone || "").trim() || "9007495070";
  const waDigits = (() => {
    const digits = supportPhone.replace(/\D/g, "");
    return digits.length === 10 ? `91${digits}` : digits;
  })();

  return (
    <>
      <Helmet>
        <title>{`Contact Us | ${storeName}`}</title>
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center mb-8 max-w-xl mx-auto">
          <Badge variant="butter" className="mb-3">
            SUPPORT
          </Badge>
          <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-primary mb-3">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-primary/80 font-medium leading-relaxed">
            We&apos;d love to hear from you. For orders, custom gifts or any help, message us. We usually reply within a few hours.
          </p>
        </div>

        <div className="bg-surface rounded-2xl border border-border/20 shadow-sm p-6 sm:p-10 space-y-6 max-w-xl mx-auto">
          <div className="space-y-6 text-primary/90">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0 mt-0.5 text-emerald-700">
                <WhatsAppLogo className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <span className="block font-bold text-primary text-base sm:text-lg">
                  Phone / WhatsApp
                </span>
                <p className="text-primary/80 text-xs sm:text-sm font-medium">
                  For custom orders, order on WhatsApp using the WhatsApp number given below:
                </p>
                <a
                  href={`tel:${supportPhone.replace(/[^+\d]/g, "")}`}
                  className="text-primary text-base sm:text-lg font-semibold block break-all hover:text-accent transition-colors"
                >
                  {supportPhone}
                </a>
                <a
                  href={`https://wa.me/${waDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-white text-xs sm:text-sm font-bold shadow-pop-sm hover:bg-accent transition-colors"
                >
                  <WhatsAppLogo className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="block font-bold text-primary text-base sm:text-lg">
                  Email Support
                </span>
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-primary text-sm sm:text-base font-semibold block break-all hover:text-accent transition-colors"
                >
                  {supportEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div className="space-y-1">
                <span className="block font-bold text-primary text-base sm:text-lg">
                  Working Hours
                </span>
                <p className="text-primary/80 text-xs sm:text-sm font-medium">
                  Monday – Saturday: 10:00 AM – 7:00 PM IST
                </p>
                <p className="text-primary/65 text-xs font-medium">
                  Sunday replies may take a little longer.
                </p>
              </div>
            </div>

            <a
              href="https://www.instagram.com/thatjaltadiya/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 sm:gap-5 p-4 rounded-2xl border-2 border-border/20 bg-white hover:border-accent hover:shadow-pop-sm transition-all cursor-pointer"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent/10 group-hover:bg-accent group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 text-accent transition-colors">
                <InstagramLogo className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="space-y-1.5 min-w-0 flex-1">
                <span className="block font-bold text-primary text-base sm:text-lg">
                  Instagram
                </span>
                <p className="text-primary/80 text-xs sm:text-sm font-medium">
                  Visit our Instagram for more products &amp; latest creations:
                </p>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent text-white text-xs sm:text-sm font-bold shadow-pop-sm group-hover:bg-primary transition-colors">
                  <span>@thatjaltadiya</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            {settings.storeAddress && (
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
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
