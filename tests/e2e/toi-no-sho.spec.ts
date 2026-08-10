import { test, expect } from "@playwright/test";

test.describe("問いの書ページ (/toi-no-sho)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/toi-no-sho");
  });

  test("ページタイトルが正しい", async ({ page }) => {
    await expect(page).toHaveTitle(/問いの書/);
  });

  test("ページヒーロー: 見出しとサブコピーが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "零学 問いの書", exact: true })
    ).toBeVisible();
    await expect(page.getByText("答えを探すのではない。")).toBeVisible();
  });

  test("6つのテーマが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "6つのテーマ" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "お金編" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "人間関係編" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "身体編" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "人生編" })).toBeVisible();
    await expect(page.getByText("番外編", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "家族編" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "経営者編" })).toBeVisible();
  });

  test("100の問い・実質200の問いのフローが表示される", async ({ page }) => {
    await expect(page.getByText("100の問いに向き合う")).toBeVisible();
    await expect(page.getByText("一つひとつを深掘りする")).toBeVisible();
    await expect(
      page.getByText("実質200の問いから自分を見つめる")
    ).toBeVisible();
  });

  test("3つの問いが表示される", async ({ page }) => {
    await expect(page.getByText("「なぜそう感じるのか」")).toBeVisible();
    await expect(page.getByText("「本当はどうしたいのか」")).toBeVisible();
    await expect(page.getByText("「これから何を変えていくのか」")).toBeVisible();
  });

  test("開催形式と参加費¥33,000が表示される", async ({ page }) => {
    await expect(page.getByText("1回4時間のワークショップ形式")).toBeVisible();
    await expect(page.getByText("¥33,000")).toBeVisible();
    await expect(page.getByText("/ 1テーマ")).toBeVisible();
  });

  test("LINE CTAが公式LINEにリンクしている", async ({ page }) => {
    // ヘッダー/フッターのLINEアイコンと区別するため main 内に限定する
    const cta = page
      .locator("main")
      .getByRole("link", { name: /公式LINEで問い合わせる/ });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "https://lin.ee/TZTOM2h");
    await expect(cta).toHaveAttribute("target", "_blank");
    await expect(
      page.getByText("「問いの書」", { exact: false }).first()
    ).toBeVisible();
  });

  test("表紙画像が配置されている", async ({ page }) => {
    await expect(page.getByAltText(/問いの書Ⅰ/)).toBeAttached();
  });
});
