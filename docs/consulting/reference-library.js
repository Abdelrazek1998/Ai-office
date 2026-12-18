/* Reference catalogue: scope metadata only. Exact clause mappings require licensed-copy verification. */
window.FSCO_REFERENCE_LIBRARY = {
  schemaVersion: 1,
  standards: [
    {id:"iso22000",name:"ISO 22000:2018",family:"FSMS",edition:"2018",scope:"متطلبات نظام إدارة سلامة الغذاء",status:"published"},
    {id:"fssc7",name:"FSSC 22000 Version 7",family:"Scheme",edition:"V7 · 2026",scope:"متطلبات المخطط الإضافية + الوثائق المعيارية المشار إليها",status:"published"},
    {id:"prp100",name:"ISO 22002-100:2025",family:"PRP",edition:"2025",scope:"متطلبات PRPs المشتركة لسلسلة الغذاء والأعلاف والتعبئة",status:"published"},
    {id:"prp1",name:"ISO 22002-1:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بتصنيع الأغذية",status:"published"},
    {id:"prp2",name:"ISO 22002-2:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بخدمات تقديم الطعام",status:"published"},
    {id:"prp4",name:"ISO 22002-4:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بتصنيع مواد التعبئة والتغليف",status:"published"},
    {id:"prp5",name:"ISO 22002-5:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بالنقل والتخزين",status:"published"},
    {id:"prp6",name:"ISO 22002-6:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بالأعلاف وأغذية الحيوانات",status:"published"},
    {id:"prp7",name:"ISO 22002-7:2025",family:"PRP",edition:"2025",scope:"PRPs الخاصة بالبيع بالجملة والتجزئة",status:"published"}
  ],
  profiles: {
    foodManufacturing:["prp100","prp1"],
    packagingManufacturing:["prp100","prp4"],
    transportStorage:["prp100","prp5"],
    catering:["prp100","prp2"],
    animalFeed:["prp100","prp6"],
    wholesaleRetail:["prp100","prp7"]
  },
  mappingPolicy:"needs-review",
  note:"وجود المرجع في المكتبة لا يعني أن رقم البند أو نصه قد تم التحقق منه. لا تنشأ إحالة دقيقة إلا بعد المراجعة مقابل نسخة مرخصة ومعتمدة."
};