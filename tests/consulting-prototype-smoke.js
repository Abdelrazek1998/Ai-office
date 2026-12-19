const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve("docs/consulting/prototype");
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8" };
const server = http.createServer((req,res) => {
  const pathname = decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);
  const file = path.resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
  if (!file.startsWith(root + path.sep) && file !== path.join(root,"index.html")) { res.writeHead(403); res.end(); return; }
  fs.readFile(file,(err,data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200,{ "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

(async () => {
  let browser;
  const errors = [];
  try {
    await new Promise(resolve => server.listen(4174,"127.0.0.1",resolve));
    browser = await chromium.launch({ headless:true });
    const context = await browser.newContext({ viewport:{width:390,height:844}, acceptDownloads:true });
    const page = await context.newPage();
    page.on("pageerror",e => errors.push(e.message));
    page.on("console",m => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    if (!(await page.title()).includes("سلامة الغذاء")) throw new Error("Application title did not load");
    if (await page.locator(".page.active").count() !== 1) throw new Error("Exactly one page must be active");
    await page.keyboard.press("Tab");
    const focus = await page.evaluate(() => ({outline:getComputedStyle(document.activeElement).outlineStyle,width:getComputedStyle(document.activeElement).outlineWidth}));
    if (focus.outline === "none" || parseFloat(focus.width) < 1) throw new Error("Visible keyboard focus is missing");
    await page.emulateMedia({reducedMotion:"reduce"});
    const animation = await page.locator(".factory-scene").evaluate(el => getComputedStyle(el).animationDuration);
    if (parseFloat(animation) > 0.1) throw new Error("Reduced motion was not respected for the factory scene");
    await page.emulateMedia({reducedMotion:"no-preference"});

    // Mobile sidebar is intentionally off-canvas until its menu is opened.
    // Open it before selecting a page; the app closes it after navigation.
    const openMobilePage = async name => {
      await page.locator("#mobile-menu").click();
      const menuState = await page.evaluate(() => {
        const root = document.querySelector(".app-shell");
        const button = document.querySelector("#mobile-menu");
        const rect = button?.getBoundingClientRect();
        return { rootClass:root?.className, buttonDisplay:button ? getComputedStyle(button).display : "missing", buttonRect:rect ? {x:rect.x,y:rect.y,width:rect.width,height:rect.height} : null, activeElement:document.activeElement?.id || document.activeElement?.tagName };
      });
      if (!(await page.locator(".app-shell").evaluate(el => el.classList.contains("menu-open")))) throw new Error("Mobile menu did not open before navigation: " + JSON.stringify(menuState) + "; browser errors: " + JSON.stringify(errors));
      await page.locator(`[data-page="${name}"]`).click();
      if (await page.locator(".app-shell").evaluate(el => el.classList.contains("menu-open"))) throw new Error("Mobile menu did not close after navigation");
    };

    // Scope cascade: parent changes must clear invalid descendants.
    await openMobilePage("scope");
    await page.locator("#industry").selectOption("storage");
    if (await page.locator("#facility").isDisabled()) throw new Error("Facility selector did not unlock after industry selection");
    if (await page.locator("#facility").inputValue() !== "") throw new Error("Changing industry did not clear facility");
    if (await page.locator("#product").inputValue() !== "" || await page.locator("#process").inputValue() !== "") throw new Error("Changing industry did not clear descendants");
    await page.locator("#facility").selectOption("cold");
    await page.locator("#product").selectOption("chilled");
    await page.locator("#process").selectOption("storage");
    if (!(await page.locator("#scope-summary-content").innerText()).includes("التخزين المتحكم")) throw new Error("Scope summary did not reflect selected process");
    await page.locator("#facility").selectOption("ambient");
    if (await page.locator("#product").inputValue() !== "" || await page.locator("#process").inputValue() !== "") throw new Error("Changing facility did not clear product/process descendants");
    await page.locator("#product").selectOption("dry");
    await page.locator("#process").selectOption("storage");
    await page.locator("#scope-save").click();
    if (!(await page.locator("#page-inspection").evaluate(el => el.classList.contains("active")))) throw new Error("Valid scope did not proceed to inspection");

    // Search, group and status filters.
    await page.locator("#inspection-search").fill("الآفات");
    if (await page.locator("[data-req]").count() !== 1) throw new Error("Inspection text search returned an incorrect result count");
    await page.locator("#inspection-search").fill("");
    await page.locator("#inspection-group").selectOption("haccp");
    if (await page.locator("[data-req]").count() !== 2) throw new Error("Inspection group filter returned an incorrect result count");
    await page.locator("#inspection-group").selectOption("");
    await page.locator("#inspection-status").selectOption("conform");
    if (await page.locator("[data-req]").count() !== 0) throw new Error("Status filter should return no conforming records initially");
    await page.locator("#inspection-status").selectOption("");

    // Nonconformity cannot be saved without objective evidence.
    await page.locator('[data-req="PRP-01"]').click();
    await page.locator('[data-result="nonconform"]').click();
    await page.locator("#save-result").click();
    if (!(await page.locator("#toast").innerText()).includes("سجّل دليلًا")) throw new Error("Nonconformity evidence gate did not block an empty record");
    await page.locator("#evidence-note").fill("سجل استلام غير مكتمل — دليل تدريبي");
    await page.locator("#save-result").click();
    if (await page.locator("#metric-assessed").innerText() !== "1") throw new Error("Saved inspection result did not update assessed metric");
    if (await page.locator("#metric-open").innerText() !== "1") throw new Error("Nonconformity did not create a linked CAPA record");

    // CAPA cannot close without effectiveness evidence.
    await openMobilePage("capa");
    await page.locator('[data-edit-capa]').first().click();
    await page.locator("#c-contain").fill("تم عزل الحالة");
    await page.locator("#c-cause").fill("لم يتم استكمال التحقق عند الاستلام");
    await page.locator("#c-action").fill("تحديث خطوة الفحص");
    await page.locator("#c-evidence").fill("سجل تدريب تجريبي");
    await page.locator("#c-reviewer").fill("مراجع مستقل — بيانات اختبار");
    await page.locator("#c-save").click();
    if ((await page.locator("#capa-list").innerText()).includes("مغلقة بعد التحقق")) throw new Error("CAPA closed without effectiveness evidence");
    await page.locator('[data-edit-capa]').first().click();
    await page.locator("#c-effect").fill("لم تتكرر الحالة خلال فترة تحقق تجريبية");
    page.once("dialog",dialog => dialog.accept());
    await page.locator("#c-save").click();
    if (!(await page.locator("#capa-list").innerText()).includes("مغلقة بعد التحقق")) throw new Error("CAPA did not close after all demo gate fields were completed");

    // Persistence and backup.
    await page.reload({waitUntil:"networkidle"});
    await openMobilePage("capa");
    if (!(await page.locator("#capa-list").innerText()).includes("مغلقة بعد التحقق")) throw new Error("Saved CAPA state did not survive reload");
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("fsos_prototype_v1")));
    if (!stored || !stored.items.some(x => x.id === "PRP-01" && x.status === "nonconform") || stored.capa.length !== 1) throw new Error("Local persistence record is incomplete");
    const backupButton = page.locator("#backup-btn");
    const backupButtonDiag = await backupButton.evaluate(el => {
      const rect=el.getBoundingClientRect();
      const hit=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
      return {rect:{x:rect.x,y:rect.y,width:rect.width,height:rect.height},hitId:hit?.id||"",hitButton:hit?.closest("#backup-btn")?.id||"",hitTag:hit?.tagName||"",blobApi:typeof URL.createObjectURL,blobType:typeof Blob};
    });
    if(backupButtonDiag.hitButton!=="backup-btn") throw new Error("Backup button is not the actual hit target: "+JSON.stringify(backupButtonDiag));
    const downloadPromise = page.waitForEvent("download");
    await backupButton.click();
    await page.waitForFunction(()=>document.querySelector("#toast")?.textContent.includes("نسخة احتياطية"));
    const toastText=await page.locator("#toast").innerText();
    if(toastText.includes("تعذر")) throw new Error("Backup handler ran but failed: "+toastText+" "+JSON.stringify(backupButtonDiag));
    const download = await downloadPromise;
    if (!download.suggestedFilename().endsWith(".json")) throw new Error("Backup export did not produce a JSON file");
    const backupPath = await download.path();
    if (!backupPath) throw new Error("Backup download did not produce a readable file");
    const backup = JSON.parse(fs.readFileSync(backupPath,"utf8"));
    if (backup.schema !== "fsos-prototype-v1" || !backup.data || !Array.isArray(backup.data.items) || backup.data.capa.length !== 1) throw new Error("Backup JSON payload is incomplete or has an unexpected schema");

    // 2D/list fallback and mobile navigation.
    await openMobilePage("overview");
    await page.locator("#scene-list").click();
    if (!(await page.locator("#scene-list-alt").isVisible())) throw new Error("Accessible alternative process list did not open");
    await page.locator("#mobile-menu").click();
    if (!(await page.locator(".app-shell").evaluate(el => el.classList.contains("menu-open")))) throw new Error("Mobile navigation menu did not open");
    await page.locator("#mobile-menu").click();
    await page.setViewportSize({width:320,height:740});
    if (await page.locator("body").evaluate(el => el.scrollWidth > window.innerWidth)) throw new Error("Horizontal overflow detected at 320px");
    await page.setViewportSize({width:1440,height:900});
    if (errors.length) throw new Error("Browser console/page errors: " + errors.join(" | "));
    console.log("PROTOTYPE BROWSER SMOKE: PASS — scope cascade, filters, evidence gate, CAPA gate, persistence, backup, keyboard focus, reduced motion, fallback and responsive width.");
    console.log("LIMITATION: this test validates prototype behavior only; it does not prove real reviewer identity, production database security, normative reference accuracy or production readiness.");
  } catch (error) {
    console.error("PROTOTYPE BROWSER SMOKE: FAIL",error);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})();
