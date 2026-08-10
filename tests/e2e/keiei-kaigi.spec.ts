import { test, expect } from "@playwright/test";

test.describe("人生の経営会議ページ (/keiei-kaigi)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/keiei-kaigi");
  });

  test("ページタイトルが正しい", async ({ page }) => {
    await expect(page).toHaveTitle(/人生の経営会議/);
  });

  test("ページヒーロー: 見出しとサブコピーが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "人生の経営会議", exact: true })
    ).toBeVisible();
    await expect(page.getByText("〜あなた専属の伴走者〜")).toBeVisible();
    await expect(page.getByText("ご好評につき追加募集 ／ 3名様限定")).toBeVisible();
  });

  test("実績事例が表示される", async ({ page }) => {
    await expect(page.getByText("300万円")).toBeVisible();
    await expect(page.getByText("600万円")).toBeVisible();
    await expect(page.getByText("目標の2倍を達成")).toBeVisible();
  });

  test("お悩みセクションが表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "こんなお悩みはありませんか？" })
    ).toBeVisible();
    await expect(page.getByText("目標はあるけど続かない")).toBeVisible();
    await expect(page.getByText("頑張っているのに結果が出ない")).toBeVisible();
  });

  test("サービス内容の5項目が表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "サービス内容" })
    ).toBeVisible();
    await expect(page.getByText("人生の設計図作成").first()).toBeVisible();
    await expect(page.getByText("目標設定サポート").first()).toBeVisible();
    await expect(page.getByText("毎週の振り返りシート提出")).toBeVisible();
    await expect(page.getByText("人生ミーティング（週1回60分）")).toBeVisible();
    await expect(page.getByText("振り返りと改善提案").first()).toBeVisible();
  });

  test("ご利用者の変化が表示される", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "ご利用者の変化" })
    ).toBeVisible();
    await expect(page.getByText("自分の役割が明確になった")).toBeVisible();
    await expect(page.getByText("毎日やるべきことが明確になった")).toBeVisible();
  });

  test("料金¥39,800と限定8名が表示される", async ({ page }) => {
    await expect(page.getByText("¥39,800")).toBeVisible();
    await expect(page.getByText("/ 月（税込）")).toBeVisible();
    await expect(page.getByText("限定8名")).toBeVisible();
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
      page.getByText("「人生の経営会議」", { exact: false }).first()
    ).toBeVisible();
  });

  test("LPバナー画像が配置されている", async ({ page }) => {
    await expect(
      page.getByAltText(/人生の経営会議 〜あなた専属の伴走者〜/)
    ).toBeAttached();
  });
});
