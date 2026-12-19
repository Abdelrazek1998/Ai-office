import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import axe from 'axe-core';

const root = path.resolve('research/cinematic-web-mastery/prototypes');
const cases = [
  { name: 'P01 hero', path: '/p01-threejs-hero/index.html', heading: 'Form follows' },
  { name: 'P02 scroll sequence', path: '/p02-scroll-directed-3d/index.html', heading: 'Every world' },
  { name: 'P03 GLSL transition', path: '/p03-glsl-image-transition/index.html', heading: 'One image dissolves' },
  { name: 'P04 particle field', path: '/p04-fixed-step-particles/index.html', heading: 'Order inside' },
  { name: 'P05 raycaster selection', path: '/p05-raycaster-accessible-selection/index.html', heading: 'Choose what catches' },
  { name: 'P06 Arabic RTL composition', path: '/p06-arabic-rtl-cinematic/index.html', heading: 'حين يصبح الضوء' },
  { name: 'P07 integrated Arabic exhibition', path: '/p07-integrated-arabic-cinematic/index.html', heading: 'مَدَى' },
  { name: 'P08 Arabic product configurator', path: '/p08-product-configurator/index.html', heading: 'أَثَر' },
  { name: 'P09 Noor Atelier lighting landing', path: '/p09-noor-atelier/index.html', heading: 'الضوء ليس إضافة.' }
];
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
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

