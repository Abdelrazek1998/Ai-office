/* Reference catalogue: verified scope and edition metadata only.
   Exact clause/paragraph mappings remain disabled until checked against the user's licensed controlled copy. */
window.FSCO_REFERENCE_LIBRARY = {
  schemaVersion: 2,
  lastReviewed: "2026-12-18",
  mappingPolicy: "needs-review",
  exactClauseMappingEnabled: false,
  standards: [
    {id:"iso22000",name:"ISO 22000:2018",family:"FSMS",edition:"2018 + Amd 1:2024",scope:"متطلبات نظام إدارة سلامة الغذاء لأي منظمة في سلسلة الغذاء",status:"published-current-with-amendment",sourceUrl:"https://www.iso.org/standard/22000.html",amendmentUrl:"https://www.iso.org/standard/88410.html"},
    {id:"fssc7",name:"FSSC 22000 Version 7",family:"Scheme",edition:"V7 · May 2026",scope:"ISO 22000:2018 + برامج PRPs ذات الصلة حسب القطاع من سلسلة ISO 22002-x + متطلبات FSSC الإضافية",status:"published",sourceUrl:"https://www.fssc.com/fssc-22000/scheme-documents/",additionalRequirementsUrl:"https://www.fssc.com/fssc-22000/fssc-22000-v7-additional-requirements/"},
    {id:"prp100",name:"ISO 22002-100:2025",family:"PRP",edition:"2025",scope:"متطلبات PRPs المشتركة لسلسلة الغذاء والأعلاف والتعبئة؛ تُستخدم مع الجزء القطاعي المناسب",status:"published",sourceUrl:"https://www.iso.org/standard/22002-100"},
    {id:"prp1",name:"ISO 22002-1:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بتصنيع الأغذية، مع ISO 22002-100",status:"published",sourceUrl:"https://www.iso.org/standard/22002-1"},
    {id:"prp2",name:"ISO 22002-2:2025",family:"PRP",edition:"2025",scope:"PRPs لخدمات تقديم الطعام للاستهلاك المباشر أو takeaway، مع ISO 22002-100",status:"published",sourceUrl:"https://www.iso.org/standard/22002-2"},
    {id:"prp3",name:"ISO/TS 22002-3:2011",family:"PRP",edition:"2011 · Technical Specification",scope:"PRPs للزراعة؛ النطاق يشمل المحاصيل والحيوانات الحية ومناولة المنتجات الزراعية ضمن الحدود المحددة في الوثيقة",status:"published-legacy-check-applicability",sourceUrl:"https://www.iso.org/standard/57389.html"},
    {id:"prp4",name:"ISO 22002-4:2025",family:"PRP",edition:"2025",scope:"PRPs لتصنيع مواد تعبئة الأغذية والأعلاف، مع ISO 22002-100",status:"published",sourceUrl:"https://www.iso.org/standard/83542.html"},
    {id:"prp5",name:"ISO 22002-5:2025",family:"PRP",edition:"2025",scope:"PRPs للنقل والتخزين بما يشمل cross-docking وtransshipment، مع ISO 22002-100",status:"published",sourceUrl:"https://www.iso.org/standard/83543.html"},
    {id:"prp6",name:"ISO 22002-6:2025",family:"PRP",edition:"2025",scope:"PRPs لإنتاج الأعلاف وأغذية الحيوانات والمواد المخصصة لإنتاجها، مع ISO 22002-100",status:"published",sourceUrl:"https://www.iso.org/standard/83544.html"},
    {id:"prp7",name:"ISO 22002-7:2025",family:"PRP",edition:"2025",scope:"PRPs للبيع بالجملة والتجزئة وبنوك الطعام والمنظمات ذات الصلة",status:"published",sourceUrl:"https://www.iso.org/standard/83537.html"}
  ],
  profiles: {
    foodManufacturing:["prp100","prp1"],
    packagingManufacturing:["prp100","prp4"],
    transportStorage:["prp100","prp5"],
    catering:["prp100","prp2"],
    farming:["prp3"],
    animalFeed:["prp100","prp6"],
    wholesaleRetail:["prp100","prp7"]
  },
  fsscV7: {
    normativeBasis:["iso22000","prp100","prp1","fssc7"],
    additionalRequirementTopics:["Food Defense","Food Fraud Mitigation","Equipment Management","Allergen Management","Environmental Monitoring","Hazard Control and Prevention of Cross Contamination","Food Safety and Quality Culture","Product Design and Development for sustainable packaging"],
    sourcePolicy:"Use the official FSSC Version 7 scheme documents and current Board of Stakeholders decisions for exact requirements and numbering."
  },
  sourcePolicy:"Scope and publication metadata are sourced from official ISO and FSSC pages. This catalogue does not reproduce licensed standards. No clause or subclause number is presented as verified unless it is checked against the applicable controlled edition.",
  note:"وجود المرجع في المكتبة لا يعني أن رقم البند أو نصه قد تم التحقق منه. ISO 22002-100:2025 مرجع PRP مشترك ويُستخدم مع الجزء القطاعي المناسب؛ لا يُستبدل به الجزء القطاعي. لا تنشأ إحالة دقيقة إلا بعد المراجعة مقابل النسخة المرخصة والقرار/التفسير الساري للمخطط."
};
