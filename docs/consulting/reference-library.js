/* Reference catalogue: verified scope and edition metadata only.
   Exact clause/paragraph mappings remain disabled until checked against the user's licensed controlled copy. */
window.FSCO_REFERENCE_LIBRARY = {
  schemaVersion: 2,
  lastReviewed: "2026-12-18",
  mappingPolicy: "needs-review",
  exactClauseMappingEnabled: false,
  standards: [
    {id:"iso22000",name:"ISO 22000:2018",family:"FSMS",edition:"2018 + Amd 1:2024",scope:"متطلبات نظام إدارة سلامة الغذاء لأي منظمة في سلسلة الغذاء",status:"published-current-with-amendment",sourceUrl:"https://www.iso.org/standard/22000",amendmentUrl:"https://www.iso.org/standard/88410.html"},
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
    farmingLegacy:["prp3"],
    tradingNoPhysicalHandling:[],
    animalFeed:["prp100","prp6"],
    wholesaleRetail:["prp100","prp7"],
    tradingNoPhysicalHandling:[],
    farmingLegacy:["prp3"]
  },
  fsscV7: {
    schemeDocumentUrl:"https://www.fssc.com/wp-content/uploads/2026/04/FSSC-22000-Scheme-Version-7-Main-changes.pdf",
    categoryProfiles:{
      BIII:"foodManufacturing",C0:"foodManufacturing",CI:"foodManufacturing",CII:"foodManufacturing",CIII:"foodManufacturing",
      "CIV-1":"foodManufacturing","CIV-2":"foodManufacturing","CIV-3":"foodManufacturing","CIV-4":"foodManufacturing","CIV-5":"foodManufacturing","CIV-6":"foodManufacturing",
      D:"animalFeed",E:"catering",FI:"wholesaleRetail",FII:"tradingNoPhysicalHandling",G:"transportStorage",I:"packagingManufacturing",K:"foodManufacturing"
    },
    categoryPRPs:{
      BIII:["prp100","prp1"],C0:["prp100","prp1"],CI:["prp100","prp1"],CII:["prp100","prp1"],CIII:["prp100","prp1"],
      "CIV-1":["prp100","prp1"],"CIV-2":["prp100","prp1"],"CIV-3":["prp100","prp1"],"CIV-4":["prp100","prp1"],"CIV-5":["prp100","prp1"],"CIV-6":["prp100","prp1"],
      D:["prp100","prp6"],E:["prp100","prp2"],FI:["prp100","prp7"],FII:[],G:["prp100","prp5"],I:["prp100","prp4"],K:["prp100","prp1"]
    },
    additionalRequirements:[
      {id:"2.5.1",title:"إدارة الخدمات والمواد المشتراة",appliesTo:["ALL"],crossReferences:["ISO 22000:2018 7.1.6","ISO/IEC 17025"],scopeNote:"يشمل كفاءة المختبرات عند استخدام التحليل للتحقق/التصديق على معلمات سلامة الغذاء؛ وتوجد أحكام إضافية لفئات محددة بشأن الشراء الطارئ ومراجعة المواصفات والعبوات المعاد تدويرها.",page:18},
      {id:"2.5.2",title:"بطاقات تعريف المنتجات والمواد المطبوعة",appliesTo:["ALL"],crossReferences:["ISO 22000:2018 8.5.1.3"],scopeNote:"التحقق من متطلبات الملصق والادعاءات وإدارة التصميم والطباعة والتغييرات والمواد المطبوعة غير المستخدمة.",page:18},
      {id:"2.5.3",title:"الدفاع الغذائي",appliesTo:["ALL"],crossReferences:["ISO 22002-100:2025 16.2"],scopeNote:"تقييم تهديدات الدفاع الغذائي وخطة موثقة ومحدثة؛ توجد متطلبات إضافية لموردي فئة FII.",page:19},
      {id:"2.5.4",title:"التخفيف من الغش الغذائي",appliesTo:["ALL"],crossReferences:["ISO 22002-100:2025 16.3"],scopeNote:"تقييم قابلية التعرض للغش وخطة التخفيف وتحديثها؛ توجد متطلبات إضافية لموردي فئة FII.",page:19},
      {id:"2.5.5",title:"استخدام شعار FSSC",appliesTo:["ALL"],crossReferences:[],scopeNote:"ضوابط استخدام الشعار والادعاء بحالة الاعتماد.",page:19},
      {id:"2.5.6",title:"إدارة مسببات الحساسية",appliesTo:["ALL"],crossReferences:[],scopeNote:"خطة مسببات حساسية تشمل الحصر وتقييم مخاطر التلوث التبادلي والضوابط والتحقق والتدريب والمراجعة؛ مع استثناءات محددة للأعلاف وأغذية الحيوانات الأليفة.",page:19},
      {id:"2.5.7",title:"الرصد البيئي",appliesTo:["BIII","C","I","K"],crossReferences:[],scopeNote:"برنامج رصد مبني على المخاطر للكائنات ذات الصلة، مع تقييم فعالية الضوابط وتحليل الاتجاهات ومراجعة البرنامج.",page:20},
      {id:"2.5.8",title:"ثقافة سلامة الغذاء والجودة",appliesTo:["ALL"],crossReferences:["ISO 22000:2018 5.1"],scopeNote:"أهداف وخطة ثقافة موثقة تشمل الاتصال والتدريب ومشاركة العاملين وقياس الأداء.",page:20},
      {id:"2.5.9",title:"ضبط الجودة",appliesTo:["ALL"],crossReferences:["ISO 22000:2018 5.2","6.2","9.1","9.2","9.3"],scopeNote:"سياسة وأهداف جودة ومعايير للمنتج والإفراج والاختبارات ومراجعة النتائج وضبط الكمية وبداية الخط وتغيير المنتج.",page:20},
      {id:"2.5.10",title:"النقل والتخزين والمخازن",appliesTo:["ALL"],crossReferences:["ISO 22000:2018 8.2.4","ISO 22002-100:2025 11.1 (C0)"],scopeNote:"إدارة المخزون والتدوير FEFO مع FIFO، ومتطلبات إضافية لناقلات المواد الخام والمنتج النهائي ولحالات C0.",page:21},
      {id:"2.5.11",title:"التحكم في الأخطار ومنع التلوث التبادلي",appliesTo:["ALL_EXCEPT_FII"],crossReferences:["ISO 22000:2018 8.5.1.3","8.2.4(h)","ISO 22002-1:2025 12","ISO 22002-6:2025 12"],scopeNote:"ضوابط العبوات ذات الأثر الوظيفي، وتفتيش الحيوانات قبل الذبح عند انطباقه، ومخاطر المكونات في الأعلاف، وإدارة الأجسام الغريبة والكسر.",page:21},
      {id:"2.5.12",title:"التحقق من برامج المتطلبات الأولية PRPs",appliesTo:["BIII","C","D","E","FI","G","I","K"],crossReferences:["ISO 22000:2018 8.8.1"],scopeNote:"تفتيشات دورية للموقع والبيئة والمعدات بتواتر ومحتوى مبنيين على المخاطر ومعايير أخذ عينات محددة.",page:22},
      {id:"2.5.13",title:"تصميم وتطوير المنتجات",appliesTo:["BIII","C","D","E","F","I","K"],crossReferences:[],scopeNote:"إجراء لتقييم المنتجات الجديدة والتغييرات وتأثيرها على الأخطار والتدفق والموارد والمعدات؛ مع تجارب الصلاحية والتحقق من تعليمات الطهي وتصميم العبوات عند انطباقها.",page:22},
      {id:"2.5.14",title:"التتبع – فئة C0",appliesTo:["C0"],crossReferences:["ISO 22000:2018 8.3"],scopeNote:"استمرارية تتبع الأجزاء الصالحة للأكل من الذبيحة حتى اعتماد صلاحيتها للاستهلاك.",page:23},
      {id:"2.5.15",title:"إدارة المعدات",appliesTo:["ALL_EXCEPT_FII"],crossReferences:["ISO 22000:2018 8.2.4"],scopeNote:"مواصفات شراء تراعي التصميم الصحي والاستخدام المقصود، وإدارة تغيير مبنية على المخاطر مع توثيق التشغيل التجريبي.",page:23},
      {id:"2.5.16",title:"الفاقد والهدر الغذائي",appliesTo:["ALL_EXCEPT_I"],crossReferences:["ISO 22000:2018 8"],scopeNote:"سياسة وأهداف قابلة للقياس وضوابط للتبرعات والمنتجات الفائضة أو المنتجات الثانوية المخصصة كأعلاف.",page:23},
      {id:"2.5.17",title:"متطلبات الاتصال",appliesTo:["ALL"],crossReferences:["ISO 22000:2018 8.4.2"],scopeNote:"إبلاغ جهة منح الشهادة خلال ثلاثة أيام عمل عن الأحداث الجسيمة المحددة واتخاذ تدابير الاستعداد والاستجابة.",page:24},
      {id:"2.5.18",title:"متطلبات المنظمات متعددة المواقع",appliesTo:["BIII","E","F","G"],crossReferences:["ISO 22000:2018 9.2"],scopeNote:"متطلبات الوظيفة المركزية والتدقيق الداخلي للمنظمات متعددة المواقع، بما في ذلك استقلال المدققين وكفاءتهم والمراجعة الفنية.",page:24,subclauses:["2.5.18.1","2.5.18.2"]}
    ],
    normativeBasis:["iso22000","prp100","prp1","fssc7"],
    additionalRequirementTopics:["Food Defense","Food Fraud Mitigation","Equipment Management","Allergen Management","Environmental Monitoring","Hazard Control and Prevention of Cross Contamination","Food Safety and Quality Culture","Product Design and Development for sustainable packaging"],
    sourcePolicy:"Clause numbers and concise scope notes are indexed from the official FSSC Version 7.0 May 2026 Scheme. Confirm live BoS decisions and interpretation articles before using the index for certification decisions."
  },
  sourcePolicy:"Scope and publication metadata are sourced from official ISO and FSSC pages. This catalogue does not reproduce licensed standards. No clause or subclause number is presented as verified unless it is checked against the applicable controlled edition.",
  note:"وجود المرجع في المكتبة لا يعني أن رقم البند أو نصه قد تم التحقق منه. ISO 22002-100:2025 مرجع PRP مشترك ويُستخدم مع الجزء القطاعي المناسب؛ لا يُستبدل به الجزء القطاعي. لا تنشأ إحالة دقيقة إلا بعد المراجعة مقابل النسخة المرخصة والقرار/التفسير الساري للمخطط."
};
