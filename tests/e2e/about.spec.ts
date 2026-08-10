import { test, expect } from "@playwright/test";

test.describe("プロフィールページ (/about)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/about");
  });

  test("ページタイトルが正しい", async ({ page }) => {
    await expect(page).toHaveTitle(/プロフィール/);
  });

  test("ページヒーロー: 見出しが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "プロフィール・思い" })
    ).toBeVisible();
  });

  test("コンサルタントプロフィールセクションが表示される", async ({ page }) => {
    await expect(page.getByText("コンサルタントプロフィール")).toBeVisible();
  });

  test("零学コンサルタント「岡地 俊明」が表示される", async ({ page }) => {
    await expect(page.getByText("岡地 俊明").first()).toBeVisible();
    await expect(page.getByText("零学コンサルタント").first()).toBeVisible();
  });

  test("プロフィールの経歴が表示される", async ({ page }) => {
    await expect(page.getByText("1982年、神奈川県横浜市生まれ")).toBeVisible();
    await expect(page.getByText("株式会社岡地建工社 代表取締役")).toBeVisible();
  });

  test("零学マネジメント理念セクションが表示される", async ({ page }) => {
    await expect(page.getByText("零学マネジメント理念")).toBeVisible();
  });

  test("想いセクションが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "想い", exact: true })
    ).toBeVisible();
    await expect(page.getByText("経営に対する想い")).toBeVisible();
    await expect(page.getByText("子どもたちへの想い")).toBeVisible();
  });

  test("事業概要セクションが表示される", async ({ page }) => {
    await expect(page.getByText("事業概要")).toBeVisible();
    await expect(page.getByText("零学マネジメント").first()).toBeVisible();
    await expect(page.getByText("〒221-0005")).toBeVisible();
  });

  test("お問い合わせCTAが表示される", async ({ page }) => {
    await expect(page.getByText("お問い合わせ").last()).toBeVisible();
  });
});
