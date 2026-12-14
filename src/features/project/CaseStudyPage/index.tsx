import Image from "next/image";

import { Badge } from "@/shared/components/Badge";
import { Icon } from "@/shared/components/Icon";
import { Tag } from "@/shared/components/Tag";
import { Footer } from "@/shared/layout/Footer";

import { Breadcrumb } from "../components/Breadcrumb";
import { Carousel } from "../components/Carousel";
import { ContributionList } from "../components/ContributionList";
import { ProjectInformationSection } from "../components/ProjectInformationSection";
import { ProjectTitle } from "../components/ProjectTitle";
import { ProjectPageShell } from "../ProjectPageShell";
import styles from "./style.module.css";

import type { ComponentProps, ReactNode } from "react";

interface CaseStudyPageProps {
  slug: "design-system" | "classcloud" | "etland";
  title: string;
  description: string;
  info: ComponentProps<typeof ProjectInformationSection>["items"];
  summary: {
    title: string;
    items: ComponentProps<typeof ContributionList>[];
  }[];
  banners: string[];
  sections: ComponentProps<typeof ProjectPageShell>["sections"];
  nextTitle: string;
  nextHref: string;
}

export function CaseStudyPage({
  slug,
  title,
  description,
  info,
  summary,
  banners,
  sections,
  nextTitle,
  nextHref,
}: CaseStudyPageProps) {
  const intro = (
    <>
      <div>
        <Breadcrumb href="/#project" />
        <ProjectTitle title={title} description={description} />
      </div>
      <div>
        <ProjectInformationSection align="row" inset items={info} />
        <div className={styles.summary}>
          {summary.map((group) => (
            <div className={styles.summaryGroup} key={group.title}>
              <h2 className="type-heading-xxs">{group.title}</h2>
              <div className={styles.summaryItems}>
                {group.items.map((item) => (
                  <ContributionList key={item.label} {...item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Carousel
        label={`${title} 화면 소개`}
        slides={banners.map((alt, index) => {
          const id = `banner-${String(index + 1).padStart(2, "0")}`;
          return {
            id,
            content: (
              <Image
                src={`/assets/pages/${slug}/${id}.png`}
                alt={alt}
                loading={index === 0 ? "eager" : undefined}
                width={1360}
                height={500}
                sizes="(max-width: 90rem) 100vw, 1360px"
                className={styles.image}
              />
            ),
          };
        })}
      />
    </>
  );
  return (
    <>
      <ProjectPageShell intro={intro} sections={sections} />
      <Footer
        variant="content"
        nextTitle={nextTitle}
        nextHref={nextHref}
        listHref="/#project"
      />
    </>
  );
}

export function CaseHeading({
  tag,
  title,
  description,
}: {
  tag?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className={styles.heading}>
      {tag && <Tag shape="square">{tag}</Tag>}
      <h2 className="type-heading-xs">{title}</h2>
      {description && <p className="type-body-m">{description}</p>}
    </header>
  );
}

export function CaseGallery({
  children,
  columns = 2,
  tone,
  flow = false,
}: {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
  tone?: "before" | "after" | "neutral";
  flow?: boolean;
}) {
  return (
    <div
      className={`${styles.gallery} ${styles[`columns${columns}`]} ${tone ? styles[tone] : ""} ${flow ? styles.flow : ""}`}
    >
      {children}
    </div>
  );
}

export function CaseSplit({ children }: { children: ReactNode }) {
  return <div className={styles.split}>{children}</div>;
}

export function CaseComparison({
  before,
  after,
}: {
  before: ReactNode;
  after: ReactNode;
}) {
  return (
    <div className={styles.comparison}>
      <div className={styles.comparisonItem}>
        <Badge variant="negative-tint">변경 전</Badge>
        {before}
      </div>
      <span className={styles.direction} aria-hidden="true">
        <Icon name="chevron-right" />
      </span>
      <div className={styles.comparisonItem}>
        <Badge variant="positive-tint">변경 후</Badge>
        {after}
      </div>
    </div>
  );
}

interface CaseImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  title?: string;
  caption?: string;
}

export function CaseImage({
  src,
  alt,
  width,
  height,
  title,
  caption,
}: CaseImageProps) {
  return (
    <figure className={styles.figure}>
      {(title || caption) && (
        <figcaption>
          {title && <strong className="type-subheading-s">{title}</strong>}
          {caption && <p className="type-body-m">{caption}</p>}
        </figcaption>
      )}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 36rem) 100vw, (max-width: 64rem) 65vw, 1138px"
        className={styles.image}
      />
    </figure>
  );
}

export function CaseGroup({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className={styles.group}>
      <h3 className="type-subheading-l">{title}</h3>
      {description && <p className="type-body-m">{description}</p>}
      {children}
    </div>
  );
}

export function CaseScope({
  title,
  highlight,
  items,
  note,
}: {
  title: string;
  highlight: string;
  items: ComponentProps<typeof ContributionList>[];
  note?: string;
}) {
  return (
    <div className={styles.scope}>
      <div className={styles.scopeTitle}>
        <h3 className="type-subheading-l">{title}</h3>
        <p className="type-subheading-s">{highlight}</p>
      </div>
      {items.map((item) => (
        <ContributionList key={item.label} {...item} />
      ))}
      {note && <p className="type-body-s">{note}</p>}
    </div>
  );
}
