import { test, expect } from "@playwright/test";

// /reikai は public/reikai/index.html（外部制作の REI Lounge LP）を rewrite で配信している
test.describe("REI Lounge LP (/reikai)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/reikai");
  });

  test("ページタイトルが正しい", async ({ page }) => {
    await expect(page).toHaveTitle("REI Lounge｜今夜、荷をおろす時間");
  });

  test("ファーストビューのキャッチコピーが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { level: 1, name: /いい人じゃなくてもいい/ })
    ).toBeVisible();
  });

  test("主要セクションの見出しが表示される", async ({ page }) => {
    for (const name of [
      "こんな夜、ありませんか？",
      "参加した人に、起きていること",
      "あなたの「荷」は、いまどれくらい？",
      "参加までは、3ステップだけ",
      "料金",
      "よくあるご質問",
    ]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    }
  });

  test("画像がすべて読み込まれる", async ({ page }) => {
    const imgs = page.locator("img");
    await expect(imgs).toHaveCount(3);
    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
        .toBeGreaterThan(0);
    }
  });

  test("申込みボタンが LINE 登録に向いている", async ({ page }) => {
    const cta = page.getByRole("link", { name: /無料で参加してみる/ }).first();
    await expect(cta).toHaveAttribute("href", "https://lin.ee/TZTOM2h");
  });

  test("セルフチェックをタップすると件数が増える", async ({ page }) => {
    await page
      .getByRole("button", { name: "布団に入っても、頭の中のおしゃべりが止まらない" })
      .click();
    await expect(page.locator("#sc-count")).toHaveText("1");
    await expect(page.locator("#sc-label")).toHaveText("身軽");
  });

  test("特定商取引法に基づく表記がポップアップで開閉できる", async ({ page }) => {
    await page.getByRole("link", { name: "特定商取引法に基づく表記" }).click();
    const dialog = page.getByRole("dialog", { name: "特定商取引法に基づく表記" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "閉じる" }).click();
    await expect(dialog).toBeHidden();
  });

  test("末尾スラッシュ付き URL は /reikai に寄せられる", async ({ page }) => {
    await page.goto("/reikai/");
    await expect(page).toHaveURL(/\/reikai$/);
    await expect(page).toHaveTitle(/REI Lounge/);
  });
});
