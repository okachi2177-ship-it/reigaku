import { test, expect } from "@playwright/test";

const SECTION = 'section[aria-labelledby="google-reviews-heading"]';
const GOOGLE_PLACE_URL = "https://maps.app.goo.gl/58sGvRL8jxWogu4V7";

test.describe("Googleの口コミセクション", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("見出しと評価サマリーが表示される", async ({ page }) => {
    const section = page.locator(SECTION);
    await expect(section.getByRole("heading", { name: "Googleの口コミ" })).toBeVisible();
    await expect(section.getByText("5.0", { exact: true })).toBeVisible();
    await expect(section.getByText("（5件）")).toBeVisible();
  });

  test("口コミカードが投稿者名つきで表示される", async ({ page }) => {
    const cards = page.locator(`${SECTION} [data-review-card]`);
    await expect(cards).toHaveCount(3);
    await expect(cards.nth(0)).toContainText("kaz 73");
    await expect(cards.nth(1)).toContainText("でかみ");
    await expect(cards.nth(2)).toContainText("川名淳");
  });

  test("Googleの口コミページへのリンクが張られている", async ({ page }) => {
    const link = page
      .locator(SECTION)
      .getByRole("link", { name: /Googleですべての口コミを見る/ });
    await expect(link).toHaveAttribute("href", GOOGLE_PLACE_URL);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  });

  test("既存の「お客様の声」カルーセルも残っている", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "お客様の声" })).toBeVisible();
  });

  test("狭い画面では送り矢印が出て、押すとカードが実際に送られる", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const section = page.locator(SECTION);
    const scroller = section.locator('[role="region"]');
    await scroller.scrollIntoViewIfNeeded();

    const next = section.getByRole("button", { name: "次の口コミを見る" });
    const prev = section.getByRole("button", { name: "前の口コミを見る" });

    // 先頭では「前へ」は押せない
    await expect(next).toBeEnabled();
    await expect(prev).toBeDisabled();

    await next.click();
    await expect.poll(() => scroller.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    // スクロールを検知して「前へ」が有効化される
    await expect(prev).toBeEnabled();

    // 末尾まで送ると「次へ」が無効になる
    await next.click();
    await expect(next).toBeDisabled();
  });

  test("広い画面ではカードが収まるので矢印を出さない", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const section = page.locator(SECTION);
    await section.scrollIntoViewIfNeeded();

    const scroller = section.locator('[role="region"]');
    const fits = await scroller.evaluate((el) => el.scrollWidth <= el.clientWidth + 1);
    expect(fits).toBe(true);
    await expect(section.getByRole("button", { name: "次の口コミを見る" })).toHaveCount(0);
  });

  test("横スクロールがページ全体にはみ出していない", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflows).toBe(false);
  });
});
