"use client";

import { useEffect, useState } from "react";

import { Container } from "@/shared/components/Container";
import { TopButton } from "@/shared/components/TopButton";

import { QuickMenu } from "../components/QuickMenu";
import { ScrollProgress } from "../components/ScrollProgress";
import styles from "./style.module.css";

import type { ReactNode } from "react";

type Item = { href: string; number: string; label: string };

export function ProjectProgress({
  contentId,
  children,
}: {
  contentId: string;
  children: ReactNode;
}) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const content = document.getElementById(contentId);
    if (!content) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = content.getBoundingClientRect();
        const distance = Math.max(0, content.offsetHeight - window.innerHeight);
        setProgress(
          distance
            ? Math.max(0, Math.min(100, (-rect.top / distance) * 100))
            : 100,
        );
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(content);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, [contentId]);
  return (
    <>
      <div className={styles.progress}>
        <ScrollProgress value={progress} />
      </div>
      {children}
      {progress > 8 && (
        <div className={styles.topButton}>
          <Container as="div" className={styles.topAction}>
            <TopButton
              aria-label="TOP · 페이지 맨 위로"
              onClick={() => {
                document
                  .getElementById(contentId)
                  ?.focus({ preventScroll: true });
                if (window.location.hash) {
                  const { pathname, search } = window.location;
                  window.history.replaceState(
                    window.history.state,
                    "",
                    pathname + search,
                  );
                }
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            />
          </Container>
        </div>
      )}
    </>
  );
}

export function ProjectNavigation({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.href);
  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.35;
      let current = items[0]?.href;
      for (const item of items) {
        const target = document.getElementById(item.href.slice(1));
        if (target && target.getBoundingClientRect().top <= threshold)
          current = item.href;
      }
      setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  return (
    <aside className={styles.sidebar}>
      <QuickMenu items={items} currentHref={active} />
    </aside>
  );
}
