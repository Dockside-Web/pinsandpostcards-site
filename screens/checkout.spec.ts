import { expect, test, type Page } from "@playwright/test";

// Checkout in a real browser, with a stand-in for Paddle's script that says what
// it was asked. Never Paddle itself.
const PADDLE = `window.asked = []; window.Paddle = {
  Environment: { set: (e) => asked.push(["environment", e]) },
  Initialize: (o) => { asked.push(["token", o.token]); window.paddleEvent = o.eventCallback; },
  Checkout: { open: (o) => asked.push(["open", o]) },
};`;
const ID = "txn_01m8pz7nngt4dg1qa8vj6qvdzn";
const stub = (page: Page) => page.route("https://cdn.paddle.com/**", (route) => route.fulfill({ contentType: "text/javascript", body: PADDLE }));
const asked = (page: Page) => page.evaluate(() => (window as unknown as { asked?: [string, { transactionId?: string; settings?: object }][] }).asked ?? []);
const say = (page: Page, name: string) => page.evaluate((n) => (window as unknown as { paddleEvent(e: object): void }).paddleEvent({ name: n }), name);

test("opens the purchase it was sent, live, and goes back to the app once paid", async ({ page }) => {
  await stub(page);
  await page.goto(`/checkout?_ptxn=${ID}&plan=yearly`);
  await expect.poll(async () => (await asked(page)).map(([what]) => what)).toEqual(["token", "open"]);
  const [[, token], [, opened]] = await asked(page);
  expect(String(token)).toMatch(/^live_/);
  expect(opened.transactionId).toBe(ID);
  expect(opened.settings).toMatchObject({ displayMode: "overlay", allowLogout: false });
  await expect(page.locator("[data-price=yearly]")).toBeVisible();
  await expect(page.locator("[data-price=lifetime]")).toBeHidden();

  // Paddle opens _ptxn by itself: gone from the address, but a refresh still has the purchase.
  expect(page.url()).not.toContain("_ptxn");
  await page.reload();
  await expect.poll(async () => (await asked(page)).map(([what]) => what)).toEqual(["token", "open"]);

  // Closed without paying: it can be opened again, or left.
  await say(page, "checkout.closed");
  await expect(page.locator("[data-buttons] a")).toHaveAttribute("href", "https://app.pinsandpostcards.com/plan");
  await page.locator("[data-open]").click();
  await expect.poll(async () => (await asked(page)).length).toBe(3);

  await page.route("https://app.pinsandpostcards.com/**", (route) => route.fulfill({ body: "the app" }));
  await say(page, "checkout.completed");
  await page.waitForURL("https://app.pinsandpostcards.com/plan?paid");
});

test("has nothing to pay without a purchase, and then nothing of Paddle's", async ({ page }) => {
  let loads = 0;
  await page.route("https://cdn.paddle.com/**", (route) => (loads++, route.abort()));
  for (const path of ["/checkout", "/checkout?_ptxn=", "/checkout?_ptxn=javascript:alert(1)", "/checkout?plan=yearly"]) {
    await page.goto(path);
    await expect(page.locator("[data-nothing]")).toBeVisible();
    await expect(page.locator("[data-paying]")).toBeHidden();
  }
  expect(loads).toBe(0);
});

test("can be tried again when Paddle doesn't load", async ({ page }) => {
  await page.route("https://cdn.paddle.com/**", (route) => route.abort());
  await page.goto(`/checkout?_ptxn=${ID}`);
  await expect(page.locator("[data-status]")).toContainText("didn't load");
  await page.unroute("https://cdn.paddle.com/**");
  await stub(page);
  await page.locator("[data-open]").click();
  await expect.poll(async () => (await asked(page)).map(([what]) => what)).toEqual(["token", "open"]);
});

test("stays out of Google", async ({ page }) => {
  await page.route("https://cdn.paddle.com/**", (route) => route.abort());
  await page.goto("/checkout");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  expect(await (await page.request.get("/sitemap-0.xml")).text()).not.toContain("/checkout");
});
