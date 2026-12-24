"use client";

import { useEffect, useState } from "react";

export interface OfficialBadgeItem {
  id: string;
  href: string;
  src?: string;
  alt: string;
  title?: string;
  label?: string;
  width?: number;
  height?: number;
}

const DEFAULT_BADGES: OfficialBadgeItem[] = [
  {
    id: "twelve-tools",
    href: "https://twelve.tools",
    src: "https://twelve.tools/badge0-white.svg",
    alt: "Featured on Twelve Tools",
    width: 148,
    height: 40,
  },
  {
    id: "saascubes",
    href: "https://saascubes.com",
    src: "https://saascubes.com/images/badges/badge-light.png",
    alt: "Listed on SaaS Cubes",
    title: "Listed on SaaS Cubes",
    width: 148,
    height: 40,
  },
  {
    id: "saaslineup",
    href: "https://saaslineup.com/product/multirun?ref=badge",
    src: "https://saaslineup.com/badge/multirun.svg",
    alt: "Featured on SaaSLineup",
    title: "Featured on SaaSLineup",
    width: 148,
    height: 40,
  },
  {
    id: "realrank",
    href: "https://www.realrank.lol/listed/multirun.space",
    alt: "Listed on RealRank",
    title: "Listed on RealRank",
    label: "Listed on RealRank →",
  },
  {
    id: "webprojectlist",
    href: "https://www.webprojectlist.com/",
    src: "https://www.webprojectlist.com/static/backlink/webprojectlist_name_logo.6a3366e98900.webp",
    alt: "WebProjectList Badge",
    title: "WebProjectList",
    width: 148,
    height: 40,
  },
  {
    id: "sellwithboost",
    href: "https://sellwithboost.com",
    src: "https://sellwithboost.com/badge/listing.svg",
    alt: "Listed on Sell With boost",
    title: "Listed on Sell With boost",
    width: 148,
    height: 40,
  },
  {
    id: "scoutforge",
    href: "https://scoutforge.net/apps/multi-run---clone-apps--multiple-accounts?ref=badge",
    src: "https://scoutforge.net/badge/multi-run---clone-apps--multiple-accounts/image?theme=light&ref=notification",
    alt: "Multi Run - Clone Apps & Multiple Accounts on Scout Forge",
    title: "Trusted by Scout Forge",
    width: 148,
    height: 40,
  },
  {
    id: "fazier",
    href: "https://fazier.com/launches/multirun.space",
    src: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=neutral",
    alt: "Fazier badge",
    title: "Fazier",
    width: 148,
    height: 40,
  },
  {
    id: "startup-fame",
    href: "https://startupfa.me/s/multi-run?utm_source=multirun.space",
    src: "https://startupfa.me/badges/featured-badge.webp",
    alt: "Multi Run - Featured on Startup Fame",
    title: "Featured on Startup Fame",
    width: 148,
    height: 40,
  },
];

export function FeaturedListingBadges({
  badges = DEFAULT_BADGES,
  intervalMs = 4000,
}: {
  badges?: OfficialBadgeItem[];
  intervalMs?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = badges.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, count, intervalMs]);

  if (count === 0) return null;

  return (
    <div
      style={{ marginTop: 12, width: 148, overflow: "hidden" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        style={{
          display: "flex",
          transition: "transform 500ms ease-out",
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {badges.map((badge) => (
          <a
            key={badge.id}
            href={badge.href}
            target="_blank"
            rel="noopener noreferrer"
            title={badge.title}
            style={{
              display: "flex",
              height: 40,
              width: 148,
              flexShrink: 0,
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
            }}
          >
            {badge.label ? (
              <span
                style={{
                  display: "inline-flex",
                  height: 34,
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 6,
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  padding: "0 8px",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#1e293b",
                  whiteSpace: "nowrap",
                }}
              >
                {badge.label}
              </span>
            ) : (
              <img
                src={badge.src}
                alt={badge.alt}
                width={badge.width ?? 148}
                height={badge.height ?? 40}
                style={{
                  display: "block",
                  height: 40,
                  width: 148,
                  objectFit: "contain",
                }}
              />
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
