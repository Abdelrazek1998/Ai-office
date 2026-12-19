import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve('research/cinematic-web-mastery/prototypes');
const cases = [
  { name: 'P01 hero', path: '/p01-threejs-hero/index.html', heading: 'Form follows' },
  { name: 'P02 scroll sequence', path: '/p02-scroll-directed-3d/index.html', heading: 'Every world' },
  { name: 'P03 GLSL transition', path: '/p03-glsl-image-transition/index.html', heading: 'One image dissolves' }
];
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  const file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end('Forbidden'); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(data);
  });
});

let browser;
let failures = 0;
const fail = (label, error) => { failures++; console.error('FAIL:', label, error?.message || error); };
try {
  await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
  browser = await chromium.launch({ headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    for (const item of cases) {
      const page = await browser.newPage({ viewport, reducedMotion: 'no-preference' });
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      const response = await page.goto('http://127.0.0.1:4173' + item.path, { waitUntil: 'networkidle', timeout: 45000 });
      if (!response?.ok()) fail(item.name + ' HTTP ' + viewport.width, 'HTTP response was not successful');
      const heading = await page.locator('h1').first().innerText().catch(() => '');
      if (!heading.includes(item.heading)) fail(item.name + ' semantic heading ' + viewport.width, 'Expected heading text not found');
      if (item.name === 'P01 hero') {
        await page.waitForFunction(() => document.querySelector('#status')?.textContent.includes('SCENE ACTIVE') || document.querySelector('#status')?.textContent.includes('REDUCED MOTION') || document.querySelector('#fallback.visible'), null, { timeout: 15000 }).catch(e => fail('P01 initialization ' + viewport.width, e));
      } else if (item.name === 'P02 scroll sequence') {
        await page.waitForFunction(() => document.querySelector('#note')?.textContent.includes('READY') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P02 initialization ' + viewport.width, e));
        await page.locator('#chapter-3').scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        if (!(await page.locator('#chapter-3').isVisible())) fail('P02 native scroll ' + viewport.width, 'Last chapter is not visible');
      } else {
        await page.waitForFunction(() => document.querySelector('#stage canvas') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P03 initialization ' + viewport.width, e));
        const slider = page.locator('#progress');
        await slider.focus();
        await page.keyboard.press('End');
        if (await slider.inputValue() !== '100') fail('P03 keyboard End ' + viewport.width, 'Slider did not reach 100');
        if ((await page.locator('#readout').innerText()).trim() !== '100%') fail('P03 readout ' + viewport.width, 'Output did not update');
        await page.keyboard.press('Home');
        if (await slider.inputValue() !== '0') fail('P03 keyboard Home ' + viewport.width, 'Slider did not return to 0');
      }
      if (pageErrors.length) fail(item.name + ' runtime errors ' + viewport.width, pageErrors.join(' | '));
      await page.close();
      console.log('PASS:', item.name, viewport.width + 'x' + viewport.height);
    }
  }
} catch (error) {
  fail('Harness execution', error);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
if (failures) {
  console.error(failures + ' smoke-test failure(s).');
  process.exitCode = 1;
} else {
  console.log('All cinematic prototype smoke checks passed.');
}
