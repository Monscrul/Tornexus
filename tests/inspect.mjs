import { chromium } from "playwright";
import sharp from "sharp";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage();
  p.on("pageerror", (e) => console.log(e.message.slice(0, 150)));
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 170));
  });
  for (const width of [1440, 390, 1024, 768, 320]) {
    await p.setViewportSize({ width, height: width === 1440 ? 900 : 850 });
    await p.goto("http://127.0.0.1:3210");
    await p.waitForTimeout(1800);
    if (width === 1440 || width === 390) {
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.locator(".map").scrollIntoViewIfNeeded();
      await p.waitForTimeout(500);
      await sharp(await p.screenshot({ fullPage: true }))
        .resize(width === 1440 ? 550 : 210)
        .png()
        .toFile("/private/tmp/txfull" + width + ".png");
      await p.evaluate(() => scrollTo(0, 0));
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await p.waitForTimeout(1600);
    }
    console.log(
      width,
      await p.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("h1").getBoundingClientRect().width,
        document.querySelector(".intro").scrollWidth,
      ]),
    );
    await sharp(await p.screenshot())
      .resize(Math.min(width, 1000))
      .png()
      .toFile("/private/tmp/tx" + width + ".png");
  }
} finally {
  await b.close();
}
