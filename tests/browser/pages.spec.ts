import { existsSync } from "node:fs";
import path from "node:path";
import { expect, test } from "playwright/test";
import type { Locator, Page } from "playwright/test";

const routes = [
  ["/", /MAKE\s*IT\s*WORK/],
  ["/projects/design-system", /TCK Design System/],
  ["/projects/classcloud", /ClassCloud/],
  ["/projects/etland", /전자랜드 영업/],
] as const;

const caseStudySections = {
  "/projects/design-system": "#themes",
  "/projects/classcloud": "#ux",
  "/projects/etland": "#workflow",
} as const;

// Representative captures plus the current CSS breakpoints and their neighbours.
const captures = new Set([1920, 1440, 768, 375]);
const edges = [575, 576, 700, 768, 900, 1024, 1696];
const widths = [
  ...new Set([
    ...captures,
    320,
    1020,
    1920,
    ...edges.flatMap((w) => [w - 1, w, w + 1]),
  ]),
].sort((a, b) => b - a);

async function compareScreen(page: Page, name: string, section?: Locator) {
  const info = test.info();
  const target = section ?? page;
  const image = await target.screenshot({
    path: info.outputPath("candidate", name),
    animations: "disabled",
    scale: "css",
    style: section
      ? '[role="progressbar"], [aria-label="TOP · 페이지 맨 위로"] { visibility: hidden !important; }'
      : undefined,
  });
  const baseline = info.snapshotPath(name);
  if (!existsSync(baseline)) {
    const message = `회귀 비교 미검증 · 기준 없음 ${baseline}`;
    info.annotations.push({ type: "missing-baseline", description: message });
    console.warn(message);
    if (process.env.REQUIRE_VISUAL_BASELINE === "1") {
      expect.soft(false, message).toBe(true);
    }
    return;
  }
  expect.soft(image).toMatchSnapshot(name, { maxDiffPixelRatio: 0.005 });
}

async function checkAssets(page: Page) {
  const assets = await page.evaluate(async () => {
    await document.fonts.ready;
    const fonts = Array.from(document.fonts);
    const images = Array.from(document.images);
    const failedImages = await Promise.all(
      images.map(async (image) => {
        // Include offscreen assets in the full-page capture.
        image.loading = "eager";
        try {
          await image.decode();
          return null;
        } catch {
          return image.currentSrc || image.src;
        }
      }),
    );
    return {
      failedImages: failedImages.filter(Boolean),
      failedFonts: fonts
        .filter((f) => f.status === "error")
        .map((f) => f.family + " " + f.weight),
      loaded: fonts.filter((f) => f.status === "loaded").map((f) => f.family),
    };
  });
  expect(assets.failedFonts).toEqual([]);
  expect(assets.loaded).toContain("SUIT Variable");
  expect(assets.failedImages).toEqual([]);
}

