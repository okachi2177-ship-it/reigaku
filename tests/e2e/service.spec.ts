import { test, expect } from "@playwright/test";

test.describe("零学理論完全マスターコースページ (/service)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/service");
  });

  test("ページタイトルが正しい", async ({ page }) => {
    await expect(page).toHaveTitle(/零学理論完全マスターコース/);
  });

  test("ページヒーロー: 見出しが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "零学理論完全マスターコース" })
    ).toBeVisible();
  });

  test("零学理論完全マスターコースセクション: 見出しが表示される", async ({
    page,
  }) => {
    await expect(page.getByRole("heading", { name: "コース概要" })).toBeVisible();
  });

  test("零学理論完全マスターコース: 料金¥885,500が表示される", async ({ page }) => {
    await expect(page.getByText("¥885,500")).toBeVisible();
  });

  test("零学理論完全マスターコース: 詳細情報が表示される", async ({ page }) => {
    await expect(page.getByText("60〜90分 × 13日間")).toBeVisible();
    await expect(page.getByText("対面 or Zoom")).toBeVisible();
    await expect(page.getByText("銀行振込")).toBeVisible();
  });

  test("REI Lounge 無料チケット特典が表示される", async ({ page }) => {
    await expect(
      page.getByText("REI Lounge 無料チケット特典").first()
    ).toBeVisible();
    await expect(page.getByText("79,200円相当")).toBeVisible();
  });

  test("カリキュラムセクションが表示される", async ({ page }) => {
    await expect(page.getByText("13日間のカリキュラム")).toBeVisible();
  });

  test("分割払いセクション: 3回払いが表示される", async ({ page }) => {
    await expect(page.getByText("分割払いも可能です")).toBeVisible();
    await expect(page.getByText("3回払い")).toBeVisible();
    await expect(page.getByText("6回払い")).toBeVisible();
    await expect(page.getByText("12回払い")).toBeVisible();
  });

  test("受講までの流れが表示される", async ({ page }) => {
    await expect(page.getByText("受講までの流れ")).toBeVisible();
    await expect(page.getByText("契約")).toBeVisible();
    await expect(page.getByText("日程調整")).toBeVisible();
    await expect(page.getByText("お支払い")).toBeVisible();
    await expect(page.getByRole("heading", { name: "受講開始" })).toBeVisible();
  });

  test("REI Lounge セクション: 料金¥13,200が表示される", async ({ page }) => {
    await expect(page.getByText("REI Lounge").first()).toBeVisible();
    await expect(page.getByText("¥13,200").first()).toBeVisible();
    await expect(page.getByText("平日毎日 22:05〜22:45")).toBeVisible();
  });
});
