const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve("docs/consulting");
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json", ".webmanifest":"application/manifest+json" };
const server = http.createServer((req,res)=>{
  let pathname = decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);
  if(pathname === "/") pathname = "/index.html";
  const file = path.resolve(root, "." + pathname);
  if(!file.startsWith(root + path.sep) && file !== path.join(root,"index.html")){res.writeHead(403);res.end();return}
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404);res.end("Not found");return}
    res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream"});
    res.end(data);
  });
});

(async()=>{
 let browser;
 const errors=[];
 try{
  await new Promise(resolve=>server.listen(4173,"127.0.0.1",resolve));
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
  const page=await context.newPage();
  page.on("pageerror",error=>errors.push(error.message));
  page.on("console",message=>{if(message.type()==="error")errors.push(message.text())});
  await page.goto("http://127.0.0.1:4173/",{waitUntil:"networkidle"});
  await page.keyboard.press("Tab");
  const focusStyle=await page.evaluate(()=>{const s=getComputedStyle(document.activeElement);return {style:s.outlineStyle,width:s.outlineWidth}});
  if(focusStyle.style==="none"||parseFloat(focusStyle.width)<1)throw new Error("Keyboard focus indicator is not visible");
  await page.emulateMedia({reducedMotion:"reduce"});
  const reducedMotion=await page.locator(".floating-chip").first().evaluate(el=>getComputedStyle(el).animationDuration);
  if(parseFloat(reducedMotion)>0.1)throw new Error("Reduced-motion preference was not respected");
  await page.emulateMedia({reducedMotion:"no-preference"});
  fs.mkdirSync("artifacts",{recursive:true});
  if(!(await page.title()).includes("سلامة الغذاء"))throw new Error("Application title did not load");
  await page.setViewportSize({width:1440,height:1000});
  await page.screenshot({path:"artifacts/home-desktop.png",fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:"artifacts/home-mobile.png",fullPage:true});
   if(!(await page.locator("#global-filter").evaluate(el=>el.classList.contains("is-collapsed"))))throw new Error("Mobile workspace filters should start collapsed");
   await page.locator("#gf-toggle").click();
   if(await page.locator("#gf-toggle").getAttribute("aria-expanded")!=="true")throw new Error("Mobile filter toggle did not expand the filter controls");

  await page.locator('[data-page="setup"]').click();
  await page.locator('#setup-form button[type="submit"]').click();
  if(await page.locator("#contact-name").getAttribute("aria-invalid")!=="true")throw new Error("Required-field validation did not mark the field invalid");
  if(!(await page.locator("#contact-name").locator("xpath=..").locator(".field-error").isVisible()))throw new Error("Inline validation message was not rendered");
  await page.locator("#contact-name").fill("اختبار الجودة");
  if(await page.locator("#contact-name").getAttribute("aria-invalid"))throw new Error("Inline validation error did not clear after correction");
  if(!(await page.locator("#save-state").getAttribute("class")).includes("is-dirty"))throw new Error("Unsaved-change state did not appear");
  await page.locator("#org-name").fill("منشأة اختبار");
  await page.locator("#org-country").fill("السعودية");
  await page.locator("#org-city").fill("جدة");
  await page.locator("#industry").selectOption("CIV-4");
  await page.locator("#products-search").fill("بسكويت");
  await page.locator("#products-picker .picker-option").filter({hasText:"مخبوزات وبسكويت"}).locator("input").check();
  await page.locator("#processes-search").fill("خبز");
  await page.locator("#processes-picker .picker-option").filter({hasText:"خبز"}).locator("input").check();
  if(!(await page.locator("#products-count").innerText()).includes("1"))throw new Error("Product picker selection was not reflected");
  if(await page.locator("#prp-profile").inputValue()!=="foodManufacturing"||!(await page.locator("#prp-profile").isDisabled()))throw new Error("FSSC V7 did not lock the correct PRP profile for CIV-4");
  const dLabel=await page.locator("#industry option[value=\"D\"]").innerText();
  const animalScopeNote=await page.locator(".industry-scope-note").innerText();
  if(!dLabel.includes("غير المنزلية")||!animalScopeNote.includes("لا تختَر D")||!animalScopeNote.includes("CIV"))throw new Error("FSSC V7 animal-food category scope is ambiguous");
  const ci1Label=await page.locator("#industry option[value=\"CI-1\"]").innerText();
  const civ4Label=await page.locator("#industry option[value=\"CIV-4\"]").innerText();
  if(ci1Label.includes("الحشرات")||!civ4Label.includes("اعتبارًا من 1 مايو 2027"))throw new Error("Future-effective BoS scope changes are presented as already effective");
  await page.locator("#industry").selectOption("CI-1");
  if(await page.locator("#prp-profile").inputValue()!=="foodManufacturing")throw new Error("FSSC V7 did not map CI-1 to the food-manufacturing PRP profile");
  await page.locator("#industry").selectOption("I-1");
  if(await page.locator("#prp-profile").inputValue()!=="packagingManufacturing")throw new Error("FSSC V7 did not map I-1 to the packaging PRP profile");
  await page.locator("#industry").selectOption("CIV-4");
  await page.locator("#industry").selectOption("I");
  if(await page.locator("#prp-profile").inputValue()!=="packagingManufacturing")throw new Error("FSSC V7 did not map category I to ISO 22002-4");
  await page.locator("#industry").selectOption("CIV-4");
  await page.locator('#setup-form button[type="submit"]').click();
  await page.locator("#page-audit.active").waitFor();
  await page.setViewportSize({width:1440,height:1000});
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:"artifacts/audit-desktop.png"});
  // A status in one section must not leak into another selected section.
  await page.locator("#section-tabs [data-section=\"prp\"]").click();
  if(await page.locator("#question-list .question").count()<40)throw new Error("Detailed ISO 22002 PRP question bank was not loaded for manufacturing category");
  if(await page.locator("#question-list .question").first().locator("[data-clause]").inputValue()!=="4.1")throw new Error("Primary PRP clause 4.1 was not prefilled from ISO 22002-100");
  if(!(await page.locator("#question-list .question").first().locator(".reference-catalogue").innerText()).includes("الإحالة الرقمية تحتاج تحققًا"))throw new Error("Provisional PRP clause suggestion was incorrectly marked as verified");
  await page.locator("#question-list .question").first().locator("[data-status]").selectOption("yes");
  const sectionIds=await page.locator("#section-tabs [data-section]").evaluateAll(nodes=>nodes.map(node=>node.dataset.section));
  if(sectionIds.length<2)throw new Error("Audit fixture must contain at least two sections");
  await page.locator("#section-tabs [data-section]").nth(1).click();
  await page.locator("#gf-section").selectOption(sectionIds[1]);
  await page.locator("#gf-status").selectOption("yes");
  if(!(await page.locator("#global-filter-count").innerText()).includes("0 مراجعة"))throw new Error("Global status filter leaked a result from a different section");
  await page.locator("#gf-reset").click();

  // Unified filters: linked industry/product/process/section, live counts, reset and persistence.
  await page.locator("#gf-industry").selectOption("CIV-4");
  if(await page.locator("#global-filter-count").innerText().then(x=>!x.includes("1 مراجعة")))throw new Error("Global industry filter did not update live counts");
  const officialSources=await page.evaluate(()=>({scheme:window.FSCO_REFERENCE_LIBRARY.fsscV7.schemeDocumentUrl,bos:window.FSCO_REFERENCE_LIBRARY.fsscV7.boardOfStakeholdersDecisionList}));
  if(!officialSources.scheme.endsWith("FSSC-22000-Scheme-Version-7.pdf")||officialSources.bos.edition!=="December 2026"||officialSources.bos.decisions.length!==5)throw new Error("FSSC V7 official scheme or current BoS decision list metadata is incomplete");
  if(!officialSources.bos.decisions.find(d=>d.id==="#4").summary.includes("شروط استثناء")||!officialSources.bos.decisions.find(d=>d.id==="#5").summary.includes("النشطة والذكية"))throw new Error("BoS decisions #4/#5 summaries are incomplete or misleading");
  const v7Refs=await page.evaluate(()=>window.FSCO_REFERENCE_LIBRARY.fsscV7.categoryPRPs);
  if(v7Refs["CIV-4"].join(",")!=="prp100,prp1"||v7Refs.FII.length!==0||v7Refs.I.join(",")!=="prp100,prp4")throw new Error("FSSC V7 category-to-PRP matrix is incorrect");
  const sectorPrp=await page.evaluate(()=>{const b=window.FSCO_QBANK.prp,p=window.FSCO_REFERENCE_LIBRARY.fsscV7.categoryPRPs;return {E:p.E.includes("prp2")&&b.some(q=>q.referenceId==="prp2"),I:p.I.includes("prp4")&&b.some(q=>q.referenceId==="prp4"),G:p.G.includes("prp5")&&b.some(q=>q.referenceId==="prp5"),D:p.D.includes("prp6")&&b.some(q=>q.referenceId==="prp6"),FI:p.FI.includes("prp7")&&b.some(q=>q.referenceId==="prp7"),FII:p.FII.length===0&&!b.some(q=>q.referenceId==="prpFII")}});
  if(!Object.values(sectorPrp).every(Boolean)){const diag=await page.evaluate(()=>({bankLength:window.FSCO_QBANK?.prp?.length,ids:window.FSCO_QBANK?.prp?.slice(-18).map(q=>q.referenceId),matrix:window.FSCO_REFERENCE_LIBRARY.fsscV7.categoryPRPs}));throw new Error("Sector-specific PRP question banks are missing or incorrectly mapped: "+JSON.stringify({sectorPrp,diag}));}
  const misplacedPrp=await page.evaluate(()=>window.FSCO_QBANK.haccp.some(q=>q&&typeof q==="object"&&q.referenceId&&q.referenceId.startsWith("prp")));
  if(misplacedPrp)throw new Error("Sector-specific PRP questions are incorrectly placed in the HACCP section");
  const provisionalRefs=await page.evaluate(()=>window.FSCO_QBANK.prp.every(q=>typeof q==="string"||q.referenceVerification==="needs-review"));
  if(!provisionalRefs)throw new Error("A provisional ISO 22002 clause suggestion is incorrectly marked as verified");
  const fsscClauseIds=await page.locator("#fssc-v7-clauses .fssc-clause-top strong").allTextContents();
  if(!fsscClauseIds.includes("2.5.1")||!fsscClauseIds.includes("2.5.12")||fsscClauseIds.includes("2.5.14"))throw new Error("FSSC V7 clause navigator does not respect category applicability");
  await page.locator("#fssc-clause-search").fill("2.5.12");
  if(await page.locator("#fssc-v7-clauses .fssc-clause").count()!==1)throw new Error("FSSC V7 clause navigator search did not filter results");
  await page.locator("#fssc-clause-search").fill("");
  await page.locator("#gf-section").selectOption("prp");
  await page.locator("#gf-product").selectOption({label:"مخبوزات وبسكويت"});
  await page.locator("#gf-process").selectOption({label:"خبز"});
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:"artifacts/filter-workspace-desktop.png"});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:"artifacts/filter-workspace-mobile.png",fullPage:true});
  await page.setViewportSize({width:1440,height:1000});
  await page.locator("#gf-save").click();
  if(!(await page.locator("#gf-feedback").innerText()).includes("تم حفظ"))throw new Error("Global filter save did not confirm");
  await page.locator("#gf-reset").click();
  if(await page.locator("#gf-industry").inputValue()!=="")throw new Error("Global filter reset did not clear linked filters");
  await page.locator("#gf-search").fill("منشأة اختبار");
  if(!(await page.locator("#global-filter-count").innerText()).includes("1 مراجعة"))throw new Error("Global text search did not match the audit");
  await page.locator("#gf-search").fill("نص غير موجود");
  if(!(await page.locator("#global-filter-count").innerText()).includes("0 مراجعة"))throw new Error("Global text search did not exclude unmatched records");
  await page.locator("#gf-search").fill("");
  await page.locator("#gf-status").selectOption("pending");
  if(!(await page.locator("#global-filter-count").innerText()).includes("1 مراجعة"))throw new Error("Global status filter did not match pending audit items");
  await page.locator("#gf-status").selectOption("");
  const auditDate=await page.locator("#audit-date").inputValue();
  await page.locator("#gf-from").fill(auditDate);
  await page.locator("#gf-to").fill(auditDate);
  if(!(await page.locator("#global-filter-count").innerText()).includes("1 مراجعة"))throw new Error("Global date range filter did not include matching audit");
  const invalidStart=new Date(auditDate+"T00:00:00");invalidStart.setDate(invalidStart.getDate()+1);
  await page.locator("#gf-from").fill(invalidStart.toISOString().slice(0,10));
  if(!(await page.locator("#gf-feedback").innerText()).includes("لم يتم تطبيق التغيير"))throw new Error("Invalid date range did not show a blocking validation message");
  if(await page.locator("#gf-from").inputValue()!==auditDate)throw new Error("Invalid date range changed the previously applied filter state");
  await page.locator("#gf-from").fill("");
  await page.locator("#gf-to").fill("");

  await page.locator("#question-list .question").first().locator("[data-status]").selectOption("yes");
  await page.locator("#question-list .question").first().locator("[data-evidence]").fill("سجل تحقق تجريبي رقم QA-001");
  await page.locator("#question-list .question").first().locator("[data-fssc-clause]").selectOption("2.5.9");
  await page.locator("#question-list .question").first().locator("[data-fssc-paragraph]").selectOption("b");
  if(await page.locator("#question-list .question").first().locator("[data-fssc-clause]").inputValue()!=="2.5.9")throw new Error("FSSC clause selection was not saved to the audit question");
  if(await page.locator("#question-list .question").first().locator("[data-clause]").inputValue()!=="4.1")throw new Error("FSSC additional requirement overwrote the primary ISO 22002 reference");
  if(await page.locator("#question-list .question").first().locator("[data-fssc-paragraph]").inputValue()!=="b")throw new Error("FSSC paragraph selection was not saved to the audit question");
  if(await page.locator("#question-list .question").first().locator("[data-subclause]").inputValue()!=="")throw new Error("FSSC paragraph overwrote the primary ISO 22002 subclause");
  if(!(await page.locator("#question-list .question").first().locator(".question-top").innerText()).includes("ISO 22002-100:2025")||!(await page.locator("#question-list .question").first().locator(".question-top").innerText()).includes("FSSC 22000 V7 2.5.9(b)"))throw new Error("Primary PRP and FSSC references were not displayed independently");
  if(!(await page.locator("#question-list .question").first().locator("[data-related]").inputValue()).includes("5.2"))throw new Error("FSSC cross-reference mapping was not populated");
  const paraSelect=page.locator("#question-list .question").first().locator("[data-fssc-paragraph]");
  await page.locator("#question-list .question").first().locator("[data-fssc-clause]").selectOption("2.5.1");
  const p251=await paraSelect.locator("option").evaluateAll(nodes=>nodes.map(n=>n.value).filter(Boolean));
  if(p251.join(",")!=="a,b,c,d")throw new Error("FSSC 2.5.1 paragraph applicability is incorrect for category CIV");
  await paraSelect.selectOption("c");
  if(!(await page.locator("#question-list .question").first().locator("[data-related]").inputValue()).includes("ISO 22002-1:2025 10"))throw new Error("FSSC 2.5.1(c) cross-reference was not linked to ISO 22002-1:2025 clause 10");
  await page.locator("#question-list .question").first().locator("[data-fssc-clause]").selectOption("2.5.11");
  const p2511=await paraSelect.locator("option").evaluateAll(nodes=>nodes.map(n=>n.value).filter(Boolean));
  if(p2511.join(",")!=="a,d(i),d(ii),d(iii)")throw new Error("FSSC 2.5.11 paragraph applicability is incorrect for category CIV: "+p2511.join(","));


  if(!(await page.locator("#question-list .reference-catalogue").first().innerText()).includes("ISO 22002-100:2025"))throw new Error("Common PRP reference was not displayed");
  if(!(await page.locator("#question-list .reference-catalogue").first().innerText()).includes("ISO 22002-1:2025"))throw new Error("Food manufacturing PRP reference was not displayed");
  await page.locator("#audit-filter-status").selectOption("yes");
  if(await page.locator("#question-list .question").count()!==1)throw new Error("Audit result filter did not filter question data");
  await page.locator("#audit-filter-reset").click();
  await page.locator("#audit-filter-reference").selectOption("prp100");
  if(await page.locator("#question-list .question").count()===0)throw new Error("PRP reference filter returned no matching questions");
  await page.locator("#audit-filter-reset").click();

  await page.locator('[data-page="nc"]').click();
  await page.locator("#nc-context").selectOption("cert");
  await page.locator("#nc-grade").selectOption("Minor");
  if(!(await page.locator("#fssc-deadline").innerText()).includes("Part 3, 6.2.1"))throw new Error("Minor FSSC V7 deadline is missing its verified scheme reference");
  await page.locator("#nc-grade").selectOption("Major");
  if(!(await page.locator("#fssc-deadline").innerText()).includes("Part 3, 6.2.2"))throw new Error("Major FSSC V7 deadline is missing its verified scheme reference");
  await page.locator("#nc-grade").selectOption("Critical");
  if(!(await page.locator("#fssc-deadline").innerText()).includes("Part 3, 6.2.3"))throw new Error("Critical FSSC V7 deadline is missing its verified scheme reference");
  await page.locator("#nc-context").selectOption("internal");
  if((await page.locator("#fssc-deadline").innerText()).includes("28 يومًا تقويميًا"))throw new Error("Certification-body deadlines were incorrectly applied to internal reviews");
  await page.locator("#nc-description").fill("فشل اختبار كاشف المعادن ومرور منتج غير مطابق");
  await page.locator("#nc-advisor-run").click();
  const metalAdvice=await page.locator("#nc-advisor").innerText();
  if(!metalAdvice.includes("عزل المنتج")||!metalAdvice.includes("اختبارات تحدٍ"))throw new Error("CAPA advisor did not produce evidence-led metal detector containment and effectiveness actions");
  await page.locator("#nc-advisor [data-apply-capa=\"correction\"]").click();
  if(!(await page.locator("#nc-correction").inputValue()).includes("أوقف الخط المتأثر"))throw new Error("CAPA advisor did not transfer the selected containment recommendation");
  await page.locator("#nc-description").fill("احتمال تلامس تبادلي لمسببات الحساسية بعد تغيير المنتج");
  await page.locator("#nc-advisor-run").click();
  if(!(await page.locator("#nc-advisor").innerText()).includes("مصفوفة الحساسية"))throw new Error("CAPA advisor did not identify allergen-specific controls");
  if(await page.locator("#nc-advisor [data-apply-capa]").count()!==4)throw new Error("CAPA advisor did not render all four apply controls");
  await page.locator("#nc-advisor [data-apply-capa=\"root\"]").click();
  if(!(await page.locator("#nc-root").inputValue()).includes("مصفوفة الحساسية"))throw new Error("CAPA advisor root-cause suggestion did not transfer to its field");
  await page.locator("#nc-description").fill("فشل اختبار كاشف المعادن ومرور منتج غير مطابق");
  await page.locator("#nc-correction").fill("تم عزل الحالة التجريبية");
  await page.locator("#nc-root").fill("سبب تجريبي موثق");
  await page.locator("#nc-action").fill("إجراء تصحيحي تجريبي");
  await page.locator("#nc-owner").fill("مسؤول التنفيذ");
  await page.locator("#nc-due").fill("2026-12-25");
  await page.locator("#nc-form button[type=submit]").click();
  await page.locator("#nc-list .nc-card").first().waitFor();
  if(await page.locator("#nc-list .nc-card").count()!==1)throw new Error("Malformed nonconformity records were not filtered safely during import");
  await page.setViewportSize({width:1440,height:1000});
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:"artifacts/capa-desktop.png"});
  const status=page.locator("#nc-list .nc-card").first().locator("[data-nc-status]");
  await status.selectOption({label:"مغلقة بعد التحقق"});
  if(await status.inputValue()!=="مفتوحة")throw new Error("CAPA closure gate allowed closure without evidence");
  await page.locator("#nc-list .nc-card").first().locator("[data-nc-edit]").click();
  await page.locator("#nc-implementation").fill("دليل تنفيذ تجريبي QA-002");
  await page.locator("#nc-effectiveness").fill("نتيجة تحقق تجريبية تؤكد عدم التكرار");
  await page.locator("#nc-verifier").fill("مراجع مستقل");
  await page.locator("#nc-status").selectOption({label:"مغلقة بعد التحقق"});
  await page.locator("#nc-form button[type=submit]").click();
  if(await page.locator("#nc-list .nc-card").first().locator("[data-nc-status]").inputValue()!=="مغلقة بعد التحقق")throw new Error("CAPA did not close after required evidence was supplied");

  await page.locator('[data-page="library"]').click();
  await page.locator("#doc-list [data-doc]").first().click();
  await page.setViewportSize({width:1440,height:1000});
  await page.locator("#doc-workspace").scrollIntoViewIfNeeded();
  const docFieldLayout=await page.locator("#doc-edit-procedure").evaluate(el=>({field:el.getBoundingClientRect().width,label:el.closest("label").getBoundingClientRect().width}));
  if(docFieldLayout.field<docFieldLayout.label*.85)throw new Error("Document editor textarea does not fill its label width: "+JSON.stringify(docFieldLayout));
  await page.screenshot({path:"artifacts/document-editor-desktop.png"});
  await page.locator("#doc-edit-scope").fill("نطاق اختبار داخلي");
  await page.locator("#doc-edit-procedure").fill("1. خطوة تنفيذ تجريبية.\n2. خطوة تحقق تجريبية.");
  await page.locator("#doc-edit-approver").fill("معتمد الاختبار");
  await page.locator("#doc-edit-approval-date").fill("2026-12-18");
  await page.locator("#doc-edit-status").selectOption({label:"معتمد داخليًا"});
  await page.locator("#doc-editor-form button[type=submit]").click();
  if(!(await page.locator("#doc-preview").innerText()).includes("نطاق اختبار داخلي"))throw new Error("Document editor preview did not update");
  const docDebug=await page.evaluate(()=>({meta:document.querySelector("#doc-editor-meta").textContent,saveClass:document.querySelector("#save-state").className,savedAt:localStorage.getItem("fsco_saved_at_v1"),valid:document.querySelector("#doc-editor-form").checkValidity(),title:document.querySelector("#doc-edit-title").value,code:document.querySelector("#doc-edit-code").value}));
  console.log("Document save diagnostic:",JSON.stringify(docDebug));
  if(!docDebug.meta.includes("مراجعة 2"))throw new Error("Document submit handler did not save revision 2");
  const docSeedCheck=await page.evaluate(()=>({count:window.FSCO_DOC_SEED.length,unique:new Set(window.FSCO_DOC_SEED.map(d=>d.id)).size,allergen:window.FSCO_DOC_SEED.find(d=>d.code==="SOP-PRP-003")?.content?.procedure,prpRecord:window.FSCO_DOC_SEED.find(d=>d.code==="REC-PRP-001")?.content?.procedure}));
  if(docSeedCheck.count<38||docSeedCheck.unique!==docSeedCheck.count||!docSeedCheck.allergen?.includes("مصفوفة")||!docSeedCheck.prpRecord?.includes("رقم البند"))throw new Error("Complete PRP SOP and record templates were not seeded");
  await page.locator('#doc-list [data-doc="SOP-PRP-003"]').click();
  if(!(await page.locator("#doc-edit-procedure").inputValue()).includes("مسببات الحساسية"))throw new Error("Allergen SOP did not open with its detailed procedure");
  await page.locator('#doc-list [data-doc="REC-PRP-001"]').click();
  if(!(await page.locator("#doc-edit-procedure").inputValue()).includes("رقم البند والمواصفة"))throw new Error("PRP inspection record did not open with its audit fields");
  await page.waitForFunction(()=>!document.querySelector("#save-state").classList.contains("is-dirty"));

  await page.locator('[data-page="reports"]').click();
  const [backupDownload]=await Promise.all([page.waitForEvent("download"),page.locator("#export-json").click()]);
  if(!backupDownload.suggestedFilename().includes("food-safety-consulting-backup"))throw new Error("Backup export filename is incorrect");
  if(!(await page.locator("#backup-status").innerText()).includes("آخر نسخة احتياطية"))throw new Error("Backup timestamp was not recorded");
  const backupData=await page.evaluate(()=>localStorage.getItem("fsco_offline_v1"));
  const backupFile={name:"qa-backup.json",mimeType:"application/json",buffer:Buffer.from(backupData)};
  await page.locator("#import-json").setInputFiles(backupFile);
  await page.locator("#import-preview").waitFor({state:"visible"});
  if(!(await page.locator("#import-summary").innerText()).includes("مراجعة"))throw new Error("Restore preview did not summarize backup");
  await page.locator("#cancel-import").click();
  if(await page.locator("#import-preview").isVisible())throw new Error("Restore preview did not cancel");
  await page.locator("#import-json").setInputFiles(backupFile);
  await page.locator("#confirm-import").click();
  if(await page.locator("#import-preview").isVisible())throw new Error("Restore preview did not close after confirmation");

  for(const width of [320,360,390,768,1024]){
    await page.setViewportSize({width,height:900});
    const overflow=await page.evaluate(()=>({body:document.body.scrollWidth,viewport:window.innerWidth,html:document.documentElement.scrollWidth}));
    if(overflow.body>width+1||overflow.html>width+1)throw new Error("Horizontal overflow at "+width+"px: "+JSON.stringify(overflow));
  }

  const storage=await page.evaluate(()=>JSON.parse(localStorage.getItem("fsco_offline_v1")||"null"));
  if(!storage||storage.audits.length!==1||storage.ncs.length!==1||storage.docs.length<1)throw new Error("Expected records were not persisted locally");
  await page.evaluate(async()=>{await navigator.serviceWorker.ready});
  await page.reload({waitUntil:"networkidle"});
  if(!(await page.evaluate(()=>!!navigator.serviceWorker.controller)))throw new Error("Service worker did not control the page after reload");
  await context.setOffline(true);
  await page.reload({waitUntil:"domcontentloaded"});
  if(!(await page.locator("body").isVisible()))throw new Error("Offline reload failed");
  await context.setOffline(false);
  await page.reload({waitUntil:"networkidle"});
  await page.locator('[data-page="reports"]').click();
  const legacyBackup={audits:[],ncs:[],docs:[{id:"LEGACY-001",type:"SOP",title:"وثيقة قديمة",desc:"سجل قديم بدون حقل كود",version:"0.1"}]};
  await page.locator("#import-json").setInputFiles({name:"legacy-backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(legacyBackup))});
  await page.locator("#import-preview").waitFor({state:"visible"});
  await page.locator("#confirm-import").click();
  await page.locator('[data-page="library"]').click();
  await page.locator("#doc-list [data-doc]").first().click();
  if(await page.locator("#doc-edit-code").inputValue()!=="LEGACY-001")throw new Error("Legacy backup document code was not normalized");
  await page.evaluate(()=>{window.__backupXss=0});
  const hostileId='"><img src=x onerror="window.__backupXss=1">';
  const hostileSection='"><svg onload="window.__backupXss=1">';
  const hostileBackup={
   audits:[null,{id:hostileId,org:"مراجعة اختبار أمني",city:"جدة",country:"السعودية",standard:"ISO 22000:2018",date:"2026-12-18",industry:"CIV-4",industryLabel:"تصنيع غذائي",products:[],processes:[],referenceIds:[],sections:[{id:hostileSection,name:"قسم اختبار",items:[{id:hostileId,question:"سؤال اختبار آمن",status:"pending",referenceStandard:"ISO 22000:2018",clause:"",subclause:"",relatedClauses:"",evidence:"",referenceIds:[]}]}]},{id:"MALFORMED-1",org:"مراجعة ناقصة",sections:"not-an-array"}],
   ncs:[null,{id:hostileId,auditId:hostileId,description:"حالة اختبار أمني",grade:"Minor",context:"internal",status:"مفتوحة",history:[],suggestions:[]}],
   docs:[null,{id:hostileId,code:"SEC-001",type:"SOP",title:"وثيقة اختبار أمني",desc:"وصف آمن",state:"مسودة",content:{purpose:"غرض آمن",procedure:"إجراء آمن"}}]
  };
  await page.locator("#import-json").setInputFiles({name:"hostile-backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(hostileBackup))});
  await page.locator("#import-preview").waitFor({state:"visible"});
  await page.locator("#confirm-import").click();
  await page.locator('[data-page="home"]').click();
  if(await page.locator(".audit-row").count()!==2)throw new Error("Malformed audit records were not filtered safely during import");
  await page.locator(".audit-row").first().click();
  await page.locator("#question-list .question").first().waitFor();
  await page.locator('[data-page="nc"]').click();
  await page.locator("#nc-list .nc-card").first().waitFor();
  await page.locator('[data-page="library"]').click();
  await page.locator("#doc-list [data-doc]").first().click();
  if(await page.locator("#doc-edit-title").inputValue()!=="وثيقة اختبار أمني")throw new Error("Imported document ID was not safely usable after escaping");
  const hostileMarkup=await page.evaluate(()=>({xss:window.__backupXss,images:document.querySelectorAll("img[onerror],svg[onload]").length}));
  if(hostileMarkup.xss!==0||hostileMarkup.images!==0)throw new Error("Imported backup identifiers were not safely escaped: "+JSON.stringify(hostileMarkup));

  if(errors.length)throw new Error("Browser errors: "+errors.join(" | "));
  console.log("Browser smoke tests passed: keyboard focus, reduced motion, setup validation, pickers, audit evidence, CAPA gates/edit, document editor, backup/restore review, hostile backup sanitization, 5 viewport widths, local persistence, offline reload and legacy backup normalization.");
 }catch(error){
  console.error(error);
  process.exitCode=1;
 }finally{
  if(browser)await browser.close();
  await new Promise(resolve=>server.close(resolve));
 }
})();
