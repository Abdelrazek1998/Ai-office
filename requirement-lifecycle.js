(function(root,factory){
 const api=factory();
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.FSALifecycleEngine=api;
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const VERSION="1.0", HISTORY="local-append-only-not-tamper-proof";
 const getRequirementEngine=()=>{if(typeof module!=="undefined"&&module.exports){try{return require("./requirement-engine.js")}catch{}}return typeof globalThis!=="undefined"?globalThis.FSARequirementEngine:null;};
 const text=(v,max=2000)=>typeof v==="string"?v.trim().slice(0,max):"";
 const arr=(v,max=50000)=>Array.isArray(v)?v.slice(0,max):[];
 const id=(prefix)=>prefix+"-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);
 const record=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
 const clone=v=>JSON.parse(JSON.stringify(v));
 const iso=v=>{const s=text(v,60);return s&&Number.isFinite(Date.parse(s))?new Date(s).toISOString():""};
 function normalizeSource(raw){
  if(!record(raw))return null;
  const sourceId=text(raw.sourceId,120),publisher=text(raw.publisher,200),documentId=text(raw.documentId,120),title=text(raw.title,300),edition=text(raw.edition,120),officialUrl=text(raw.officialUrl,1000);
  if(!sourceId||!publisher||!documentId||!title||!edition||!/^https:\/\//i.test(officialUrl))return null;
  return {sourceId,publisher,documentId,title,edition,publicationDate:text(raw.publicationDate,30),effectiveDate:text(raw.effectiveDate,30),sourceType:text(raw.sourceType,60)||"unknown",officialUrl,accessClass:text(raw.accessClass,60)||"unknown",rightsStatus:["cleared","restricted","permission-pending","unknown","not-assessed"].includes(raw.rightsStatus)?raw.rightsStatus:"not-assessed",productUseStatus:["cleared","not-cleared","permission-required","not-assessed","not-applicable"].includes(raw.productUseStatus)?raw.productUseStatus:"not-assessed",aiProcessingStatus:["permitted","prohibited-without-permission","not-assessed","not-applicable"].includes(raw.aiProcessingStatus)?raw.aiProcessingStatus:"not-assessed",licenseIdentifier:text(raw.licenseIdentifier,200),permissionEvidenceRef:text(raw.permissionEvidenceRef,300),verificationStatus:["unverified","metadata-verified","locator-verified","source-review-required","superseded"].includes(raw.verificationStatus)?raw.verificationStatus:"metadata-only",retrievedAt:iso(raw.retrievedAt),supersedesSourceId:text(raw.supersedesSourceId,120),supersededBySourceId:text(raw.supersededBySourceId,120)};
 }
 function normalizeRevision(raw,engine){
  if(!record(raw)||!record(raw.snapshot)||!engine?.normalizeRecord)return null;
  const snapshot=engine.normalizeRecord(raw.snapshot);if(!snapshot?.requirementId)return null;
  const revisionNumber=Number(raw.revisionNumber);
  if(!Number.isInteger(revisionNumber)||revisionNumber<1)return null;
  const importedRequirementId=text(raw.requirementId,120);
  if(importedRequirementId&&importedRequirementId!==snapshot.requirementId)return null;
  const revisionId=text(raw.revisionId,120)||id("REV");
  return {revisionId,requirementId:snapshot.requirementId,revisionNumber,previousRevisionId:text(raw.previousRevisionId,120),snapshot,changeReason:text(raw.changeReason,2000)||"Imported snapshot; provenance unverified.",createdAt:iso(raw.createdAt)||new Date().toISOString(),createdByRole:text(raw.createdByRole,120)||"local-import",trustBoundary:"browser-local-only"};
 }
 function normalizeBundle(raw,requirements,audits,engine,now,registry){
  const src=record(raw)?raw:{}, stamp=iso(now)||new Date().toISOString();
  const requirementRevisions=arr(src.requirementRevisions).map(x=>normalizeRevision(x,engine)).filter(Boolean);
  const seen=new Set(), revisions=requirementRevisions.filter(x=>{if(seen.has(x.revisionId))return false;seen.add(x.revisionId);return true;});
  const changeEvents=arr(src.changeEvents,100000).filter(record).map(x=>({eventId:text(x.eventId,120)||id("EVT"),eventType:["revision-created","revision-updated","review-requested","source-superseded","applicability-decided","audit-link-created","legacy-import-migrated"].includes(x.eventType)?x.eventType:"revision-updated",requirementId:text(x.requirementId,120),revisionId:text(x.revisionId,120),previousRevisionId:text(x.previousRevisionId,120),occurredAt:iso(x.occurredAt)||stamp,actorRole:text(x.actorRole,120)||"local-import",reason:text(x.reason,2000)||"Imported event; actor and history are not authenticated.",integrityClass:"local-browser-only-not-tamper-proof"}));
  const sourceEditions=[],sourceIds=new Set();
  for(const source of arr(src.sourceEditions,10000).map(normalizeSource).filter(Boolean)){if(sourceIds.has(source.sourceId))continue;sourceIds.add(source.sourceId);sourceEditions.push(source);}
  for(const req of arr(requirements,10000)){
   if(!record(req)||!record(req.source))continue;
   const s=req.source, sid=text(s.sourceId,120);if(!sid||sourceIds.has(sid))continue;
   const source=normalizeSource({sourceId:sid,publisher:s.publisher,documentId:s.documentId,title:s.title,edition:s.edition,publicationDate:s.publicationDate,effectiveDate:s.effectiveDate,sourceType:s.sourceType,officialUrl:s.officialUrl,accessClass:req.rights?.accessClass,rightsStatus:req.rights?.status,productUseStatus:req.rights?.productUseStatus,aiProcessingStatus:req.rights?.aiProcessingStatus,licenseIdentifier:req.rights?.licenseIdentifier,permissionEvidenceRef:req.rights?.permissionEvidenceRef,verificationStatus:req.sourceVerification,retrievedAt:s.retrievedAt});
   if(source){sourceEditions.push(source);sourceIds.add(sid);}
  }
  const auditIds=new Set(arr(audits,500).filter(record).map(a=>text(a.id,128)));
  const revisionIds=new Set(revisions.map(x=>x.revisionId));
  const applicabilityDecisions=arr(src.applicabilityDecisions).filter(record).map(x=>({decisionId:text(x.decisionId,120)||id("APP"),requirementId:text(x.requirementId,120),revisionId:text(x.revisionId,120),facilityRef:text(x.facilityRef,160),facilityId:text(x.facilityId,120),scopeId:text(x.scopeId,120),scopeBasis:text(x.scopeId,120)?"registered-scope":"facility-wide",productId:text(x.productId,120),processId:text(x.processId,120),lineId:text(x.lineId,120),auditContextId:text(x.auditContextId,120),auditId:text(x.auditId,160),entitySnapshot:record(x.entitySnapshot)?{facilityName:text(x.entitySnapshot.facilityName,240),organizationName:text(x.entitySnapshot.organizationName,240),scopeTitle:text(x.entitySnapshot.scopeTitle,240),scopeBasis:text(x.scopeId,120)?"registered-scope":"facility-wide",productName:text(x.entitySnapshot.productName,240),processName:text(x.entitySnapshot.processName,240),lineName:text(x.entitySnapshot.lineName,240)}:{},productRef:text(x.productRef,160),processRef:text(x.processRef,160),lineRef:text(x.lineRef,160),status:["not-assessed","in-scope","out-of-scope","conditional","needs-site-evidence"].includes(x.status)?x.status:"not-assessed",rationale:text(x.rationale,3000),evidenceRefs:arr(x.evidenceRefs,100).map(y=>text(y,300)).filter(Boolean),decidedAt:iso(x.decidedAt)||stamp,decidedByRole:text(x.decidedByRole,120)||"local-user",reviewStatus:"not-reviewed",reviewEvidenceRef:""})).filter(x=>x.requirementId&&revisionIds.has(x.revisionId)&&x.facilityRef&&x.rationale);
  const auditRequirementLinks=arr(src.auditRequirementLinks,100000).filter(record).map(x=>({linkId:text(x.linkId,120)||id("LNK"),auditId:text(x.auditId,160),requirementId:text(x.requirementId,120),revisionId:text(x.revisionId,120),linkType:"draft-reference-only",excludedFromScoring:true,maySetPassFail:false,warning:"DRAFT REFERENCE ONLY — NOT AN APPROVED AUDIT CRITERION",linkedAt:iso(x.linkedAt)||stamp})).filter(x=>auditIds.has(x.auditId)&&revisionIds.has(x.revisionId)&&x.requirementId);
  const supersessionLinks=arr(src.supersessionLinks,10000).filter(record).map(x=>({supersessionId:text(x.supersessionId,120)||id("SUP"),fromSourceId:text(x.fromSourceId,120),toSourceId:text(x.toSourceId,120),reason:text(x.reason,2000),impactStatus:["not-assessed","review-required","reviewed-no-change","mapping-update-required","closed"].includes(x.impactStatus)?x.impactStatus:"not-assessed",affectedRevisionIds:arr(x.affectedRevisionIds,5000).map(y=>text(y,120)).filter(y=>revisionIds.has(y)),evidenceRefs:arr(x.evidenceRefs,100).map(y=>text(y,300)).filter(Boolean),createdAt:iso(x.createdAt)||stamp})).filter(x=>sourceIds.has(x.fromSourceId)&&sourceIds.has(x.toSourceId)&&x.fromSourceId!==x.toSourceId&&x.reason);
  for(const link of supersessionLinks){const oldSource=sourceEditions.find(s=>s.sourceId===link.fromSourceId),newSource=sourceEditions.find(s=>s.sourceId===link.toSourceId);if(oldSource)oldSource.supersededBySourceId=link.toSourceId;if(newSource)newSource.supersedesSourceId=link.fromSourceId;}
  if(arr(requirements,10000).length){
   const revisionedRequirements=new Set(revisions.map(r=>r.requirementId));
   for(const req of arr(requirements,10000)){
    if(!record(req)||!text(req.requirementId,120)||revisionedRequirements.has(text(req.requirementId,120))||!engine?.normalizeRecord)continue;
    const snapshot=engine.normalizeRecord(req);if(!snapshot)continue;
    const revision={revisionId:id("REV"),requirementId:snapshot.requirementId,revisionNumber:1,previousRevisionId:"",snapshot,changeReason:"Initial local migration from Requirement Record v2; imported approval and verification claims are not trusted.",createdAt:stamp,createdByRole:"migration",trustBoundary:"browser-local-only"};
    revisions.push(revision);revisionedRequirements.add(snapshot.requirementId);
    changeEvents.push({eventId:id("EVT"),eventType:"legacy-import-migrated",requirementId:snapshot.requirementId,revisionId:revision.revisionId,previousRevisionId:"",occurredAt:stamp,actorRole:"migration",reason:"Created initial local revision from legacy requirement record.",integrityClass:"local-browser-only-not-tamper-proof"});
   }
  }
  return {schemaVersion:VERSION,historyMode:HISTORY,requirementRevisions:revisions.slice(0,50000),changeEvents:changeEvents.slice(0,100000),applicabilityDecisions:applicabilityDecisions.slice(0,50000),auditRequirementLinks:auditRequirementLinks.slice(0,100000),sourceEditions:sourceEditions.slice(0,10000),supersessionLinks:supersessionLinks.slice(0,10000)};
 }
 function latestRevision(bundle,requirementId){
  return arr(bundle?.requirementRevisions).filter(x=>x.requirementId===requirementId).sort((a,b)=>b.revisionNumber-a.revisionNumber)[0]||null;
 }
 function createRevision(bundle,requirement,reason,actorRole,now){
  if(!record(requirement)||!text(requirement.requirementId,120))throw Error("متطلب غير صالح");
  if(text(reason,2000).length<5)throw Error("سبب التعديل مطلوب");
  const next=clone(bundle),engine=getRequirementEngine();
  const snapshot=engine?.normalizeRecord?engine.normalizeRecord(requirement):null;if(!snapshot)throw Error("محرك المتطلبات غير متاح");
  const prev=latestRevision(next,snapshot.requirementId),stamp=iso(now)||new Date().toISOString();
  const revision={revisionId:id("REV"),requirementId:snapshot.requirementId,revisionNumber:prev?prev.revisionNumber+1:1,previousRevisionId:prev?.revisionId||"",snapshot,changeReason:text(reason,2000),createdAt:stamp,createdByRole:text(actorRole,120)||"local-user",trustBoundary:"browser-local-only"};
  next.requirementRevisions.push(revision);next.changeEvents.push({eventId:id("EVT"),eventType:prev?"revision-updated":"revision-created",requirementId:snapshot.requirementId,revisionId:revision.revisionId,previousRevisionId:revision.previousRevisionId,occurredAt:stamp,actorRole:revision.createdByRole,reason:revision.changeReason,integrityClass:"local-browser-only-not-tamper-proof"});
  return {bundle:next,revision};
 }
 function recordApplicability(bundle,input,now,registry,audits){
  const x=record(input)?input:{},rev=arr(bundle?.requirementRevisions).find(r=>r.revisionId===text(x.revisionId,120));
  if(!rev)throw Error("نسخة المتطلب غير موجودة");
  if(text(x.rationale,3000).length<5)throw Error("مبرر الانطباق مطلوب");
  let facilityRef=text(x.facilityRef,160),facilityId="",scopeId="",productId="",processId="",lineId="",auditContextId="",auditId="",entitySnapshot={};
  if(registry){
   const contexts=arr(registry.auditContexts),context=contexts.find(c=>c.contextId===text(x.auditContextId,120));
   if(!context)throw Error("سياق المراجعة المرتبط بالمنشأة غير موجود");
   auditId=text(x.auditId,160);if(!auditId||context.auditId!==auditId||!arr(audits,500).some(a=>a?.id===auditId))throw Error("سياق المنشأة لا يطابق المراجعة المحددة");
   facilityId=text(x.facilityId,120);if(!facilityId||context.facilityId!==facilityId)throw Error("المنشأة لا تطابق سياق المراجعة");
   const facility=arr(registry.facilities).find(e=>e.id===facilityId&&e.status==="active");if(!facility)throw Error("المنشأة غير موجودة أو غير نشطة");
   const organization=arr(registry.organizations).find(e=>e.id===facility.organizationId&&e.status==="active");if(!organization)throw Error("المؤسسة المالكة للمنشأة غير موجودة أو غير نشطة");
   scopeId=text(x.scopeId,120);productId=text(x.productId,120);processId=text(x.processId,120);lineId=text(x.lineId,120);
   const check=(collection,value,label)=>{if(!value)return null;const e=arr(registry[collection]).find(z=>z.id===value&&z.facilityId===facilityId&&z.status==="active");if(!e)throw Error("مرجع "+label+" غير صالح أو لا يتبع المنشأة المحددة");return e;};
   const scope=scopeId?check("scopes",scopeId,"النطاق"):null,product=productId?check("products",productId,"المنتج"):null,process=processId?check("processes",processId,"العملية"):null,line=lineId?check("lines",lineId,"خط الإنتاج"):null;
   if(product?.familyId&&!arr(registry.productFamilies).some(f=>f.id===product.familyId&&f.status==="active"))throw Error("عائلة المنتجات المرتبطة بالمنتج غير موجودة أو غير نشطة");
   if(line?.processIds?.some(pid=>!arr(registry.processes).some(p=>p.id===pid&&p.status==="active")))throw Error("خط الإنتاج مرتبط بعملية غير نشطة");
   if(scopeId!==text(context.scopeId,120))throw Error("النطاق لا يطابق النطاق المثبت في سياق المراجعة");
   if(productId&&!context.productIds.includes(productId))throw Error("المنتج غير موجود في لقطة نطاق المراجعة");
   if(processId&&!context.processIds.includes(processId))throw Error("العملية غير موجودة في لقطة نطاق المراجعة");
   if(lineId&&!context.lineIds.includes(lineId))throw Error("خط الإنتاج غير موجود في لقطة نطاق المراجعة");
   facilityRef=facilityId;auditContextId=context.contextId;
   entitySnapshot={facilityName:context.snapshot.facilityName,organizationName:context.snapshot.organizationName,scopeTitle:context.snapshot.scopeTitle,scopeBasis:context.scopeId?"registered-scope":"facility-wide",productName:product?.name||"",processName:process?.name||"",lineName:line?.name||""};
  }else if(!facilityRef)throw Error("مرجع المنشأة مطلوب");
  const status=["in-scope","out-of-scope","conditional","needs-site-evidence"].includes(x.status)?x.status:"not-assessed";
  const stamp=iso(now)||new Date().toISOString(),next=clone(bundle),decision={decisionId:id("APP"),requirementId:rev.requirementId,revisionId:rev.revisionId,facilityRef,facilityId,scopeId,scopeBasis:scopeId?"registered-scope":"facility-wide",productId,processId,lineId,auditContextId,auditId,entitySnapshot,productRef:productId||text(x.productRef,160),processRef:processId||text(x.processRef,160),lineRef:lineId||text(x.lineRef,160),status,rationale:text(x.rationale,3000),evidenceRefs:arr(x.evidenceRefs,100).map(y=>text(y,300)).filter(Boolean),decidedAt:stamp,decidedByRole:text(x.decidedByRole,120)||"local-user",reviewStatus:"not-reviewed",reviewEvidenceRef:""};
  next.applicabilityDecisions.push(decision);next.changeEvents.push({eventId:id("EVT"),eventType:"applicability-decided",requirementId:rev.requirementId,revisionId:rev.revisionId,occurredAt:stamp,actorRole:decision.decidedByRole,reason:"Facility/process applicability decision recorded; not independently reviewed.",integrityClass:"local-browser-only-not-tamper-proof"});
  return {bundle:next,decision};
 }
 function linkDraftReference(bundle,input,audits,now){
  const x=record(input)?input:{},auditId=text(x.auditId,160),rev=arr(bundle?.requirementRevisions).find(r=>r.revisionId===text(x.revisionId,120));
  if(!arr(audits,500).some(a=>a?.id===auditId))throw Error("المراجعة المحددة غير موجودة");
  if(!rev)throw Error("نسخة المتطلب غير موجودة");
  if(arr(bundle.auditRequirementLinks).some(l=>l.auditId===auditId&&l.revisionId===rev.revisionId))throw Error("هذا المرجع مرتبط بالمراجعة بالفعل");
  const stamp=iso(now)||new Date().toISOString(),next=clone(bundle),link={linkId:id("LNK"),auditId,requirementId:rev.requirementId,revisionId:rev.revisionId,linkType:"draft-reference-only",excludedFromScoring:true,maySetPassFail:false,warning:"DRAFT REFERENCE ONLY — NOT AN APPROVED AUDIT CRITERION",linkedAt:stamp};
  next.auditRequirementLinks.push(link);next.changeEvents.push({eventId:id("EVT"),eventType:"audit-link-created",requirementId:rev.requirementId,revisionId:rev.revisionId,occurredAt:stamp,actorRole:text(x.actorRole,120)||"local-user",reason:"Draft reference linked to audit; excluded from scoring and pass/fail.",integrityClass:"local-browser-only-not-tamper-proof"});
  return {bundle:next,link};
 }
 function supersedeSource(bundle,input,now){
  const x=record(input)?input:{},from=text(x.fromSourceId,120),to=text(x.toSourceId,120),next=clone(bundle);
  if(!next.sourceEditions.some(s=>s.sourceId===from)||!next.sourceEditions.some(s=>s.sourceId===to)||from===to)throw Error("يجب اختيار إصدارين مختلفين ومسجلين");
  if(text(x.reason,2000).length<5)throw Error("سبب الاستبدال مطلوب");
  if(next.supersessionLinks.some(s=>s.fromSourceId===from&&s.toSourceId===to))throw Error("علاقة الاستبدال مسجلة بالفعل");
  const incoming=next.supersessionLinks.filter(s=>s.toSourceId===to);
  if(incoming.some(s=>s.fromSourceId!==from))throw Error("الإصدار الجديد مرتبط بالفعل بإصدار سابق مختلف");
  const reaches=(start,target)=>{const stack=[start],seen=new Set();while(stack.length){const node=stack.pop();if(node===target)return true;if(seen.has(node))continue;seen.add(node);for(const edge of next.supersessionLinks)if(edge.fromSourceId===node)stack.push(edge.toSourceId);}return false;};
  if(reaches(to,from))throw Error("علاقة الاستبدال ستنشئ دورة غير صالحة");
  const affected=next.requirementRevisions.filter(r=>r.snapshot?.source?.sourceId===from).map(r=>r.revisionId),stamp=iso(now)||new Date().toISOString();
  const link={supersessionId:id("SUP"),fromSourceId:from,toSourceId:to,reason:text(x.reason,2000),impactStatus:"review-required",affectedRevisionIds:affected,evidenceRefs:arr(x.evidenceRefs,100).map(y=>text(y,300)).filter(Boolean),createdAt:stamp};
  next.supersessionLinks.push(link);
  const old=next.sourceEditions.find(s=>s.sourceId===from),fresh=next.sourceEditions.find(s=>s.sourceId===to);old.supersededBySourceId=to;fresh.supersedesSourceId=from;
  for(const rev of next.requirementRevisions.filter(r=>r.snapshot?.source?.sourceId===from)){next.changeEvents.push({eventId:id("EVT"),eventType:"source-superseded",requirementId:rev.requirementId,revisionId:rev.revisionId,occurredAt:stamp,actorRole:text(x.actorRole,120)||"local-user",reason:"Source supersession recorded; locator mapping requires individual impact review.",integrityClass:"local-browser-only-not-tamper-proof"});}
  return {bundle:next,link};
 }
 function validateBundle(bundle,audits,registry){
  const errors=[],revIds=new Set(),sourceIds=new Set(),auditIds=new Set(arr(audits,500).map(a=>a?.id));
  for(const s of arr(bundle?.sourceEditions)){if(sourceIds.has(s.sourceId))errors.push("duplicate sourceId "+s.sourceId);sourceIds.add(s.sourceId);}
  for(const r of arr(bundle?.requirementRevisions)){if(revIds.has(r.revisionId))errors.push("duplicate revisionId "+r.revisionId);revIds.add(r.revisionId);}
  const revisionById=new Map(arr(bundle?.requirementRevisions).map(r=>[r.revisionId,r]));
  const revisionNumbers=new Set();
  for(const r of arr(bundle?.requirementRevisions)){
   const key=r.requirementId+"#"+r.revisionNumber;
   if(revisionNumbers.has(key))errors.push("duplicate requirement revision number "+key);
   revisionNumbers.add(key);
   if(r.previousRevisionId){
    const previous=revisionById.get(r.previousRevisionId);
    if(!previous)errors.push("broken previous revision "+r.revisionId);
    else if(previous.requirementId!==r.requirementId||previous.revisionNumber!==r.revisionNumber-1)errors.push("invalid previous revision chain "+r.revisionId);
   }else if(r.revisionNumber!==1)errors.push("non-root revision without previous revision "+r.revisionId);
   if(r.revisionNumber>1&&!r.previousRevisionId)errors.push("missing revision parent "+r.revisionId);
   if(r.snapshot?.requirementId!==r.requirementId)errors.push("revision snapshot requirement mismatch "+r.revisionId);
   if(r.snapshot?.source?.sourceId&&!sourceIds.has(r.snapshot.source.sourceId))errors.push("missing source edition for revision "+r.revisionId);
  }
  for(const d of arr(bundle?.applicabilityDecisions)){const rev=revisionById.get(d.revisionId);if(!rev)errors.push("orphan applicability "+d.decisionId);else if(rev.requirementId!==d.requirementId)errors.push("mismatched applicability requirement "+d.decisionId);if(registry&&d.facilityId){const context=arr(registry.auditContexts).find(c=>c.contextId===d.auditContextId);if(!context||context.auditId!==d.auditId||context.facilityId!==d.facilityId||!auditIds.has(d.auditId))errors.push("invalid applicability audit context "+d.decisionId);if(context&&d.scopeId!==text(context.scopeId,120))errors.push("applicability scope snapshot mismatch "+d.decisionId);for(const [field,collection,contextField] of [["scopeId","scopes",null],["productId","products","productIds"],["processId","processes","processIds"],["lineId","lines","lineIds"]])if(d[field]){const entity=arr(registry[collection]).find(e=>e.id===d[field]&&e.facilityId===d.facilityId);if(!entity||(contextField&&!context?.[contextField]?.includes(d[field])))errors.push("invalid applicability "+field+" "+d.decisionId);}}}
  for(const l of arr(bundle?.auditRequirementLinks)){const rev=revisionById.get(l.revisionId);if(!rev||!auditIds.has(l.auditId))errors.push("orphan audit link "+l.linkId);else if(rev.requirementId!==l.requirementId)errors.push("mismatched audit-link requirement "+l.linkId);if(l.excludedFromScoring!==true||l.maySetPassFail!==false||l.linkType!=="draft-reference-only")errors.push("unsafe audit link "+l.linkId);}
  for(const s of arr(bundle?.supersessionLinks)){if(!sourceIds.has(s.fromSourceId)||!sourceIds.has(s.toSourceId))errors.push("orphan supersession "+s.supersessionId);}
  return errors;
 }
 function history(bundle,requirementId){return arr(bundle?.requirementRevisions).filter(x=>x.requirementId===requirementId).sort((a,b)=>a.revisionNumber-b.revisionNumber);}
 function impact(bundle,sourceId){const revisions=arr(bundle?.requirementRevisions).filter(r=>r.snapshot?.source?.sourceId===sourceId);return{revisionCount:revisions.length,requirementIds:[...new Set(revisions.map(r=>r.requirementId))],revisionIds:revisions.map(r=>r.revisionId),reviewRequired:arr(bundle?.supersessionLinks).filter(s=>s.fromSourceId===sourceId&&s.impactStatus==="review-required").length};}
 return {VERSION,HISTORY,normalizeBundle,latestRevision,createRevision,recordApplicability,linkDraftReference,supersedeSource,validateBundle,history,impact};
});
