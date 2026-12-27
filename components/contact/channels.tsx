"use client";

import { AnimatedIcon } from "@/components/ui/animated-icon";
import { CONTACT_CHANNELS_COPY } from "@/lib/data/contact";

import { useEffect, useRef, useState } from "react";
import { BUSINESS_ENTITY, SITE } from "@/lib/data/site";
import { AnimatedMail } from "@/components/ui/animated-icons/convenience-icons";
import { WhatsAppIcon } from "@/components/contact/whatsapp-icon";
import { ArrowRightIcon } from "@animateicons/react/lucide/arrow-right-icon";
import { ArrowUpRightIcon } from "@animateicons/react/lucide/arrow-up-right-icon";
import { CheckIcon } from "@animateicons/react/lucide/check-icon";
import { CopyIcon } from "@animateicons/react/lucide/copy-icon";
import { InstagramIcon } from "@animateicons/react/lucide/instagram-icon";
import { LinkedinIcon } from "@animateicons/react/lucide/linkedin-icon";
import { PhoneIcon } from "@animateicons/react/lucide/phone-icon";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ElementType } from "react";

type SocialChannel = {
  label: string;
  href: string;
  icon: ElementType;
  iconClassName: string;
  iconContainerClassName: string;
  hoverClassName: string;
};

const SOCIAL_CHANNELS = ([
  {
    label: CONTACT_CHANNELS_COPY.linkedin,
    href: SITE.linkedin,
    icon: LinkedinIcon,
    iconClassName: "text-linkedin",
    iconContainerClassName: "border-sky-100 bg-sky-50",
    hoverClassName: "hover:border-sky-200",
  },
  {
    label: CONTACT_CHANNELS_COPY.instagram,
    href: SITE.instagram,
    icon: InstagramIcon,
    iconClassName: "text-instagram",
    iconContainerClassName: "border-pink-100 bg-pink-50",
    hoverClassName: "hover:border-pink-200",
  },
] satisfies SocialChannel[]).filter((channel) => channel.href);

