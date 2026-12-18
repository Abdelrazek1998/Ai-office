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
  const findings=[];
  try{
    await new Promise(resolve=>server.listen(4174,"127.0.0.1",resolve));
    browser=await chromium.launch({headless:true});
    const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
    const page=await context.newPage();
    await page.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    // Scan only after route-reveal animations settle; otherwise intermediate opacity
    // values create false color-contrast failures unrelated to the final rendered UI.
    async function settlePage(){
      await page.evaluate(async()=>{
        const active=document.getAnimations().filter(animation=>animation.playState==="running");
        await Promise.all(active.map(animation=>animation.finished.catch(()=>{})));
      });
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    }
    await settlePage();
    await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});

    async function scan(route,width){
      await page.setViewportSize({width,height:width<600?844:1000});
      await settlePage();
      const result=await page.evaluate(async()=>{
        const result=await window.axe.run(document,{
          runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]}
        });
        return result.violations.map(v=>({
          id:v.id,impact:v.impact,description:v.description,help:v.help,
          helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))
        }));
      });
      findings.push({route,viewport:width,violations:result});
      console.log("AXE",JSON.stringify({route,viewport:width,violationCount:result.length,byImpact:result.reduce((a,v)=>(a[v.impact]=(a[v.impact]||0)+1,a),{})}));
    }

    await scan("home",390);
    await scan("home",1440);
    await page.locator('[data-page="setup"]').click();
    await page.locator("#page-setup.active").waitFor();
    await settlePage();
    await scan("setup",390);
    await scan("setup",1440);
    const setupDiagnostic=await page.evaluate(()=>{const section=document.querySelector("#page-setup"),field=document.querySelector("#contact-name");const rect=field.getBoundingClientRect(),style=getComputedStyle(field),sectionStyle=getComputedStyle(section);return{active:section.classList.contains("active"),sectionDisplay:sectionStyle.display,fieldDisplay:style.display,fieldVisibility:style.visibility,fieldRect:{x:rect.x,y:rect.y,width:rect.width,height:rect.height},viewport:{width:innerWidth,height:innerHeight},scrollY};});
    console.log("SETUP_FIELD_DIAGNOSTIC",JSON.stringify(setupDiagnostic));
    await page.screenshot({path:"artifacts/setup-after-scan.png",fullPage:true});
    await page.locator("#contact-name").scrollIntoViewIfNeeded();
    await page.locator("#contact-name").waitFor({state:"visible"});
    await page.locator("#contact-name").fill("اختبار الوصول");
    await page.locator("#org-name").fill("منشأة اختبار");
    await page.locator("#org-country").fill("السعودية");
    await page.locator("#org-city").fill("جدة");
    await page.locator("#industry").selectOption("CIV-4");
    await page.locator("#products-search").fill("بسكويت");
    await page.locator("#products-picker .picker-option").filter({hasText:"مخبوزات وبسكويت"}).locator("input").check();
    await page.locator("#processes-search").fill("خبز");
    await page.locator("#processes-picker .picker-option").filter({hasText:"خبز"}).locator("input").check();
    await page.locator('#setup-form button[type="submit"]').click();
    await page.locator("#page-audit.active").waitFor();
    await settlePage();
    await page.locator('[data-page="home"]').click();
    await page.locator("#page-home.active").waitFor();
    await settlePage();
    const recentAudit=page.locator("#recent-audits [data-open]").first();
    if(await recentAudit.evaluate(el=>el.tagName)!=="BUTTON")throw new Error("Recent audit entry is not a semantic keyboard-operable button");
    await recentAudit.focus();
    await recentAudit.press("Enter");
    await page.locator("#page-audit.active").waitFor();
    await settlePage();
    await scan("audit",390);
    await scan("audit",1440);
    await page.locator('[data-page="nc"]').click();
    await page.locator("#page-nc.active").waitFor();
    await settlePage();
    const ncClauseGeometry=await page.locator("#nc-clause").evaluate(el=>{
      const rect=el.getBoundingClientRect(),parent=el.parentElement,parentRect=parent.getBoundingClientRect();
      const next=parent.nextElementSibling,nextRect=next?.getBoundingClientRect();
      const computed=getComputedStyle(el);
      return {rect:{x:rect.x,y:rect.y,width:rect.width,height:rect.height,bottom:rect.bottom},parent:{tag:parent.tagName,className:parent.className,rect:{x:parentRect.x,y:parentRect.y,width:parentRect.width,height:parentRect.height,bottom:parentRect.bottom}},next:next?{tag:next.tagName,text:next.innerText?.slice(0,60),rect:{x:nextRect.x,y:nextRect.y,width:nextRect.width,height:nextRect.height}}:null,style:{display:computed.display,minHeight:computed.minHeight,height:computed.height,margin:computed.margin,padding:computed.padding}};
    });
    console.log("NC_CLAUSE_GEOMETRY",JSON.stringify(ncClauseGeometry));
    await scan("nc",390);
    await scan("nc",1440);
    await page.locator('[data-page="library"]').click();
    await page.locator("#page-library.active").waitFor();
    await settlePage();
    await scan("library",390);
    await scan("library",1440);
    await page.locator('[data-page="reports"]').click();
    await page.locator("#page-reports.active").waitFor();
    await settlePage();
    await scan("reports",390);
    await scan("reports",1440);

    fs.mkdirSync("artifacts",{recursive:true});
    fs.writeFileSync("artifacts/accessibility-report.json",JSON.stringify({generatedAt:new Date().toISOString(),standard:"WCAG 2.2 AA automated axe-core scan",routes:findings},null,2));
    const blocking=findings.flatMap(x=>x.violations.map(v=>({...v,route:x.route}))).filter(v=>v.impact==="critical"||v.impact==="serious");
    const total=findings.reduce((n,x)=>n+x.violations.length,0);
    console.log("ACCESSIBILITY SUMMARY",JSON.stringify({routes:findings.length,totalViolations:total,blockingViolations:blocking.length,report:"artifacts/accessibility-report.json"}));
    if(blocking.length){
      console.error("Critical/serious accessibility violations must be fixed before acceptance.");
      process.exitCode=1;
    }else if(total){
      console.warn("No critical/serious violations; moderate/minor findings remain for manual triage.");
    }else{
      console.log("No axe-core violations detected in the six scanned route states.");
    }
  }catch(error){
    console.error(error);
    process.exitCode=1;
  }finally{
    if(browser) await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
})();
