"use strict";
global.window=global;
require("../docs/consulting/industry-scope.js");
require("../docs/consulting/process-checklists.js");
const scope=global.FSAIndustryScope;
const groups=global.FSA_PROCESS_CHECKLISTS.checklists;
const now=Date.now(),future=Date.parse("2027-05-01T00:00:00Z");
const aliases=scope.canonicalProcess;
const failures=[],reached=[],deferred=[];
for(const group of groups){
 if(group.id==="snacks-extrusion-frying"&&now<future){deferred.push(group.id);continue}
 let match=null;
 for(const industry of group.industry||[]){
  const available=scope.allowedProducts(industry);
  const candidates=(group.products||[]).includes("*")?available:available.filter(p=>(group.products||[]).includes(p));
  for(const product of candidates){
   const operations=scope.allowedProcesses(industry,[product]);
   const overlap=[...new Set((group.processes||[]).flatMap(aliases))].filter(p=>operations.includes(p));
   if(overlap.length){match={industry,product,overlap};break}
  }
  if(match)break;
 }
 if(match)reached.push({id:group.id,...match});
 else failures.push(group.id);
}
if(failures.length)throw new Error("Unreachable scoped process checklists: "+failures.join(", "));
if(groups.length!==15)throw new Error("Expected 15 checklist groups, got "+groups.length);
if(reached.length+deferred.length!==groups.length)throw new Error("Checklist reachability accounting mismatch");
if(now<future&&!deferred.includes("snacks-extrusion-frying"))throw new Error("Future effective snacks checklist must remain deferred before 2027-05-01");
console.log("Process checklist scope coverage:",JSON.stringify({groups:groups.length,reachableNow:reached.length,deferredByEffectiveDate:deferred.length,matched:reached}));
