// 📖 Docs: obsidian/frontend/home-blocks.md → "Archive"

import type { ReactNode } from "react";

import { Cta } from "@/components/ui/cta";
import { SECTION_EYEBROW, SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { clinicData } from "@/data/mocks/archive";
import { publicEnv } from "@/env";
import { siteConfig, type OpeningHours, type Weekday } from "@/lib/site";

import { ClinicMap } from "./map";

const SHORT: Record<Weekday, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

const clock = (hhmm: string) => {
  const [hourText, minuteText] = hhmm.split(":");
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const twelve = hour % 12 || 12;
  return minute ? `${twelve}:${String(minute).padStart(2, "0")} ${suffix}` : `${twelve} ${suffix}`;
};

const formatHours = (rows: readonly OpeningHours[]) =>
  rows
    .map((row) => {
      const first = SHORT[row.days[0]];
      const last = SHORT[row.days[row.days.length - 1]];
      const days = row.days.length > 1 ? `${first} – ${last}` : first;
      return `${days} · ${clock(row.opens)} – ${clock(row.closes)}`;
    })
    .join(", ");

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-4 shrink-0 text-tomato" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const PinIcon = () => (
  <Icon>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </Icon>
);
const ClockIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);
const PhoneIcon = () => (
  <Icon>
    <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
  </Icon>
);

/** One fact: a muted label with its icon on the left, the value on the right, a hairline under. */
const Row = ({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) => (
  <div className="grid grid-cols-1 gap-1 border-b border-line py-4 first:pt-0 sm:grid-cols-[8rem_1fr] sm:gap-4">
    <dt className="flex items-center gap-2 text-muted">
      {icon}
      {label}
    </dt>
    <dd className="m-0">{children}</dd>
  </div>
);

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-3.5 shrink-0 text-tomato" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const List = ({ title, items }: { title: string; items: readonly string[] }) => (
  <div>
    <h4 className="m-0 font-sans text-body-s font-semibold text-muted">{title}</h4>
    <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 font-sans text-body-s">
          <Check />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

/**
 * Visit us — the Pattoor clinic, one card-free block on surface, ruled with
 * hairlines (from 1024 side by side): the badge, name, description and the
 * two buttons on the left (5 of 12); address, hours and phone as label / value
 * rows on the right (7). Then the map
 * (`map.tsx`): a quiet greyscale Google map with our own pin, feathered into
 * the ground on every side — Specialties and We treat sit on its long faded
 * left side (under it on phones) — with Get directions and Open in Google Maps under
 * it. Facts come from the site config.
 */
export const Archive = () => {
  const { organization } = siteConfig;
  const place = organization.address;
  const address = place
    ? `Mendify Clinic, ${place.streetAddress}, ${place.addressLocality}, ${place.addressRegion} ${place.postalCode}`
    : clinicData.name;
  const phone = organization.telephone ?? "";
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  const hours = formatHours(organization.openingHours);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const geo = organization.geo;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(geo ? `${geo.latitude},${geo.longitude}` : address)}`;

  return (
    <section id="archive" aria-labelledby="archive-title" data-bleed className="bg-surface px-page py-section">
      <div className="mx-auto max-w-[75rem]">
        <RevealGroup className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-gutter">
          <div className="lg:col-span-7">
            <RevealItem>
              <p className={SECTION_EYEBROW}>{clinicData.label}</p>
            </RevealItem>
            <RevealItem delay={60}>
              <h2 id="archive-title" className={`${SECTION_TITLE} mt-2`}>
                {clinicData.title}
              </h2>
            </RevealItem>
          </div>
          <RevealItem delay={120} className="lg:col-span-5 lg:pb-1">
            <p className={SECTION_LEAD}>{clinicData.lead}</p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup
          as="article"
          aria-labelledby="clinic-name"
          className="mt-stack grid grid-cols-1 gap-x-gutter gap-y-8 border-t border-line pt-8 lg:grid-cols-12 lg:pt-10"
        >
          {/* Left: who and where, and the two ways in. */}
          <RevealItem className="flex flex-col lg:col-span-5 lg:pr-6">
            <p className="m-0 inline-flex items-center gap-2 self-start font-sans text-body-s font-semibold text-tomato">
              <span aria-hidden className="size-2 rounded-full bg-tomato" />
              {clinicData.badge}
            </p>
            <h3 id="clinic-name" className="m-0 mt-3 font-sans text-title-m font-semibold tracking-tight">
              {clinicData.name}
            </h3>
            <p className="m-0 mt-3 font-sans text-body-s leading-relaxed text-pretty text-muted">{clinicData.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Cta href={clinicData.details.href}>{clinicData.details.label}</Cta>
              <Cta href={tel} variant="secondary" arrow={false}>
                {clinicData.call}
              </Cta>
            </div>
          </RevealItem>

          {/* Right: the facts as hairline-ruled rows, then what the clinic offers. */}
          <RevealItem delay={80} className="min-w-0 lg:col-span-7">
            <dl className="m-0 font-sans text-body-s">
              <Row label={clinicData.facts.address} icon={<PinIcon />}>
                <address className="not-italic">{address}</address>
              </Row>
              <Row label={clinicData.facts.hours} icon={<ClockIcon />}>
                {hours}
              </Row>
              <Row label={clinicData.facts.phone} icon={<PhoneIcon />}>
                <a href={tel} className="focus-ring rounded-sm font-semibold no-underline">
                  {phone}
                </a>
              </Row>
            </dl>
          </RevealItem>

          {/* The map has no box: it fades into the section on every side, with the way there under it. */}
          <RevealItem delay={160} className="mt-4 lg:col-span-12">
            <div data-map-hover className="md:relative">
              <div className="relative -mx-page h-[18rem] md:h-[24rem] lg:mx-0 lg:h-[28rem]">
                <ClinicMap apiKey={publicEnv.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY} lat={geo?.latitude} lng={geo?.longitude} />
              </div>
              {/* What the clinic offers, on the map's long faded left side (under the map on phones). */}
              <div className="grid grid-cols-2 gap-6 pb-8 md:absolute md:inset-y-0 md:left-0 md:w-[46%] md:content-center md:pb-0 lg:w-[40%]">
                <List title={clinicData.specialtiesLabel} items={clinicData.specialties} />
                <List title={clinicData.treatsLabel} items={clinicData.treats} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <Cta href={directions} external>
                {clinicData.map.directions}
              </Cta>
              <Cta href={maps} variant="link" external>
                {clinicData.map.open}
              </Cta>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
};