async function checkNavigation(page: Page) {
  const toggle = page.getByRole("button", { name: "메뉴 열기" });
  const menu = page.getByRole("navigation", { name: "주 메뉴" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
}

async function checkCarousel(page: Page) {
  const carousel = page.locator('[aria-roledescription="캐러셀"]').first();
  const slides = carousel.locator('button[aria-label$="번 슬라이드"]');
  const previous = carousel.getByRole("button", { name: "이전 슬라이드" });
  const next = carousel.getByRole("button", { name: "다음 슬라이드" });
  await previous.press("Enter");
  await expect(slides.last()).toHaveAttribute("aria-current", "true");
  await next.press("Enter");
  await expect(slides.first()).toHaveAttribute("aria-current", "true");
  const second = carousel.getByRole("button", { name: "2번 슬라이드" });
  await second.press("Space");
  await expect(second).toHaveAttribute("aria-current", "true");
}

async function checkDetail(page: Page) {
  const link = page
    .getByRole("navigation", { name: "이 프로젝트의 목차" })
    .getByRole("link")
    .first();
  const href = await link.getAttribute("href");
  if (!href || !/^#[\w-]+$/.test(href))
    throw new Error("목차 대상이 올바르지 않습니다.");
  await link.press("Enter");
  await expect(page.locator(href)).toBeInViewport();
  await expect(page.locator(href)).toBeFocused();
  await expect(link).toHaveAttribute("aria-current", "location");
  expect(new URL(page.url()).hash).toBe(href);
  const firstTable = page.locator(href).getByRole("table").first();
  if (await firstTable.count()) {
    const [label, body] = await Promise.all([
      firstTable.locator("tbody th").first().boundingBox(),
      firstTable.boundingBox(),
    ]);
    expect(label?.width ?? 0).toBeGreaterThan(0);
    expect(label?.width ?? 0).toBeLessThan((body?.width ?? 0) * 0.4);
  }
  const progress = page.getByRole("progressbar", { name: "본문 읽기 진행률" });
  await expect(progress).toBeVisible();
  const top = page.getByRole("button", { name: "TOP · 페이지 맨 위로" });
  await expect(top).toBeVisible();
  if ((page.viewportSize()?.width ?? 0) < 1696) {
    await expect(top).not.toBeInViewport();
  } else {
    await expect(top).toBeInViewport();
    const [buttonBox, sectionBox] = await Promise.all([
      top.boundingBox(),
      page.locator(href).boundingBox(),
    ]);
    expect(buttonBox?.x ?? 0).toBeGreaterThanOrEqual(
      (sectionBox?.x ?? 0) + (sectionBox?.width ?? 0),
    );
  }
  await page.screenshot({
    path: test.info().outputPath(`toc-${page.viewportSize()?.width}.png`),
    animations: "disabled",
  });
  await page.locator("main section[id]").last().scrollIntoViewIfNeeded();
  await expect(progress).not.toHaveAttribute("aria-valuenow", "0");
  await top.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(progress).toHaveAttribute("aria-valuenow", "0");
  expect(new URL(page.url()).hash).toBe("");

  await expect(link).toHaveCSS("transition-duration", "0s");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(link).toHaveCSS("transition-duration", "0.16s, 0.16s");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
}

for (const [route, title] of routes) {
  test(route, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    const fontDir = process.env.SUIT_FONT_DIR;
    if (fontDir) {
      console.log("SUIT 원본 파일 사용 · CDN 연결은 미검증");
      await page.route(
        "https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_suit@1.0/SUIT-*.woff2",
        async (fontRoute) => {
          const file = path.basename(
            new URL(fontRoute.request().url()).pathname,
          );
          await fontRoute.fulfill({
            path: path.join(fontDir, file),
            contentType: "font/woff2",
            headers: { "Access-Control-Allow-Origin": "*" },
          });
        },
      );
    }
    const response = await page.goto(route);
    await expect(page).toHaveURL(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveText(title);
    for (const width of widths) {
      await page.setViewportSize({ width, height: width <= 576 ? 812 : 960 });
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      if (captures.has(width)) {
        await checkAssets(page);
        if (route !== "/" && (width === 1920 || width === 375)) {
          const slug = route.split("/").at(-1);
          await compareScreen(page, `${slug}-${width}-intro.png`);
          await compareScreen(
            page,
            `${slug}-${width}-first-section.png`,
            page.locator("main section[id]").first(),
          );
          if (width === 1920) {
            await compareScreen(
              page,
              `${slug}-${width}-case-study.png`,
              page.locator(caseStudySections[route]),
            );
          }
          await page.evaluate(() => window.scrollTo(0, 0));
        }
        await page.screenshot({
          path: info.outputPath(width + ".png"),
          fullPage: true,
          animations: "disabled",
        });
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect
        .soft(overflow, route + " @ " + width + "px")
        .toBeLessThanOrEqual(0);
    }
    // The final viewport is the narrowest. Keep the open button and its focus ring on screen.
    const button = page.getByRole("button", { name: "메뉴 열기" });
    await expect(button).toBeInViewport({ ratio: 1 });
    await checkNavigation(page);
    if (route === "/")
      await page.screenshot({ path: info.outputPath("320-focus.png") });
    if (route !== "/") {
      await checkCarousel(page);
      await checkDetail(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 375, height: 812 });
      await page.reload();
      await checkAssets(page);
      await checkCarousel(page);
      await checkDetail(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 1920, height: 960 });
      await page.reload();
      const summaryHeadings = page.getByRole("heading", {
        name: /^(핵심 기여|실제 활용|구현 결과)$/,
        level: 2,
      });
      await expect(summaryHeadings).toHaveCount(2);
      for (const heading of await summaryHeadings.all()) {
        await expect(heading).toHaveCSS("font-weight", "800");
        const box = await heading.boundingBox();
        expect(box?.width).toBeCloseTo(631.5, 0);
      }
      await checkDetail(page);
    }
    expect(errors).toEqual([]);
  });
}