export function Channels() {
  const mapQuery = encodeURIComponent(SITE.contactMapQuery);
  const telephoneHref = `tel:${SITE.phone.replace(/\s+/g, "")}`;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const handleCopyEmail = async () => {
    if (!SITE.email) return;
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopiedEmail(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <Card className="flex flex-col gap-6 bg-transparent border-none shadow-none p-0 text-left">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Badge variant="outline" size="lg">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
            {CONTACT_CHANNELS_COPY.directEngineeringChannels}</Badge>
        </div>
        <CardTitle as="h2" className="text-xl sm:text-2xl">{CONTACT_CHANNELS_COPY.directExecutiveLine}</CardTitle>
        <CardDescription>
          {CONTACT_CHANNELS_COPY.skipAccountManagersConnectDirectlyWith}</CardDescription>
      </CardHeader>

      <CardContent className="gap-4">
        {SITE.phone && (
          <a
            href={telephoneHref}
            data-analytics-location="contact"
            className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/30 transition-all duration-200 shadow-2xs hover:bg-card hover:border-primary/40 group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 transition-transform group-hover:scale-105">
                <AnimatedIcon icon={PhoneIcon} size={20} />
              </div>
              <div className="flex flex-col gap-0.5 truncate">
                <span className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider">
                  {CONTACT_CHANNELS_COPY.directExecutiveLine}
                </span>
                <span className="text-sm font-bold text-foreground transition-colors truncate group-hover:text-primary">
                  {SITE.phone}
                </span>
              </div>
            </div>
            <AnimatedIcon icon={ArrowRightIcon} size={16} className="text-muted-foreground transition-all group-hover:text-primary group-hover:translate-x-1" />
          </a>
        )}

        {SITE.email && (
          <div className="flex items-center justify-between gap-2 p-4 rounded-xl border border-border bg-muted/30 transition-all duration-200 shadow-2xs hover:bg-card hover:border-primary/40 group">
            <a
              href={`mailto:${SITE.email}`}
              data-analytics-location="contact"
              className="flex items-center gap-4 flex-1 min-w-0"
            >
              <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 transition-transform group-hover:scale-105">
                <AnimatedMail size={20} />
              </div>
              <div className="flex flex-col gap-0.5 truncate">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    {CONTACT_CHANNELS_COPY.directEmail}</span>
                  {SITE.responseTime && <Badge variant="emerald" size="sm">{SITE.responseTime}</Badge>}
                </div>
                <span className="text-sm font-bold text-foreground transition-colors truncate group-hover:text-primary">
                  {SITE.email}
                </span>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={copiedEmail ? CONTACT_CHANNELS_COPY.emailCopied : CONTACT_CHANNELS_COPY.copyEmailToClipboard}
              aria-label={copiedEmail ? CONTACT_CHANNELS_COPY.emailCopied : CONTACT_CHANNELS_COPY.copyEmailToClipboard}
              className="p-2 rounded-lg text-muted-foreground transition-colors cursor-pointer shrink-0 hover:text-primary hover:bg-primary/10"
            >
              {copiedEmail ? <AnimatedIcon icon={CheckIcon} size={16} className="text-primary" /> : <AnimatedIcon icon={CopyIcon} size={16} />}
            </button>
          </div>
        )}

        {SITE.whatsapp && (
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="contact"
            className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/30 transition-all duration-200 shadow-2xs hover:bg-card hover:border-emerald-500/40 group"
          >
            <div className="flex items-center gap-4">
              <div className="size-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/60 transition-transform group-hover:scale-105">
                <WhatsAppIcon className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    {CONTACT_CHANNELS_COPY.instantConsultation}</span>
                  {SITE.availability && (
                    <Badge variant="emerald" size="sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {SITE.availability}
                    </Badge>
                  )}
                </div>
                <span className="text-sm font-bold text-foreground transition-colors group-hover:text-emerald-700">
                  {CONTACT_CHANNELS_COPY.chatOnWhatsapp}</span>
              </div>
            </div>
            <AnimatedIcon icon={ArrowRightIcon} size={16} className="text-muted-foreground transition-all group-hover:text-emerald-600 group-hover:translate-x-1" />
          </a>
        )}
        {SOCIAL_CHANNELS.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-border pt-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-heading">
                {CONTACT_CHANNELS_COPY.socialTitle}
              </h3>
              <p className="text-xs text-muted-foreground">
                {CONTACT_CHANNELS_COPY.socialDescription}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${CONTACT_CHANNELS_COPY.visitProfile}: ${channel.label}`}
                  className={`group flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-4 transition-all duration-200 shadow-2xs hover:bg-card hover:shadow-card ${channel.hoverClassName}`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${channel.iconContainerClassName}`}>
                      <AnimatedIcon icon={channel.icon} size={18} className={channel.iconClassName} />
                    </span>
                    <span className="text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                      {channel.label}
                    </span>
                  </span>
                  <AnimatedIcon
                    icon={ArrowUpRightIcon}
                    size={16}
                    className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
        {SITE.contactAddress && (
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xs">
            <iframe
              src={`https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`}
              title={CONTACT_CHANNELS_COPY.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-56 w-full border-0 sm:h-64"
            />
            <div className="flex flex-col gap-2 border-t border-border p-4 text-sm">
              <span className="font-semibold text-heading">
                {BUSINESS_ENTITY.name}
              </span>
              <div className="flex flex-wrap gap-3 text-muted-foreground">
                <a href={telephoneHref} data-analytics-location="contact" className="font-medium text-primary hover:underline">
                  {CONTACT_CHANNELS_COPY.phone}: {SITE.phone}
                </a>
                <a
                  href={SITE.contactMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  {CONTACT_CHANNELS_COPY.openInMaps}
                </a>
              </div>
              <span className="text-muted-foreground">
                {CONTACT_CHANNELS_COPY.officeLocation}: {SITE.contactAddress}
              </span>
            </div>
          </div>
        )}
      </CardContent>


    </Card>
  );
}
