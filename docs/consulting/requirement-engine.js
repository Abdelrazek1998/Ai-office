(function(root,factory){
 const api=factory();
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.FSARequirementEngine=api;
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const enums={
  sourceType:["international-standard","scheme","scheme-decision","position-statement","code-of-practice","legislation","customer-requirement","internal-procedure","demonstration"],
  sourceVerification:["unverified","metadata-verified","locator-verified","source-review-required","superseded"],
  locatorStatus:["verified-against-source","publisher-metadata-only","awaiting-licensed-copy","unverified","not-applicable"],
  accessClass:["public-metadata","public-open-license","licensed-single-user","licensed-multi-user","permission-pending","restricted","unknown","demonstration"],
  rightsStatus:["cleared","restricted","permission-pending","unknown","not-assessed"],
  productUseStatus:["cleared","not-cleared","permission-required","not-assessed","not-applicable"],
  aiProcessingStatus:["permitted","prohibited-without-permission","not-assessed","not-applicable"],
  interpretationStatus:["not-authored","draft-original","human-reviewed","rejected","superseded"],
  normativeForce:["requirement","recommendation","permission","possibility","guidance","unknown"],
  applicabilityStatus:["not-assessed","in-scope","out-of-scope","conditional","needs-site-evidence"],
  reviewStatus:["not-reviewed","virtual-review-only","human-review-pending","human-reviewed","rejected"],
  independenceCheck:["not-assessed","pass","fail","not-applicable"],
  publicationStatus:["demonstration","draft","internal-review","blocked-rights","blocked-competence","approved-for-product","superseded"]
 };
 const text=(v,max=2000)=>typeof v==="string"?v.trim().slice(0,max):"";
 const pick=(v,allowed,fallback)=>allowed.includes(v)?v:fallback;
 const list=(v,max=50)=>Array.isArray(v)?v.slice(0,max).map(x=>text(x,1500)).filter(Boolean):[];
 const https=(v)=>{const s=text(v,1000);return /^https:\/\//i.test(s)?s:""};
 function normalizeRecord(raw){
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return null;
  const s=raw.source&&typeof raw.source==="object"?raw.source:{},l=raw.locator&&typeof raw.locator==="object"?raw.locator:{},r=raw.rights&&typeof raw.rights==="object"?raw.rights:{},i=raw.interpretation&&typeof raw.interpretation==="object"?raw.interpretation:{},a=raw.applicability&&typeof raw.applicability==="object"?raw.applicability:{},v=raw.review&&typeof raw.review==="object"?raw.review:{};
  const requestedPublicationStatus=pick(raw.publicationStatus,enums.publicationStatus,"draft");
  const relationships=Array.isArray(raw.relationships)?raw.relationships.slice(0,50).map(x=>({
   targetSourceId:text(x?.targetSourceId,100),targetLocator:text(x?.targetLocator,100),
   relationshipType:pick(x?.relationshipType,["complementary","sector-specific","scheme-additional","legislative","customer","guidance","informational","possible-overlap"],"informational"),
   rationale:text(x?.rationale,1500),equivalenceClaim:false,
   verificationStatus:pick(x?.verificationStatus,["verified","proposed","unverified","rejected"],"unverified")
  })).filter(x=>x.targetSourceId&&x.targetLocator):[];
  return {
   schemaVersion:"2.0",requirementId:text(raw.requirementId,120),
   source:{sourceId:text(s.sourceId,100),publisher:text(s.publisher,200),documentId:text(s.documentId,120),title:text(s.title,300),edition:text(s.edition,120),publicationDate:text(s.publicationDate,30),effectiveDate:text(s.effectiveDate,30),sourceType:pick(s.sourceType,enums.sourceType,"demonstration"),officialUrl:https(s.officialUrl),retrievedAt:text(s.retrievedAt,60),supersedesSourceId:text(s.supersedesSourceId,100),supersededBySourceId:text(s.supersededBySourceId,100)},
   locator:{clauseIdentifier:text(l.clauseIdentifier,100),subclausePath:list(l.subclausePath,12).map(x=>x.slice(0,100)),sectionTitle:text(l.sectionTitle,300),printedPage:Number.isInteger(l.printedPage)&&l.printedPage>0?l.printedPage:undefined,locatorStatus:pick(l.locatorStatus,enums.locatorStatus,"unverified")==="verified-against-source"?"unverified":pick(l.locatorStatus,enums.locatorStatus,"unverified")},
   sourceVerification:pick(raw.sourceVerification,enums.sourceVerification,"unverified")==="locator-verified"?"unverified":pick(raw.sourceVerification,enums.sourceVerification,"unverified"),
   rights:{accessClass:pick(r.accessClass,enums.accessClass,"unknown"),status:pick(r.status,enums.rightsStatus,"not-assessed")==="cleared"?"not-assessed":pick(r.status,enums.rightsStatus,"not-assessed"),licenseIdentifier:text(r.licenseIdentifier,200),productUseStatus:pick(r.productUseStatus,enums.productUseStatus,"not-assessed")==="cleared"?"not-assessed":pick(r.productUseStatus,enums.productUseStatus,"not-assessed"),aiProcessingStatus:pick(r.aiProcessingStatus,enums.aiProcessingStatus,"not-assessed")==="permitted"?"not-assessed":pick(r.aiProcessingStatus,enums.aiProcessingStatus,"not-assessed"),permissionEvidenceRef:text(r.permissionEvidenceRef,300),reviewedAt:""},
   interpretation:{status:pick(i.status,enums.interpretationStatus,"not-authored")==="human-reviewed"?(text(i.originalExplanation,5000)?"draft-original":"not-authored"):pick(i.status,enums.interpretationStatus,"not-authored"),originalExplanation:text(i.originalExplanation,5000),practicalIntent:text(i.practicalIntent,3000),implementationConsiderations:list(i.implementationConsiderations,30),normativeForce:pick(i.normativeForce,enums.normativeForce,"unknown"),mandatoryBoundary:text(i.mandatoryBoundary,2000),authorRole:text(i.authorRole,120),authoredAt:text(i.authoredAt,60)},
   applicability:{status:pick(a.status,enums.applicabilityStatus,"not-assessed"),rationale:text(a.rationale,3000),scopeEvidenceRefs:list(a.scopeEvidenceRefs,30),decidedAt:text(a.decidedAt,60),decidedByRole:text(a.decidedByRole,120)},
   auditQuestions:list(raw.auditQuestions,50),
   evidenceExamples:Array.isArray(raw.evidenceExamples)?raw.evidenceExamples.slice(0,50).filter(x=>x&&typeof x==="object").map(x=>({description:text(x.description,1000),evidenceType:pick(x.evidenceType,["record","observation","interview","measurement","test-result","photograph","document","other"],"other"),mandatoryBySource:x.mandatoryBySource===true,caveat:text(x.caveat,1000)})):[],
   relationships,review:{status:"not-reviewed",reviewerRole:text(v.reviewerRole,120)||"غير معين",humanReviewerName:"",competenceEvidenceRef:"",independenceCheck:"not-assessed",reviewedAt:"",reviewNotes:text(v.reviewNotes,2000)},
   publicationStatus:requestedPublicationStatus==="approved-for-product"?"blocked-competence":requestedPublicationStatus,
   createdAt:text(raw.createdAt,60),updatedAt:text(raw.updatedAt,60),supersedesRequirementId:text(raw.supersedesRequirementId,120),notes:text(raw.notes,3000)
  };
 }
 function validateDraft(record){
  const r=normalizeRecord(record);if(!r)return{valid:false,error:"سجل غير صالح."};
  if(!r.requirementId||!r.source.publisher||!r.source.documentId||!r.source.title||!r.source.edition||!r.source.officialUrl||!r.locator.clauseIdentifier||!r.interpretation.originalExplanation)return{valid:false,error:"أكمل هوية المصدر والإصدار والرابط الرسمي ورقم البند والتفسير الأصلي."};
  if(r.source.sourceType==="demonstration"||/^UNSET|^غير محدد/i.test(r.locator.clauseIdentifier))return{valid:false,error:"لا يمكن حفظ سجل توضيحي أو رقم بند غير محدد كمتطلب."};
  if(!/^https:\/\//i.test(r.source.officialUrl))return{valid:false,error:"يجب أن يكون رابط المصدر الرسمي HTTPS."};
  if(r.interpretation.originalExplanation.length<20)return{valid:false,error:"التفسير الأصلي قصير جدًا؛ أضف شرحًا مهنيًا واضحًا."};
  return{valid:true,record:r};
 }
 function publicationBlockers(raw){
  const r=normalizeRecord(raw);if(!r)return["سجل غير صالح"];
  const out=[];
  if(!r.source.sourceId||!r.source.officialUrl||r.sourceVerification!=="locator-verified"||r.locator.locatorStatus!=="verified-against-source")out.push("لم يتم التحقق من المصدر ورقم البند مقابل النسخة المعتمدة");
  if(r.rights.status!=="cleared"||r.rights.productUseStatus!=="cleared"||!r.rights.licenseIdentifier||!r.rights.reviewedAt)out.push("حقوق استخدام المحتوى داخل المنتج غير مثبتة أو غير موثقة");
  if(r.interpretation.status!=="human-reviewed"||!r.interpretation.originalExplanation)out.push("التفسير لم يراجعه إنسان مختص");
  if(r.review.status!=="human-reviewed"||!r.review.humanReviewerName||!r.review.reviewedAt||!r.review.competenceEvidenceRef)out.push("لا يوجد دليل كفاءة ومراجعة بشرية موثقة");
  if(r.review.independenceCheck!=="pass")out.push("استقلالية المراجعة لم تثبت");
  if(!["in-scope","out-of-scope","conditional","needs-site-evidence"].includes(r.applicability.status)||!r.applicability.rationale)out.push("قرار الانطباق ومبرراته غير مكتملة");
  if(r.sourceVerification==="superseded"||r.publicationStatus==="superseded")out.push("السجل أو مصدره مستبدل");
  out.push("لا توجد في الإصدار المحلي الحالي آلية اعتماد بشرية موثقة أو نشر رسمي للمتطلبات");
  return out;
 }
 function filterRecords(records,filters){
  const f=filters||{},q=text(f.search,300).toLocaleLowerCase("ar");
  return (Array.isArray(records)?records:[]).map(normalizeRecord).filter(Boolean).filter(r=>{
   if(f.sourceType&&r.source.sourceType!==f.sourceType)return false;
   if(f.rights&&r.rights.status!==f.rights)return false;
   if(f.status&&r.publicationStatus!==f.status)return false;
   if(q&&!([r.requirementId,r.source.publisher,r.source.documentId,r.source.title,r.source.edition,r.locator.clauseIdentifier,r.interpretation.originalExplanation].join(" ").toLocaleLowerCase("ar").includes(q)))return false;
   return true;
  });
 }
 return {normalizeRecord,validateDraft,publicationBlockers,filterRecords};
});
