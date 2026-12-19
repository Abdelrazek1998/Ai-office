import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base='http://127.0.0.1:4173';
const cases=[
 ['P01 hero','/p01-threejs-hero/index.html'],
 ['P02 scroll sequence','/p02-scroll-directed-3d/index.html'],
 ['P03 GLSL transition','/p03-glsl-image-transition/index.html'],
 ['P04 particle field','/p04-fixed-step-particles/index.html'],
 ['P05 raycaster selection','/p05-raycaster-accessible-selection/index.html'],
 ['P06 Arabic RTL composition','/p06-arabic-rtl-cinematic/index.html'],
 ['P07 integrated Arabic exhibition','/p07-integrated-arabic-cinematic/index.html'],
 ['P08 Arabic product configurator','/p08-product-configurator/index.html'],
 ['P09 Noor Atelier lighting landing','/p09-noor-atelier/index.html'],
 ['P07 reduced-motion static control','/p07-integrated-arabic-cinematic/index.html']
];
const server=await import('node:http').then(({createServer})=>createServer((req,res)=>{
 import('node:fs').then(({createReadStream,existsSync})=>{
  const root='research/cinematic-web-mastery/prototypes';
  const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/,'');
  const file=root+'/'+rel;
  if(!existsSync(file)){res.writeHead(404).end('Not found');return;}
  res.setHeader('Content-Type',file.endsWith('.mjs')?'text/javascript':'text/html');
  createReadStream(file).pipe(res);
 });
}));
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
await mkdir('artifacts/performance',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const results=[];
const profiles=cases;
try{
 for(const [name,path] of profiles){
  const staticControl=name==='P07 reduced-motion static control';
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:staticControl?'reduce':'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const response=await page.goto(base+path,{waitUntil:'networkidle',timeout:45000});
  if(!response?.ok()) throw new Error(name+' navigation failed');
  await page.waitForTimeout(1200);
  const metrics=await page.evaluate(async()=>{
   const resources=performance.getEntriesByType('resource');
   const longTasks=[];
   let observer;
   try{observer=new PerformanceObserver(list=>longTasks.push(...list.getEntries().map(e=>e.duration)));observer.observe({type:'longtask',buffered:true});}catch{}
   const p07RenderStart=window.__p07RenderStats?.()??null;
   const frames=[];
   let last=0;
   await new Promise(resolve=>{
    let settled=false;
    const finish=()=>{if(!settled){settled=true;clearTimeout(watchdog);resolve();}};
    const watchdog=setTimeout(finish,5000);
    const tick=now=>{
     if(settled)return;
     if(last)frames.push(now-last);
     last=now;
     if(frames.length>=180){finish();return;}
     requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
   });
   observer?.disconnect();
   const p07RenderEnd=window.__p07RenderStats?.()??null;
   const p07Interval=p07RenderStart&&p07RenderEnd?{
    renderCount:p07RenderEnd.renderCount-p07RenderStart.renderCount,
    elapsedMs:+(p07RenderEnd.elapsedMs-p07RenderStart.elapsedMs).toFixed(1),
    rendersPerSecond:+((p07RenderEnd.renderCount-p07RenderStart.renderCount)/Math.max(.001,(p07RenderEnd.elapsedMs-p07RenderStart.elapsedMs)/1000)).toFixed(2)
   }:null;
   const sorted=[...frames].sort((a,b)=>a-b);
   const percentile=p=>sorted[Math.min(sorted.length-1,Math.floor((sorted.length-1)*p))]||0;
   const nav=performance.getEntriesByType('navigation')[0];
   return {
    frameSamples:frames.length,
    frameMs:{median:+percentile(.5).toFixed(2),p95:+percentile(.95).toFixed(2),max:+Math.max(...frames).toFixed(2)},
    longTasks:longTasks.length,longTaskMaxMs:+Math.max(0,...longTasks).toFixed(2),
    navigation:{domContentLoadedMs:+nav.domContentLoadedEventEnd.toFixed(1),loadEventMs:+nav.loadEventEnd.toFixed(1),responseMs:+nav.responseEnd.toFixed(1)},
    resources:{count:resources.length,transferBytes:resources.reduce((n,r)=>n+(r.transferSize||0),0),decodedBodyBytes:resources.reduce((n,r)=>n+(r.decodedBodySize||0),0)},
    jsHeapBytes:performance.memory?.usedJSHeapSize??null,
    p07RenderStats:{start:p07RenderStart,end:p07RenderEnd,measuredInterval:p07Interval},
    dpr:devicePixelRatio,viewport:{width:innerWidth,height:innerHeight}
   };
  });
  const result={name,...metrics,pageErrors:errors};
  results.push(result);
  await (await import('node:fs/promises')).writeFile('artifacts/performance/'+name.toLowerCase().replaceAll(' ','-')+'.json',JSON.stringify(result,null,2));
  console.log('PROFILE:',JSON.stringify(result));
  if(errors.length) throw new Error(name+' runtime errors: '+errors.join(' | '));
  await page.close();
 }
}finally{
 await browser.close();
 await new Promise(resolve=>server.close(resolve));
}
console.log('Performance profile complete. Treat SwiftShader results as comparative lab diagnostics, not real-GPU/mobile benchmarks.');
