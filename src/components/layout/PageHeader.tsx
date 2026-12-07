import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { MEDIA } from "@/constants/media";
import { getDictionary } from "@/i18n/server";
import type { BreadcrumbItem } from "@/types";

interface PageHeaderProps {
  title: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  /** One short line under the title. */
  intro?: string;
  /** Banner photo; defaults to the shared inner-page banner. */
  image?: string;
  /** Describes the banner photo; defaults to the shared banner's description. */
  imageAlt?: string;
  /** Focal point kept in view when the screen crops the photo (CSS object-position). */
  imagePosition?: string;
  /** Muted background loop; the banner photo shows while it loads and when it is `null`. */
  video?: string | null;
  /** Call to action under the breadcrumb (e.g. "Request a Quote"). */
  children?: ReactNode;
}

/**
 * Inner-page banner: photo (or video), title, breadcrumb, optional intro and CTA.
 * Full-screen height with a cap (see `.page-header` in nigat.css); on narrow
 * screens the photo is trimmed around `imagePosition`.
 */
export async function PageHeader({
  title,
  breadcrumbs,
  intro,
  image = MEDIA.pageHeaderImage,
  imageAlt,
  imagePosition = MEDIA.pageHeaderFocus,
  video,
  children,
}: PageHeaderProps) {
  const t = await getDictionary();
  return (
    <div className={video ? "page-header page-header-video dark-section" : "page-header dark-section"}>
      <Image
        src={image}
        alt={imageAlt ?? t.images.pageHeader}
        fill
        preload
        sizes="100vw"
        className="page-header-image"
        style={{ objectPosition: imagePosition }}
      />
      {video && (
        <div className="page-header-bg-video">
          <BackgroundVideo src={video} poster={image} />
        </div>
      )}
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="page-header-box">
              <h1 className="text-anime-style-3">{title}</h1>
              {breadcrumbs && (
                <nav className="wow fadeInUp" aria-label={t.common.breadcrumb}>
                  <ol className="breadcrumb">
                    {breadcrumbs.map((crumb) =>
                      crumb.href ? (
                        <li key={crumb.label} className="breadcrumb-item">
                          <Link href={crumb.href}>{crumb.label}</Link>
                        </li>
                      ) : (
                        <li key={crumb.label} className="breadcrumb-item active" aria-current="page">
                          {crumb.label}
                        </li>
                      ),
                    )}
                  </ol>
                </nav>
              )}
              {intro && (
                <p className="page-header-intro wow fadeInUp" data-wow-delay="0.2s">
                  {intro}
                </p>
              )}
              {children && (
                <div className="page-header-actions wow fadeInUp" data-wow-delay="0.4s">
                  {children}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
