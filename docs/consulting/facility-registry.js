(function(root,factory){
 const api=factory();
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.FSAFacilityRegistry=api;
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const VERSION="1.0", MODE="local-editable-not-tamper-proof";
 const isRecord=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
 const list=(v,max=50000)=>Array.isArray(v)?v.slice(0,max):[];
 const str=(v,max=300)=>typeof v==="string"?v.trim().slice(0,max):"";
 const date=v=>{const s=str(v,40);return s&&Number.isFinite(Date.parse(s))?new Date(s).toISOString():"";};
 const id=prefix=>prefix+"-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);
 const state=v=>["active","inactive","archived"].includes(v)?v:"active";
 const review=v=>["not-reviewed","under-review","accepted","rejected"].includes(v)?v:"not-reviewed";
 const refs=v=>list(v,100).map(x=>str(x,300)).filter(Boolean);
 const entity=(raw,type)=>{
  if(!isRecord(raw))return null;
  const common={id:str(raw.id,120),name:str(raw.name,240),status:state(raw.status),reviewStatus:review(raw.reviewStatus),createdAt:date(raw.createdAt),updatedAt:date(raw.updatedAt)};
  if(!common.id||!common.name)return null;
  if(type==="organizations")return {...common,legalName:str(raw.legalName,240),country:str(raw.country,120),registrationRef:str(raw.registrationRef,160)};
  if(type==="facilities")return {...common,organizationId:str(raw.organizationId,120),siteCode:str(raw.siteCode,120),country:str(raw.country,120),city:str(raw.city,120),address:str(raw.address,500)};
  if(type==="scopes")return {...common,facilityId:str(raw.facilityId,120),title:str(raw.title,240)||common.name,scopeText:str(raw.scopeText,3000),effectiveFrom:date(raw.effectiveFrom),effectiveTo:date(raw.effectiveTo),evidenceRefs:refs(raw.evidenceRefs)};
  if(type==="productFamilies")return {...common,facilityId:str(raw.facilityId,120),familyCode:str(raw.familyCode,120),description:str(raw.description,1000)};
  if(type==="products")return {...common,facilityId:str(raw.facilityId,120),familyId:str(raw.familyId,120),productCode:str(raw.productCode,120),description:str(raw.description,1000)};
  if(type==="processes")return {...common,facilityId:str(raw.facilityId,120),processCode:str(raw.processCode,120),description:str(raw.description,1000)};
  if(type==="lines")return {...common,facilityId:str(raw.facilityId,120),lineCode:str(raw.lineCode,120),processIds:refs(raw.processIds)};
  return null;
 };
 const COLLECTIONS=["organizations","facilities","scopes","productFamilies","products","processes","lines"];
 function emptyRegistry(){return {schemaVersion:VERSION,integrityMode:MODE,...Object.fromEntries(COLLECTIONS.map(k=>[k,[]])),auditContexts:[]};}
 function normalizeRegistry(raw){
  const src=isRecord(raw)?raw:{},out=emptyRegistry();
  for(const key of COLLECTIONS){
   const seen=new Set();
   out[key]=list(src[key]).map(x=>entity(x,key)).filter(x=>{if(!x||seen.has(x.id))return false;seen.add(x.id);return true;});
  }
  const seenContexts=new Set();
  out.auditContexts=list(src.auditContexts,5000).filter(isRecord).map(x=>{
   const contextId=str(x.contextId,120),auditId=str(x.auditId,120),facilityId=str(x.facilityId,120);
   if(!contextId||!auditId||!facilityId||seenContexts.has(contextId))return null;
   seenContexts.add(contextId);
   const snapshot=isRecord(x.snapshot)?x.snapshot:{};
   return {contextId,auditId,facilityId,scopeId:str(x.scopeId,120),productIds:refs(x.productIds),processIds:refs(x.processIds),lineIds:refs(x.lineIds),snapshot:{facilityName:str(snapshot.facilityName,240),organizationName:str(snapshot.organizationName,240),scopeTitle:str(snapshot.scopeTitle,240),products:list(snapshot.products,100).map(y=>str(y,240)).filter(Boolean),processes:list(snapshot.processes,100).map(y=>str(y,240)).filter(Boolean),lines:list(snapshot.lines,100).map(y=>str(y,240)).filter(Boolean)},capturedAt:date(x.capturedAt),reviewStatus:review(x.reviewStatus),integrityMode:MODE};
  }).filter(Boolean);
  return out;
 }
 function validateRegistry(raw,audits){
  const source=isRecord(raw)?raw:{},r=normalizeRegistry(source),errors=[],ids={};
  for(const key of COLLECTIONS){const rawIds=new Set();for(const x of list(source[key])){const rawId=isRecord(x)?str(x.id,120):"";if(rawId&&rawIds.has(rawId))errors.push("duplicate "+key+" id "+rawId);if(rawId)rawIds.add(rawId);}ids[key]=new Map();for(const x of r[key])ids[key].set(x.id,x);}
  const rawContextIds=new Set();for(const x of list(source.auditContexts)){const rawId=isRecord(x)?str(x.contextId,120):"";if(rawId&&rawContextIds.has(rawId))errors.push("duplicate audit context id "+rawId);if(rawId)rawContextIds.add(rawId);}
  for(const f of r.facilities){if(!ids.organizations.has(f.organizationId))errors.push("facility "+f.id+" has missing organization");}
  for(const s of r.scopes){if(!ids.facilities.has(s.facilityId))errors.push("scope "+s.id+" has missing facility");if(s.effectiveFrom&&s.effectiveTo&&Date.parse(s.effectiveTo)<Date.parse(s.effectiveFrom))errors.push("scope "+s.id+" has invalid effective date range");}
  for(const key of ["productFamilies","products","processes","lines"]){for(const x of r[key])if(!ids.facilities.has(x.facilityId))errors.push(key+" "+x.id+" has missing facility");}
  for(const p of r.products){if(p.familyId&&(!ids.productFamilies.has(p.familyId)||ids.productFamilies.get(p.familyId).facilityId!==p.facilityId))errors.push("product "+p.id+" has invalid family relationship");}
  for(const line of r.lines){for(const processId of line.processIds){const p=ids.processes.get(processId);if(!p||p.facilityId!==line.facilityId)errors.push("line "+line.id+" has invalid process relationship "+processId);}}
  const auditIds=new Set(list(audits,500).filter(isRecord).map(a=>str(a.id,120)));
  for(const c of r.auditContexts){
   if(!auditIds.has(c.auditId))errors.push("audit context "+c.contextId+" has missing audit");
   const f=ids.facilities.get(c.facilityId);if(!f)errors.push("audit context "+c.contextId+" has missing facility");
   if(c.scopeId){const s=ids.scopes.get(c.scopeId);if(!s||s.facilityId!==c.facilityId)errors.push("audit context "+c.contextId+" has invalid scope");}
   for(const [key,collection] of [["productIds","products"],["processIds","processes"],["lineIds","lines"]])for(const entityId of c[key]){const e=ids[collection].get(entityId);if(!e||e.facilityId!==c.facilityId)errors.push("audit context "+c.contextId+" has cross-facility "+collection+" reference "+entityId);}
  }
  return [...new Set(errors)];
 }
 function createAuditContext(raw,input,audits,now){
  const r=normalizeRegistry(raw),x=isRecord(input)?input:{},auditId=str(x.auditId,120),facilityId=str(x.facilityId,120);
  if(!list(audits,500).some(a=>a?.id===auditId))throw Error("المراجعة المحددة غير موجودة");
  const facility=r.facilities.find(f=>f.id===facilityId&&f.status==="active");if(!facility)throw Error("المنشأة غير موجودة أو غير نشطة");
  const org=r.organizations.find(o=>o.id===facility.organizationId);if(!org||org.status!=="active")throw Error("المنظمة المرتبطة بالمنشأة غير موجودة أو غير نشطة");
  const scopeId=str(x.scopeId,120),scope=scopeId?r.scopes.find(s=>s.id===scopeId&&s.facilityId===facilityId&&s.status==="active"):null;
  if(scopeId&&!scope)throw Error("نطاق المنشأة غير صالح");
  const resolve=(key,collection)=>list(x[key],100).map(v=>str(v,120)).filter(Boolean).map(entityId=>{const e=r[collection].find(z=>z.id===entityId&&z.facilityId===facilityId&&z.status==="active");if(!e)throw Error("مرجع "+collection+" غير صالح أو لا يتبع المنشأة المحددة");return e;});
  const products=resolve("productIds","products"),processes=resolve("processIds","processes"),lines=resolve("lineIds","lines");
  for(const line of lines)if(line.processIds.some(pid=>!processes.some(p=>p.id===pid))&&line.processIds.length)throw Error("يجب أن تتضمن المراجعة العمليات المرتبطة بخط الإنتاج المختار");
  if(r.auditContexts.some(c=>c.auditId===auditId))throw Error("يوجد بالفعل سياق منشأة لهذه المراجعة");
  const context={contextId:id("CTX"),auditId,facilityId,scopeId,productIds:products.map(p=>p.id),processIds:processes.map(p=>p.id),lineIds:lines.map(p=>p.id),snapshot:{facilityName:facility.name,organizationName:org.name,scopeTitle:scope?.title||"",products:products.map(p=>p.name),processes:processes.map(p=>p.name),lines:lines.map(p=>p.name)},capturedAt:date(now)||new Date().toISOString(),reviewStatus:"not-reviewed",integrityMode:MODE};
  r.auditContexts.push(context);
  return {registry:r,context};
 }
 return {VERSION,MODE,COLLECTIONS,emptyRegistry,normalizeRegistry,validateRegistry,createAuditContext};
});
