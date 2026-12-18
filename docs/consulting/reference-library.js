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
    animalFeed:["prp100","prp6"],
    wholesaleRetail:["prp100","prp7"],
    tradingNoPhysicalHandling:[]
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
      {id:"2.5.1",title:"إدارة الخدمات والمواد المشتراة",appliesTo:["ALL"],paragraphs:["a","b","c","d","e"],crossReferences:["ISO 22000:2018 7.1.6","ISO/IEC 17025","ISO 22002-1:2025 10"],scopeNote:"(a) كفاءة المختبرات وطرق التحليل للمعلمات الحرجة لسلامة الغذاء؛ (b) الشراء الطارئ لفئات محددة؛ (c) سياسة شراء الحيوانات والأسماك والمأكولات البحرية للفئات المحددة؛ (d) مراجعة مواصفات المواد الخام والمنتج النهائي؛ (e) معايير استخدام العبوات المعاد تدويرها لفئة I.",paragraphApplicability:{"a":["ALL"],"b":["BIII","C","D","I","FII","G","K"],"c":["C0","CI","CIII","CIV"],"d":["BIII","C","D","I","FII","G","K"],"e":["I"]},page:18},
      {id:"2.5.2",title:"بطاقات تعريف المنتجات والمواد المطبوعة",appliesTo:["ALL"],paragraphs:["a","b","c","d"],crossReferences:["ISO 22000:2018 8.5.1.3"],scopeNote:"(a) مطابقة البطاقات للتشريعات ومتطلبات العميل والحساسية؛ (b) إتاحة معلومات الاستخدام الآمن للمنتجات غير الموسومة؛ (c) إثبات الادعاءات والتحقق من سلامة المنتج بالتتبع والميزان الكتلي؛ (d) ضبط التصميم والطباعة والتغييرات والأخطاء والفصل والمواد المطبوعة غير المستخدمة.",page:18},
      {id:"2.5.3",title:"الدفاع الغذائي",appliesTo:["ALL"],paragraphs:["a","b","c"],crossReferences:["ISO 22002-100:2025 16.2"],scopeNote:"تقييم تهديدات الدفاع الغذائي وخطة يطورها ويحافظ عليها أشخاص أكفاء، وتطبيقها وتحديثها؛ وتضاف مطالبة الموردين بخطة دفاع غذائي لفئة FII.",paragraphApplicability:{"a":["ALL"],"b":["ALL"],"c":["FII"]},page:19},
      {id:"2.5.4",title:"التخفيف من الغش الغذائي",appliesTo:["ALL"],paragraphs:["a","b","c"],crossReferences:["ISO 22002-100:2025 16.3"],scopeNote:"تقييم قابلية التعرض للغش وخطة التخفيف بواسطة أشخاص أكفاء، مع تطبيق الخطة وتحديثها؛ وتضاف مطالبة الموردين بخطة تخفيف الغش لفئة FII.",paragraphApplicability:{"a":["ALL"],"b":["ALL"],"c":["FII"]},page:19},
      {id:"2.5.5",title:"استخدام شعار FSSC",appliesTo:["ALL"],paragraphs:["a","b","c","c(i)","c(ii)","c(iii)","c(iv)","c(v)","c(vi)"],crossReferences:[],scopeNote:"ضوابط استخدام شعار FSSC 22000 لأغراض التسويق، وطلب النسخة المعتمدة من جهة المنح، وحظر استخدامه على المنتج والبطاقة والعبوة وشهادات التحليل/المطابقة أو بما يوحي باعتماد المنتج.",page:19},
      {id:"2.5.6",title:"إدارة مسببات الحساسية",appliesTo:["ALL"],paragraphs:["a","b","c","d","e","f","g","h"],paragraphConditions:{h:"استثناء مشروط: الفئة D وأغذية الحيوانات الأليفة ضمن C فقط عند غياب تشريع للحساسية وعدم وجود ادعاء بحالة مسببات الحساسية"},crossReferences:[],scopeNote:"خطة حساسية موثقة تشمل حصر مسببات الحساسية وتقييم التلوث التبادلي والضوابط والتحقق والاختبارات والتدريب والملصقات التحذيرية والمراجعة السنوية؛ مع استثناء مشروط لفئة D وأغذية الحيوانات الأليفة.",page:19},
      {id:"2.5.7",title:"الرصد البيئي",appliesTo:["BIII","C","I","K"],paragraphs:["a","b","c","d","d(i)","d(ii)","d(iii)","d(iv)","d(v)"],crossReferences:[],scopeNote:"برنامج رصد بيئي مبني على المخاطر، تقييم فعالية ضوابط منع تلوث بيئة التصنيع، تحليل اتجاهات، ومراجعة سنوية أو عند تغيرات/نتائج/إنذارات محددة.",page:20},
      {id:"2.5.8",title:"ثقافة سلامة الغذاء والجودة",appliesTo:["ALL"],paragraphs:["a","b","c"],crossReferences:["ISO 22000:2018 5.1"],scopeNote:"أهداف وثقافة سلامة الغذاء والجودة وموارد كافية، وتغطي الاتصال والتدريب ومشاركة العاملين وقياس الأداء؛ مع خطة موثقة بأهداف زمنية ومراجعة الإدارة وإثبات التزام العاملين.",page:20},
      {id:"2.5.9",title:"ضبط الجودة",appliesTo:["ALL"],paragraphs:["a(i)","a(ii)","a(iii)","a(iv)","b","c"],crossReferences:["ISO 22000:2018 5.2","6.2","9.1","9.2","9.3"],scopeNote:"سياسة وأهداف جودة؛ معايير جودة ومواصفات وإفراج واختبارات؛ تحليل النتائج ومراجعة الإدارة والتدقيق الداخلي؛ ضبط الكمية ومعايرة أدواتها؛ وإجراءات بدء الخط وتغيير المنتج وإزالة مواد التشغيل السابق.",page:20},
      {id:"2.5.10",title:"النقل والتخزين والمخازن",appliesTo:["ALL"],paragraphs:["a","b","c(i)","c(ii)"],crossReferences:["ISO 22002-100:2025 11.1 (C0)","ISO 22000:2018 8.2.4"],scopeNote:"إدارة المخزون والتدوير FEFO مع FIFO؛ أزمنة ودرجات حرارة ما بعد الذبح لفئة C0؛ وضوابط تنظيف صهاريج نقل المنتج النهائي أو استقبال المواد الخام بالصهاريج.",paragraphApplicability:{"a":["ALL"],"b":["C0"],"c(i)":["ALL"],"c(ii)":["ALL"]},paragraphConditions:{"c(i)":"عند استخدام صهاريج لنقل المنتج النهائي","c(ii)":"عند استقبال مواد خام في صهاريج"},page:21},
      {id:"2.5.11",title:"التحكم في الأخطار ومنع التلوث التبادلي",appliesTo:["ALL_EXCEPT_FII"],paragraphs:["a","b","c","d(i)","d(ii)","d(iii)"],crossReferences:["ISO 22000:2018 8.5.1.3","8.2.4(h)","ISO 22002-1:2025 12 (C0)","ISO 22002-6:2025 12 (D)"],scopeNote:"متطلبات العبوات ذات الوظيفة المؤثرة في الغذاء؛ تفتيش الحيوانات عند الإيواء/نزع الأحشاء لفئة C0؛ ضبط مكونات/إضافات الأعلاف لفئة D؛ وتقييم واختيار أجهزة كشف الأجسام الغريبة وإجراءات استخدامها وإدارة الكسر.",paragraphApplicability:{"a":["BIII","C","I"],"b":["C0"],"c":["D"],"d(i)":["ALL_EXCEPT_FII"],"d(ii)":["ALL_EXCEPT_FII"],"d(iii)":["ALL_EXCEPT_FII"]},page:21},
      {id:"2.5.12",title:"التحقق من برامج المتطلبات الأولية PRPs",appliesTo:["BIII","C","D","E","FI","G","I","K"],paragraphs:[],crossReferences:["ISO 22000:2018 8.8.1"],scopeNote:"تفتيشات موقعية دورية وفحوص PRP تشمل الموقع الداخلي والخارجي وبيئة الإنتاج والمعدات؛ بتواتر ومحتوى مبنيين على المخاطر ومعايير أخذ عينات محددة ومرتبطة بالمواصفة الفنية.",page:22},
      {id:"2.5.13",title:"تصميم وتطوير المنتجات",appliesTo:["BIII","C","D","E","F","I","K"],paragraphs:["a","b","c","d","e","f","g","g(i)","g(ii)","g(iii)","g(iv)"],crossReferences:[],scopeNote:"إجراء تصميم وتطوير للمنتجات الجديدة والتغييرات؛ تقييم الأخطار والحساسية والتدفق والموارد والتدريب والمعدات؛ تجارب الإنتاج والصلاحية للفئات BIII/C/D/K؛ التحقق من تعليمات الطهي؛ ومبادئ تصميم العبوات الأولية عند انطباقها.",paragraphApplicability:{"a":["ALL"],"b":["ALL"],"c":["ALL"],"d":["ALL"],"e":["BIII","C","D","K"],"f":["ALL"],"g":["ALL"],"g(i)":["ALL"],"g(ii)":["ALL"],"g(iii)":["ALL"],"g(iv)":["ALL"]},paragraphConditions:{"f":"عند إنتاج منتج جاهز للطهي","g":"عند تصميم العبوات/مواد التعبئة الأولية","g(i)":"عند تصميم العبوات الأولية","g(ii)":"عند تصميم العبوات الأولية","g(iii)":"عند تصميم العبوات الأولية","g(iv)":"عند تصميم العبوات الأولية"},page:22},
      {id:"2.5.14",title:"التتبع – فئة C0",appliesTo:["C0"],paragraphs:[],crossReferences:["ISO 22000:2018 8.3"],scopeNote:"استمرار تتبع كل الأجزاء الصالحة للأكل من الذبيحة، بما فيها الدم المخصص للاستهلاك، حتى اعتبارها صالحة للاستهلاك البشري.",page:23},
      {id:"2.5.15",title:"إدارة المعدات",appliesTo:["ALL_EXCEPT_FII"],paragraphs:["a","b"],crossReferences:["ISO 22000:2018 8.2.4"],scopeNote:"مواصفة شراء موثقة تراعي التصميم الصحي والمتطلبات القانونية ومتطلبات العميل والاستخدام المقصود؛ وإدارة تغيير مبنية على المخاطر مع توثيق التشغيل التجريبي.",page:23},
      {id:"2.5.16",title:"الفاقد والهدر الغذائي",appliesTo:["ALL_EXCEPT_I"],paragraphs:["a","b","c","d"],crossReferences:["ISO 22000:2018 8"],scopeNote:"سياسة وأهداف قابلة للقياس لتقليل الفاقد والهدر؛ ضوابط التبرعات وسلامة المنتجات؛ إدارة الفائض والمنتجات الثانوية المخصصة كعلف/غذاء؛ والالتزام بالتشريعات دون تأثير سلبي على سلامة الغذاء.",page:23},
      {id:"2.5.17",title:"متطلبات الاتصال",appliesTo:["ALL"],paragraphs:["a","b"],crossReferences:["ISO 22000:2018 8.4.2"],scopeNote:"إبلاغ جهة المنح خلال 3 أيام عمل من بدء الأحداث الجسيمة المحددة، بما فيها الحوادث والكوارث والتهديدات وسحب/استدعاء المنتج وإجراءات الجهات الرقابية والدعاوى والاحتيال.",page:24},
      {id:"2.5.18",title:"متطلبات المنظمات متعددة المواقع",appliesTo:["BIII","E","F","G"],subclauses:["2.5.18.1","2.5.18.2"],paragraphs:[],subclauseParagraphs:{"2.5.18.1":["a"],"2.5.18.2":["a","b","c","c(i)","c(ii)","c(iii)","d","e"]},crossReferences:["ISO 22000:2018 9.2"],scopeNote:"متطلبات الشهادة متعددة المواقع لفئات BIII وE وF وG: وظيفة مركزية بموارد ومسؤوليات واضحة؛ وبرنامج تدقيق داخلي سنوي على الأقل، واستقلال وكفاءة المدققين، مراجعة فنية، ومراقبة/معايرة الأداء.",page:24,subclauses:["2.5.18.1","2.5.18.2"]}
    ],
    normativeBasis:["iso22000","fssc7"],
    normativePRPsByCategory:"categoryPRPs",
    sourcePolicy:"Clause numbers and concise scope notes are indexed from the official FSSC Version 7.0 May 2026 Scheme. Confirm live BoS decisions and interpretation articles before using the index for certification decisions."
  },
  sourcePolicy:"Scope and edition metadata are sourced from official ISO and FSSC pages. FSSC V7 Part 2 clause identifiers and short scope summaries are checked against the official May 2026 Scheme PDF. ISO/22002 clause-level mappings for generic checklist questions remain disabled until checked against the applicable controlled edition.",
  note:"أرقام FSSC 22000 V7 ومتفرعات 2.5 موثقة من النسخة الرسمية الإنجليزية V7.0 مايو 2026. اختيار البند داخل سؤال التدقيق يظل مسؤولية المدقق بعد مقارنة صياغة السؤال والدليل بالمتطلب. أرقام بنود ISO 22000 وISO 22002-x التفصيلية لا تُولد تلقائيًا ما لم يتم التحقق منها في النسخة المضبوطة ذات الصلة. راجع دائمًا قرارات BoS ومقالات التفسير السارية."
};