fs.mkdirSync('artifacts/screenshots', { recursive: true });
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
        for (const [chapter, label] of [['#chapter-1','chapter-1'],['#chapter-2','chapter-2'],['#chapter-3','chapter-3']]) {
          await page.locator(chapter).scrollIntoViewIfNeeded();
          await page.waitForTimeout(250);
          if (!(await page.locator(chapter).isVisible())) fail('P02 native scroll ' + viewport.width, label + ' is not visible');
          await page.screenshot({ path: path.join('artifacts/screenshots', 'p02-' + label + '-' + viewport.width + 'x' + viewport.height + '.png') });
        }
      } else if (item.name === 'P03 GLSL transition') {
        await page.waitForFunction(() => document.querySelector('#stage canvas') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P03 initialization ' + viewport.width, e));
        const slider = page.locator('#progress');
        await slider.focus();
        await page.keyboard.press('End');
        if (await slider.inputValue() !== '100') fail('P03 keyboard End ' + viewport.width, 'Slider did not reach 100');
        if ((await page.locator('#readout').innerText()).trim() !== '100%') fail('P03 readout ' + viewport.width, 'Output did not update');
        await page.keyboard.press('Home');
        if (await slider.inputValue() !== '0') fail('P03 keyboard Home ' + viewport.width, 'Slider did not return to 0');
      } else if (item.name === 'P04 particle field') {
        await page.waitForFunction(() => ['FIELD READY','FIELD ACTIVE'].includes(document.querySelector('#status')?.textContent) || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P04 initialization ' + viewport.width, e));
        const toggle = page.locator('#toggle');
        if (await toggle.isEnabled()) {
          await toggle.click();
          if ((await page.locator('#status').innerText()).trim() !== 'PAUSED BY USER') fail('P04 pause control ' + viewport.width, 'Pause action did not update status');
          await toggle.click();
          if ((await toggle.innerText()).trim() !== 'Pause field') fail('P04 resume control ' + viewport.width, 'Resume action did not restore control label');
        }
      } else if (item.name === 'P05 raycaster selection') {
        await page.waitForFunction(() => document.querySelector('#scene canvas') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P05 initialization ' + viewport.width, e));
        const canvas = page.locator('#scene canvas');
        if (await canvas.count()) {
          const bounds = await canvas.boundingBox();
          await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
          await page.waitForFunction(() => document.querySelector('#status')?.textContent.includes('SIGNAL 2 · POINTER'), null, { timeout: 5000 }).catch(e => fail('P05 pointer raycast ' + viewport.width, e));
        }
        const first = page.locator('#select-1');
        await first.focus();
        await page.keyboard.press('Enter');
        if (await first.getAttribute('aria-pressed') !== 'true') fail('P05 keyboard Enter ' + viewport.width, 'Keyboard selection did not set aria-pressed');
        if (!(await page.locator('#status').innerText()).includes('SIGNAL 1')) fail('P05 selection feedback ' + viewport.width, 'Selection status did not update');
        const third = page.locator('#select-3');
        await third.focus();
        await page.keyboard.press('Space');
        if (await third.getAttribute('aria-pressed') !== 'true') fail('P05 keyboard Space ' + viewport.width, 'Space did not activate native selection button');
        await page.waitForFunction(() => document.querySelector('#status')?.textContent.includes('SIGNAL 3'), null, { timeout: 2000 }).catch(e => fail('P05 Space feedback ' + viewport.width, e));
        if (!(await page.locator('#status').innerText()).includes('SIGNAL 3')) fail('P05 Space feedback ' + viewport.width, 'Status did not announce Signal Three');
      } else if (item.name === 'P06 Arabic RTL composition') {
        await page.waitForFunction(() => document.querySelector('#scene canvas') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P06 initialization ' + viewport.width, e));
        const rtl = await page.evaluate(() => ({dir:document.documentElement.dir,lang:document.documentElement.lang,headingDir:getComputedStyle(document.querySelector('h1')).direction,bdiDir:getComputedStyle(document.querySelector('bdi')).direction}));
        if (rtl.dir !== 'rtl' || rtl.lang !== 'ar' || rtl.headingDir !== 'rtl' || rtl.bdiDir !== 'ltr') fail('P06 bidi contract ' + viewport.width, JSON.stringify(rtl));
        const orbit = page.locator('#view-orbit');
        await orbit.focus();
        await page.keyboard.press('Enter');
        if (await orbit.getAttribute('aria-pressed') !== 'true') fail('P06 keyboard view selection ' + viewport.width, 'View button did not update aria-pressed');
        if (!(await page.locator('#status').innerText()).includes('الممتد')) fail('P06 status feedback ' + viewport.width, 'Arabic status did not update');
      } else if (item.name === 'P07 integrated Arabic exhibition') {
        await page.waitForFunction(() => document.querySelector('#world canvas') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P07 initialization ' + viewport.width, e));
        const rtl = await page.evaluate(() => ({dir:document.documentElement.dir,lang:document.documentElement.lang,headingDir:getComputedStyle(document.querySelector('h1')).direction,metaDir:getComputedStyle(document.querySelector('.meta')).direction}));
        if (rtl.dir !== 'rtl' || rtl.lang !== 'ar' || rtl.headingDir !== 'rtl' || rtl.metaDir !== 'ltr') fail('P07 bidi contract ' + viewport.width, JSON.stringify(rtl));
        const arabicHeadings = ['#hero-title','#materials-title','#chapter-one','#chapter-two','#chapter-three','#visit-title'];
        for (const selector of arabicHeadings) {
          const spacing = await page.locator(selector).evaluate(el => getComputedStyle(el).letterSpacing);
          if (spacing !== 'normal') fail('P07 Arabic typography ' + selector + ' ' + viewport.width, 'Arabic heading must not use tracking; got ' + spacing);
        }
        for (const key of ['glass','bronze']) {
          const button = page.locator('[data-material="' + key + '"]');
          const beforeRenderCount = await page.evaluate(() => window.__p07RenderStats?.().renderCount ?? null);
          await button.focus();
          await page.keyboard.press(key === 'glass' ? 'Enter' : 'Space');
          if (await button.getAttribute('aria-pressed') !== 'true') fail('P07 material selection ' + key + ' ' + viewport.width, 'Native button did not update aria-pressed');
          await page.waitForFunction(value => document.querySelector('#status')?.textContent.includes(value), key.toUpperCase(), { timeout: 2000 }).catch(e => fail('P07 material announcement ' + key + ' ' + viewport.width, e));
          const afterRenderCount = await page.evaluate(() => window.__p07RenderStats?.().renderCount ?? null);
          if (beforeRenderCount !== null && afterRenderCount <= beforeRenderCount) fail('P07 material demand render ' + key + ' ' + viewport.width, 'Material change did not trigger a renderer call');
        }
        for (const [selector,label] of [['#chapter-one','origin'],['#chapter-two','refraction'],['#chapter-three','memory']]) {
          const beforeScrollRender = await page.evaluate(() => window.__p07RenderStats?.().renderCount ?? null);
          await page.locator(selector).scrollIntoViewIfNeeded();
          // Move beyond the story trigger's exact start boundary; the first chapter can land at progress 0.
          await page.evaluate(distance => window.scrollBy(0, distance), Math.max(120, Math.round(viewport.height * .2)));
          await page.waitForFunction(previous => (window.__p07RenderStats?.().renderCount ?? previous) > previous, beforeScrollRender, { timeout: 3000 }).catch(e => fail('P07 scroll demand render ' + label + ' ' + viewport.width, e));
          await page.waitForTimeout(200);
          await page.screenshot({path:path.join('artifacts/screenshots','p07-'+label+'-'+viewport.width+'x'+viewport.height+'.png')});
        }
      } else if (item.name === 'P09 Noor Atelier lighting landing') {
        await page.waitForFunction(() => window.__p09Debug || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P09 initialization ' + viewport.width, e));
        const rtl = await page.evaluate(() => ({dir:document.documentElement.dir,lang:document.documentElement.lang}));
        if (rtl.dir !== 'rtl' || rtl.lang !== 'ar') fail('P09 Arabic document contract ' + viewport.width, JSON.stringify(rtl));
        const neutral=page.locator('[data-light="neutral"]');
        await neutral.focus(); await page.keyboard.press('Enter');
        if (await neutral.getAttribute('aria-pressed') !== 'true' || !(await page.locator('#status').innerText()).includes('3500K')) fail('P09 light-temperature keyboard control ' + viewport.width, 'Neutral lighting state did not update');
        const cool=page.locator('[data-light="cool"]');
        await cool.focus(); await page.keyboard.press('Space');
        if (await cool.getAttribute('aria-pressed') !== 'true' || !(await page.locator('#status').innerText()).includes('5000K')) fail('P09 cool-light keyboard control ' + viewport.width, 'Cool lighting state did not update');
        const canvas=page.locator('#scene');
        if (await canvas.count()) {
          await canvas.scrollIntoViewIfNeeded();
          const bounds=await canvas.boundingBox();
          const before=await page.evaluate(()=>window.__p09Debug?.().renderCount??0);
          await page.mouse.move(bounds.x+bounds.width*.4,bounds.y+bounds.height*.5);
          await page.mouse.down(); await page.mouse.move(bounds.x+bounds.width*.55,bounds.y+bounds.height*.5,{steps:4}); await page.mouse.up();
          const debug=await page.evaluate(()=>window.__p09Debug?.()??null);
          if(debug && (debug.moveCount===0 || debug.renderCount<=before)) fail('P09 pointer interaction ' + viewport.width, JSON.stringify({before,debug}));
          await page.screenshot({path:path.join('artifacts/screenshots','p09-noor-'+viewport.width+'x'+viewport.height+'.png'),fullPage:true});
          await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide')));
          const cleaned=await page.evaluate(()=>window.__p09Debug?.()??null);
          if(!cleaned?.disposed || cleaned.resourceCount!==0) fail('P09 lifecycle cleanup ' + viewport.width, JSON.stringify(cleaned));
        }
      } else if (item.name === 'P08 Arabic product configurator') {
        await page.waitForFunction(() => window.__p08Debug || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P08 initialization ' + viewport.width, e));
        const rtl = await page.evaluate(() => ({dir:document.documentElement.dir,lang:document.documentElement.lang}));
        if (rtl.dir !== 'rtl' || rtl.lang !== 'ar') fail('P08 Arabic document contract ' + viewport.width, JSON.stringify(rtl));
        const brass = page.locator('[data-finish="brass"]');
        await brass.focus(); await page.keyboard.press('Enter');
        if (await brass.getAttribute('aria-pressed') !== 'true') fail('P08 finish keyboard selection ' + viewport.width, 'Brass finish was not selected');
        if (!(await page.locator('#price').innerText()).includes('1070')) fail('P08 finish price ' + viewport.width, 'Expected 1070 SAR after brass selection');
        const cool = page.locator('[data-light="cool"]');
        await cool.focus(); await page.keyboard.press('Space');
        if (await cool.getAttribute('aria-pressed') !== 'true') fail('P08 light keyboard selection ' + viewport.width, 'Cool light was not selected');
        if (!(await page.locator('#price').innerText()).includes('1110')) fail('P08 combined price ' + viewport.width, 'Expected 1110 SAR after finish and light selection');
        await page.locator('#reset').click();
        if (!(await page.locator('#price').innerText()).includes('890')) fail('P08 reset price ' + viewport.width, 'Reset did not restore base price');
        if (await page.locator('[data-finish="graphite"]').getAttribute('aria-pressed') !== 'true') fail('P08 reset finish ' + viewport.width, 'Reset did not restore graphite');
        const rotate=page.locator('#rotate');
        await rotate.click();
        if (await rotate.getAttribute('aria-pressed') !== 'true') fail('P08 alternate view ' + viewport.width, 'View state did not toggle');
        const canvas=page.locator('#stage canvas');
        if (await canvas.count()) {
          await canvas.scrollIntoViewIfNeeded();
          await page.waitForTimeout(100);
          const beforeDrag=await page.evaluate(()=>window.__p08Debug?.().renderCount??0);
          const bounds=await canvas.boundingBox();
          await page.mouse.move(bounds.x+bounds.width*.45,bounds.y+bounds.height*.48);
          await page.mouse.down();
          await page.mouse.move(bounds.x+bounds.width*.58,bounds.y+bounds.height*.48,{steps:4});
          await page.mouse.up();
          const afterDrag=await page.evaluate(()=>window.__p08Debug?.().renderCount??0);
          if(afterDrag<=beforeDrag){const debug=await page.evaluate(()=>window.__p08Debug?.()??null);fail('P08 pointer drag render '+viewport.width,JSON.stringify({beforeDrag,afterDrag,bounds,debug}));}
        }
        await page.screenshot({path:path.join('artifacts/screenshots','p08-configurator-'+viewport.width+'x'+viewport.height+'.png'),fullPage:true});
        await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide')));
        const cleanup=await page.evaluate(()=>window.__p08Debug?.()??null);
        if(!cleanup?.disposed||cleanup.resourceCount!==0||cleanup.hasCanvas) fail('P08 lifecycle cleanup '+viewport.width,JSON.stringify(cleanup));
      }
      await page.addScriptTag({ content: axe.source });
      const audit = await page.evaluate(async () => window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
      }));
      const findings = audit.violations.map(v => ({ id: v.id, impact: v.impact, description: v.help, nodes: v.nodes.length }));
      if (findings.length) console.log('AXE:', item.name, viewport.width + 'x' + viewport.height, JSON.stringify(findings));
      for (const finding of findings.filter(v => ['critical', 'serious'].includes(v.impact))) {
        fail(item.name + ' accessibility ' + finding.impact, finding.id + ': ' + finding.description + ' (' + finding.nodes + ' nodes)');
      }
      if (pageErrors.length) fail(item.name + ' runtime errors ' + viewport.width, pageErrors.join(' | '));
      const screenshotName = item.name.toLowerCase().replaceAll(' ', '-') + '-' + viewport.width + 'x' + viewport.height + '.png';
      await page.screenshot({ path: path.join('artifacts/screenshots', screenshotName), fullPage: true });
      await page.close();
      console.log('PASS:', item.name, viewport.width + 'x' + viewport.height);
    }
  }

  // Reduced-motion behavior: P01 must render a single static frame; P02 must not run scroll choreography.
  for (const item of [cases[0], cases[1], cases[3], cases[4], cases[5], cases[6], cases[7], cases[8]]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    const response = await page.goto('http://127.0.0.1:4173' + item.path, { waitUntil: 'networkidle', timeout: 45000 });
    if (!response?.ok()) fail(item.name + ' reduced-motion HTTP', 'HTTP response was not successful');
    if (item.name === 'P01 hero') {
      await page.waitForFunction(() => document.querySelector('#status')?.textContent.includes('STATIC SCENE') || document.querySelector('#fallback.visible'), null, { timeout: 15000 }).catch(e => fail('P01 reduced-motion state', e));
    } else if (item.name === 'P02 scroll sequence') {
      await page.waitForFunction(() => document.querySelector('#note')?.textContent.includes('REDUCED MOTION') || document.querySelector('#fallback.show'), null, { timeout: 15000 }).catch(e => fail('P02 reduced-motion state', e));
    } else if (item.name === 'P04 particle field') {
      if (!(await page.locator('#status').innerText()).includes('STATIC · REDUCED MOTION')) fail('P04 reduced-motion status', 'Static mode status missing');
      if (!(await page.locator('#toggle').isDisabled())) fail('P04 reduced-motion control', 'Pause control should be disabled in static mode');
    } else if (item.name === 'P05 raycaster selection') {
      await page.locator('#select-2').focus();
      await page.keyboard.press('Space');
      if (await page.locator('#select-2').getAttribute('aria-pressed') !== 'true') fail('P05 reduced-motion keyboard', 'Selection buttons should remain usable in reduced-motion mode');
    } else if (item.name === 'P06 Arabic RTL composition') {
      await page.locator('#view-orbit').focus();
      await page.keyboard.press('Space');
      if (await page.locator('#view-orbit').getAttribute('aria-pressed') !== 'true') fail('P06 reduced-motion keyboard', 'Static scene controls should remain keyboard-operable');
    } else if (item.name === 'P07 integrated Arabic exhibition') {
      await page.locator('[data-material="glass"]').focus();
      await page.keyboard.press('Enter');
      if (await page.locator('[data-material="glass"]').getAttribute('aria-pressed') !== 'true') fail('P07 reduced-motion material', 'Material selection should remain usable in static mode');
    } else if (item.name === 'P09 Noor Atelier lighting landing') {
      await page.locator('[data-light="cool"]').focus();
      await page.keyboard.press('Enter');
      if (await page.locator('[data-light="cool"]').getAttribute('aria-pressed') !== 'true') fail('P09 reduced-motion light control', 'Light temperature selection failed in reduced-motion mode');
    } else {
      await page.locator('[data-finish="ivory"]').focus();
      await page.keyboard.press('Enter');
      if (await page.locator('[data-finish="ivory"]').getAttribute('aria-pressed') !== 'true') fail('P08 reduced-motion finish', 'Product options should remain usable in reduced-motion mode');
    }
    await page.close();
    console.log('PASS:', item.name, 'reduced-motion');
  }

  // Forced WebGL-off path: semantic content remains present and P03's keyboard control stays live.
  const fallbackBrowser = await chromium.launch({ headless: true, args: ['--disable-webgl'] });
  try {
    for (const item of cases) {
      const page = await fallbackBrowser.newPage({ viewport: { width: 1280, height: 800 } });
      const response = await page.goto('http://127.0.0.1:4173' + item.path, { waitUntil: 'networkidle', timeout: 45000 });
      if (!response?.ok()) fail(item.name + ' no-WebGL HTTP', 'HTTP response was not successful');
      const fallbackSelector = item.name === 'P01 hero' ? '#fallback.visible' : '#fallback.show';
      await page.waitForSelector(fallbackSelector, { timeout: 15000 }).catch(e => fail(item.name + ' no-WebGL fallback', e));
      if (!(await page.locator('h1').first().isVisible())) fail(item.name + ' no-WebGL content', 'Semantic heading is not visible');
      if (item.name === 'P03 GLSL transition') {
        const slider = page.locator('#progress');
        await slider.focus();
        await page.keyboard.press('End');
        if (await slider.inputValue() !== '100' || (await page.locator('#readout').innerText()).trim() !== '100%') {
          fail('P03 no-WebGL keyboard control', 'Slider or output stopped working in fallback');
        }
      } else if (item.name === 'P04 particle field' && !(await page.locator('#toggle').isDisabled())) {
        fail('P04 no-WebGL control state', 'Motion control should be disabled when WebGL is unavailable');
      } else if (item.name === 'P05 raycaster selection') {
        await page.locator('#select-2').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('#select-2').getAttribute('aria-pressed') !== 'true') fail('P05 no-WebGL keyboard control', 'Selection button did not work without WebGL');
      } else if (item.name === 'P06 Arabic RTL composition') {
        await page.locator('#view-orbit').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('#view-orbit').getAttribute('aria-pressed') !== 'true') fail('P06 no-WebGL keyboard control', 'Arabic view selection failed without WebGL');
        if (!(await page.locator('#status').innerText()).includes('الممتد')) fail('P06 no-WebGL status', 'Arabic status did not update in fallback');
      } else if (item.name === 'P07 integrated Arabic exhibition') {
        await page.locator('[data-material="bronze"]').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('[data-material="bronze"]').getAttribute('aria-pressed') !== 'true') fail('P07 no-WebGL material control', 'Material selection failed without WebGL');
      } else if (item.name === 'P09 Noor Atelier lighting landing') {
        await page.locator('[data-light="neutral"]').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('[data-light="neutral"]').getAttribute('aria-pressed') !== 'true') fail('P09 no-WebGL lighting controls', 'Light controls failed without WebGL');
      } else if (item.name === 'P08 Arabic product configurator') {
        await page.locator('[data-finish="ivory"]').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('[data-finish="ivory"]').getAttribute('aria-pressed') !== 'true') fail('P08 no-WebGL finish control', 'Finish selection failed without WebGL');
        if (!(await page.locator('#price').innerText()).includes('1010')) fail('P08 no-WebGL price', 'Price did not update without WebGL');
      }
      await page.close();
      console.log('PASS:', item.name, 'WebGL-disabled fallback');
    }
  } finally {
    await fallbackBrowser.close();
  }

  // Inject a real WebGL context-loss event and verify each prototype's visible fallback.
  for (const item of cases) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const response = await page.goto('http://127.0.0.1:4173' + item.path, { waitUntil: 'networkidle', timeout: 45000 });
    if (!response?.ok()) fail(item.name + ' context-loss HTTP', 'HTTP response was not successful');
    await page.waitForSelector('canvas', { timeout: 15000 }).catch(e => fail(item.name + ' context-loss canvas', e));
    const lost = await page.locator('canvas').first().evaluate(canvas => {
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      const extension = gl?.getExtension('WEBGL_lose_context');
      if (!extension) return false;
      extension.loseContext();
      return true;
    }).catch(() => false);
    if (!lost) {
      fail(item.name + ' context-loss injection', 'WEBGL_lose_context extension unavailable');
    } else {
      const fallbackSelector = item.name === 'P01 hero' ? '#fallback.visible' : '#fallback.show';
      await page.waitForSelector(fallbackSelector, { timeout: 5000 }).catch(e => fail(item.name + ' context-loss fallback', e));
      if (!(await page.locator('h1').first().isVisible())) fail(item.name + ' context-loss semantic content', 'Heading disappeared after context loss');
      if (item.name === 'P05 raycaster selection') {
        await page.locator('#select-1').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('#select-1').getAttribute('aria-pressed') !== 'true') fail('P05 context-loss controls', 'Keyboard selection stopped after context loss');
      }
      if (item.name === 'P06 Arabic RTL composition') {
        await page.locator('#view-orbit').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('#view-orbit').getAttribute('aria-pressed') !== 'true') fail('P06 context-loss controls', 'RTL view selection stopped after context loss');
      }
      if (item.name === 'P07 integrated Arabic exhibition') {
        await page.locator('[data-material="bronze"]').focus();
        await page.keyboard.press('Space');
        if (await page.locator('[data-material="bronze"]').getAttribute('aria-pressed') !== 'true') fail('P07 context-loss controls', 'Material selection stopped after context loss');
      }
      if (item.name === 'P09 Noor Atelier lighting landing') {
        await page.locator('[data-light="warm"]').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('[data-light="warm"]').getAttribute('aria-pressed') !== 'true') fail('P09 context-loss controls', 'Lighting controls stopped after context loss');
      }
      if (item.name === 'P08 Arabic product configurator') {
        await page.locator('[data-light="neutral"]').focus();
        await page.keyboard.press('Enter');
        if (await page.locator('[data-light="neutral"]').getAttribute('aria-pressed') !== 'true') fail('P08 context-loss controls', 'Light selection stopped after context loss');
      }
    }
    await page.close();
    console.log(lost ? 'PASS:' : 'FAIL:', item.name, 'WebGL context-loss fallback');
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
