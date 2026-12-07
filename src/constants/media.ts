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
  /** Home hero loop: muted MP4, 10 to 15 s, under ~3 MB (STOCK: the template demo clip; replace with Nigat footage). */
  heroVideo: "/videos/home-hero.mp4" as string | null,

  /**
   * Inner-page banner photos (STOCK). Use landscape photos of about 16:9
   * (e.g. 1920 x 1080): on laptop and desktop screens the whole photo shows.
   */
  pageHeaderImage: "/images/page-hero.jpg",
  servicesHeaderImage: "/images/service-page-hero.jpg",
  contactHeaderImage: "/images/contact-us-page-hero.jpg",
  /**
   * Focal point of each banner photo ("x% y%"): the part kept in view when a
   * narrow screen (phones) has to trim the sides of the photo.
   */
  pageHeaderFocus: "72% 60%",
  servicesHeaderFocus: "62% 65%",
  contactHeaderFocus: "50% 50%",
  /** Link-preview image for social apps and search results (1200 x 630). */
  shareImage: "/images/og-image.jpg",
  /** Services page banner loop: muted MP4, 10 to 15 s, under ~3 MB. */
  servicesVideo: null as string | null,

  /** Home intro and About "Our story" photo (STOCK). */
  aboutImage: "/images/logo.png",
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
