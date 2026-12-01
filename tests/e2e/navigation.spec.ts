import { test, expect } from "@playwright/test";

test.describe("ナビゲーション", () => {
  // デスクトップナビは `hidden md:flex` のため、mobile-chrome プロジェクト
  // （Pixel 5 / 393px）ではこのブロックが成立しない。デスクトップ幅に固定する。
  test.use({ viewport: { width: 1280, height: 800 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("ヘッダーロゴが表示される", async ({ page }) => {
    const logo = page.getByRole("link", { name: /零学/ }).first();
    await expect(logo).toBeVisible();
  });

  test("デスクトップナビ: 全リンクが表示される", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "メインナビゲーション" });
    await expect(nav.getByRole("link", { name: "TOP" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "零学理論完全マスターコース" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "人生の経営会議" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "問いの書" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "REI Lounge" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "プロフィール" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "お問い合わせ" })).toBeVisible();
  });

  test("零学理論完全マスターコースページへ遷移できる", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "メインナビゲーション" })
      .getByRole("link", { name: "零学理論完全マスターコース" })
      .click();
    await expect(page).toHaveURL(/\/service/);
    await expect(page.getByRole("heading", { name: "零学理論完全マスターコース" })).toBeVisible();
  });

  test("人生の経営会議ページへ遷移できる", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "メインナビゲーション" })
      .getByRole("link", { name: "人生の経営会議" })
      .click();
    await expect(page).toHaveURL(/\/keiei-kaigi/);
    await expect(
      page.getByRole("heading", { name: "人生の経営会議", exact: true })
    ).toBeVisible();
  });

  test("問いの書ページへ遷移できる", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "メインナビゲーション" })
      .getByRole("link", { name: "問いの書" })
      .click();
    await expect(page).toHaveURL(/\/toi-no-sho/);
    await expect(
      page.getByRole("heading", { name: "零学 問いの書", exact: true })
    ).toBeVisible();
  });

  test("REI Lounge ページへ遷移できる", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "メインナビゲーション" })
      .getByRole("link", { name: "REI Lounge" })
      .click();
    await expect(page).toHaveURL(/\/reikai/);
    await expect(page).toHaveTitle(/REI Lounge/);
    await expect(
      page.getByRole("heading", { level: 1, name: /いい人じゃなくてもいい/ })
    ).toBeVisible();
  });

  test("プロフィールページへ遷移できる", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "メインナビゲーション" })
      .getByRole("link", { name: "プロフィール" })
      .click();
    await expect(page).toHaveURL(/\/about/);
    await expect(page.getByRole("heading", { name: "プロフィール・思い" })).toBeVisible();
  });

  test("お問い合わせページへ遷移できる", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "メインナビゲーション" })
      .getByRole("link", { name: "お問い合わせ" })
      .click();
    await expect(page).toHaveURL(/\/contact/);
    await expect(page.getByRole("heading", { name: "お問い合わせ" })).toBeVisible();
  });

  test("ロゴクリックでホームに戻る", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("link", { name: /零学/ }).first().click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("モバイルナビゲーション", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("ハンバーガーメニューボタンが表示される", async ({ page }) => {
    await expect(page.getByRole("button", { name: "メニューを開く" })).toBeVisible();
  });

  test("ハンバーガーメニューをクリックするとナビゲーションが開く", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "メニューを開く" }).click();
    const mobileNav = page.getByRole("navigation", { name: "モバイルナビゲーション" });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "零学理論完全マスターコース" })).toBeVisible();
  });

  test("モバイルメニュー: 最後のリンクまでクリップされずに表示される", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "メニューを開く" }).click();
    const mobileNav = page.getByRole("navigation", { name: "モバイルナビゲーション" });
    // 親の overflow-hidden + max-h によるクリップは toBeVisible では検出できないため
    // IntersectionObserver ベースの toBeInViewport で確認する
    await expect(
      mobileNav.getByRole("link", { name: "お問い合わせ" })
    ).toBeInViewport();
  });

  test("モバイルメニューのリンクからページに遷移できる", async ({ page }) => {
    await page.getByRole("button", { name: "メニューを開く" }).click();
    await page
      .getByRole("navigation", { name: "モバイルナビゲーション" })
      .getByRole("link", { name: "零学理論完全マスターコース" })
      .click();
    await expect(page).toHaveURL(/\/service/);
  });
});
