/**
 * Every photo and video on the site, in one place.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ STOCK = a template photo that must be replaced with Nigat's own photo     │
 * │ (Ethiopian crews, real projects). Drop the new file in public/images and  │
 * │ change the path here; nothing else needs to change.                       │
 * │ Videos stay `null` until Nigat sends footage: the page then shows the     │
 * │ photo instead, so no demo video from the template is ever loaded.         │
 * └──────────────────────────────────────────────────────────────────────────┘
 */
export const MEDIA = {
  /** Home hero background photo (STOCK). */
  heroImage: "/images/hero-african-crew.jpg",
  /** Home hero loop: muted MP4, 10–15 s, under ~3 MB (STOCK: the template demo clip; replace with Nigat footage). */
  heroVideo: "/videos/home-hero.mp4" as string | null,

  /** Inner-page banner photo (STOCK). */
  pageHeaderImage: "/images/page-header-african-crew.jpg",
  /** Services page banner loop: muted MP4, 10–15 s, under ~3 MB. */
  servicesVideo: null as string | null,

  /** Home intro and About "Our story" photo (STOCK). */
  aboutImage: "/images/about-african-engineer.jpg",
  /** About "Mission / Vision / Values" photo (STOCK). */
  missionImage: "/images/mission-african-builder.jpg",

  /** One photo per service category, see constants/services.ts (STOCK). */
  services: {
    "interior-finishing": "/images/service-interior-finishing.jpg",
    "floors-and-walls": "/images/service-floors-walls.jpg",
    "joinery-glass-metal": "/images/service-joinery.jpg",
    "renovation-building-services": "/images/service-renovation.jpg",
  },
} as const;
