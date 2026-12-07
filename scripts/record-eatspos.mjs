import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.EATS_URL || "https://eatspos.vercel.app";
const OUT_DIR = path.resolve("recordings");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: {
      dir: OUT_DIR,
      size: { width: 1920, height: 1080 },
    },
  });

  const page = await context.newPage();

  try {
    // 1. 首頁瀏覽
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await wait(2500);

    // 2. 菜單頁瀏覽與平滑捲動
    await page.goto(`${BASE_URL}/menu`, { waitUntil: "networkidle" });
    await wait(2000);
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight * 0.4, behavior: "smooth" })
    );
    await wait(2000);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" }));
    await wait(1500);

    // 3. 進入第一道餐點詳情頁 -> 調整數量 -> 加入購物車
    const firstCard = page.locator('a[href^="/menu/"]').first();
    if (await firstCard.count()) {
      await firstCard.click();
      await page.waitForLoadState("networkidle");
      await wait(2000);

      const plusBtn = page.getByRole("button", { name: "增加數量" });
      if (await plusBtn.count()) {
        await plusBtn.click();
        await wait(900);
      }

      const addBtn = page.getByRole("button", { name: /加入購物車/ });
      if (await addBtn.count()) {
        await addBtn.click();
        await wait(1600);
      }
    }

    // 4. 前往購物車填寫資料並送出訂單
    await page.goto(`${BASE_URL}/cart`, { waitUntil: "networkidle" });
    await wait(2000);

    const nameInput = page.getByPlaceholder(/王小明/);
    if (await nameInput.count()) {
      await nameInput.fill("阿明");
      await wait(700);
    }

    const tableInput = page.getByPlaceholder(/桌號 3/);
    if (await tableInput.count()) {
      await tableInput.fill("桌號 5");
      await wait(700);
    }

    const checkoutBtn = page.getByRole("button", { name: /確認送出訂單/ });
    if (await checkoutBtn.count()) {
      await checkoutBtn.click();
      await wait(2800);
    }

    // 5. 叫號看板展示（含語音開關）
    await page.goto(`${BASE_URL}/queue`, { waitUntil: "networkidle" });
    await wait(2800);

    // 6. 管理後台登入並操作叫號 / 已取餐
    await page.goto(`${BASE_URL}/admin`, { waitUntil: "networkidle" });
    await wait(1500);

    const pwdInput = page.locator('input[type="password"]');
    if (await pwdInput.count()) {
      await pwdInput.fill("admin123");
      await wait(600);
      const loginBtn = page.getByRole("button", { name: /登入管理系統/ });
      if (await loginBtn.count()) {
        await loginBtn.click();
        await page.waitForTimeout(2000);
      }
    }

    const callBtn = page.getByRole("button", { name: /^叫號$/ }).first();
    if (await callBtn.count()) {
      await callBtn.click();
      await wait(2200);
    }

    // 切回叫號看板看同步結果
    await page.goto(`${BASE_URL}/queue`, { waitUntil: "networkidle" });
    await wait(2500);
  } finally {
    await context.close();
    await browser.close();
  }

  console.log("錄影完成，檔案已輸出至：", OUT_DIR);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});