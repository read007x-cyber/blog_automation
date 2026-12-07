const { chromium } = require('playwright');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'output', '클로드 코드를 이용한 바이브 코딩 하는법', 'images');

const pages = [
  { html: 'thumbnail.html', png: 'thumbnail.png', width: 1080, height: 1080 },
  { html: 'body_1.html', png: 'body_1.png', width: 1080, height: null },
  { html: 'body_2.html', png: 'body_2.png', width: 1080, height: null },
  { html: 'body_3.html', png: 'body_3.png', width: 1080, height: null },
  { html: 'body_4.html', png: 'body_4.png', width: 1080, height: null },
  { html: 'body_5.html', png: 'body_5.png', width: 1080, height: null },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  for (const p of pages) {
    const context = await browser.newContext({ viewport: { width: p.width, height: p.height || 900 } });
    const page = await context.newPage();
    await page.goto('file://' + path.join(imgDir, p.html));
    await page.waitForTimeout(1000);
    if (p.height) {
      await page.screenshot({ path: path.join(imgDir, p.png), clip: { x: 0, y: 0, width: p.width, height: p.height } });
    } else {
      const box = await (await page.$('body')).boundingBox();
      await page.screenshot({ path: path.join(imgDir, p.png), clip: { x: 0, y: 0, width: p.width, height: Math.ceil(box.height) } });
    }
    console.log('Captured: ' + p.png);
    await context.close();
  }
  await browser.close();
  console.log('All images captured successfully.');
})();
