(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DB="fsco_offline_v1";
const SAVE_KEY="fsco_saved_at_v1";
const BACKUP_KEY="fsco_backup_at_v1";
const GLOBAL_FILTER_KEY="fsco_global_filters_v1";
let globalFilters={search:"",industry:"",section:"",product:"",process:"",status:"",from:"",to:""};
let unsavedChanges=false,pendingImport=null;
const modules=[
{id:"lead",name:"السياق والقيادة والتخطيط",desc:"النطاق، السياسة، الأهداف، المسؤوليات والمخاطر"},
{id:"support",name:"الدعم والموارد والكفاءة",desc:"الموارد، التدريب، الوعي، الاتصال والوثائق"},
{id:"prp",name:"برامج المتطلبات الأولية PRPs",desc:"المباني، النظافة، الآفات، المخلفات والمرافق"},
{id:"haccp",name:"تحليل المخاطر وخطة التحكم",desc:"الفريق، التدفق، الأخطار، CCP و OPRP"},
{id:"operation",name:"ضبط التشغيل والإنتاج",desc:"الاستلام، التشغيل، الفصل، التغيير والإفراج"},
{id:"trace",name:"التتبع والسحب والاستدعاء",desc:"التتبع، اختبار الاستدعاء والتواصل"},
{id:"lab",name:"القياس والتحليل والمعايرة",desc:"المراقبة، المعايرة، الاختبارات والتحقق"},
{id:"nc",name:"عدم المطابقة والتحسين",desc:"الاحتواء، السبب الجذري، CAPA والفاعلية"},
{id:"audit",name:"التدقيق والمراجعة الإدارية",desc:"التدقيق الداخلي، مراجعة الإدارة والتحسين"},
{id:"fooddef",name:"الدفاع عن الغذاء والغش الغذائي",desc:"Food defense و Food fraud حسب الانطباق"},
{id:"allergen",name:"إدارة مسببات الحساسية",desc:"الفصل، التنظيف، الملصقات والتحقق"},
{id:"quality",name:"ضبط الجودة والمنتج",desc:"المواصفات، الاختبارات، الوزن والإفراج"}
];
const qbank={
lead:["هل نطاق نظام إدارة سلامة الغذاء محدد وموثق ومتوافق مع الأنشطة الفعلية؟","هل تم تحديد الأطراف المعنية والمتطلبات ذات الصلة؟","هل سياسة سلامة الغذاء معتمدة ومفهومة للعاملين؟","هل المسؤوليات والصلاحيات المتعلقة بسلامة الغذاء محددة؟"],
support:["هل توجد مصفوفة كفاءة وتدريب مرتبطة بالوظائف والمخاطر؟","هل يتم تقييم فاعلية التدريب والاحتفاظ بأدلته؟","هل الوثائق والسجلات تحت ضبط الإصدار والتوزيع والحفظ؟","هل الموارد والبنية التحتية اللازمة متاحة؟"],
prp:[{"question":"هل حدود الموقع والمنشآت محددة ومصانة بما يمنع مصادر التلوث الخارجية والداخلية؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"4.1","referenceVerification":"needs-review"},{"question":"هل تم تقييم البيئة المحيطة للموقع ومصادر التلوث المحتملة ووضع ضوابط ومراجعتها؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"4.2","referenceVerification":"needs-review"},{"question":"هل تصميم المباني والصرف ومسارات التصريف مناسب لطبيعة التشغيل ويمنع تراكم المياه والتلوث؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"4.3","referenceVerification":"needs-review"},{"question":"هل توزيع مناطق العمل يحقق الفصل وتدفق المواد والأفراد والمنتجات والمخلفات بطريقة تقلل التلوث التبادلي؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"5.1","referenceVerification":"needs-review"},{"question":"هل الأرضيات والجدران والأسقف والأبواب والفتحات والتجهيزات قابلة للتنظيف والصيانة ولا تمثل مصدر تلوث؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"5.2","referenceVerification":"needs-review"},{"question":"هل مواقع المعدات تتيح التشغيل والتنظيف والفحص والصيانة والوصول الآمن؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"5.3","referenceVerification":"needs-review"},{"question":"هل مناطق التخزين تحمي الخامات والعبوات والمنتجات والكيماويات وتحقق الفصل المناسب؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"5.4","referenceVerification":"needs-review"},{"question":"هل مياه التشغيل والثلج والبخار مطابقة للغرض وتوجد معايير وفحوص مناسبة للمخاطر؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"6.2","referenceVerification":"needs-review"},{"question":"هل أنظمة التهوية تمنع انتقال الهواء من المناطق الملوثة إلى النظيفة وتخضع للصيانة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"6.3","referenceVerification":"needs-review"},{"question":"هل الهواء المضغوط والغازات المستخدمة في المنتج أو أسطح التلامس محددة الجودة ومراقبة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"6.4","referenceVerification":"needs-review"},{"question":"هل الإضاءة مناسبة للتشغيل والتنظيف والفحص، مع حماية المصابيح من الكسر والتلوث؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"6.5","referenceVerification":"needs-review"},{"question":"هل برنامج مكافحة الآفات مبني على تقييم المخاطر ويحدد المسؤوليات والتكرار والمقاول والخرائط؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"7.2","referenceVerification":"needs-review"},{"question":"هل توجد حواجز وإجراءات فعالة لمنع دخول الآفات وتوفير أماكن تكاثرها أو اختبائها؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"7.3","referenceVerification":"needs-review"},{"question":"هل نقاط الرصد والمصائد والفحوص موضوعة ومحددة ويتم تحليل نتائجها واتجاهاتها؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"7.5","referenceVerification":"needs-review"},{"question":"هل يتم التعامل مع الإصابة أو نشاط الآفات فورًا مع تحديد السبب والتحقق من فعالية المكافحة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"7.6","referenceVerification":"needs-review"},{"question":"هل إدارة المخلفات والفائض وإعادة الاستخدام تمنع التلوث وتحافظ على سلامة الغذاء؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"8.1","referenceVerification":"needs-review"},{"question":"هل حاويات المخلفات معرفة ومناسبة ومغلقة عند الحاجة ويتم تنظيفها وإخلاؤها بتواتر مناسب؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"8.3","referenceVerification":"needs-review"},{"question":"هل المعدات مصممة ومختارة من حيث المواد والتصميم الصحي وسهولة التنظيف بما يلائم الاستخدام؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"9.1","referenceVerification":"needs-review"},{"question":"هل قدرة المعدات وحدود تشغيلها مناسبة للمنتج والعملية ويمكن مراقبتها والتحكم فيها؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"9.2","referenceVerification":"needs-review"},{"question":"هل توجد خطة صيانة وقائية وتصحيحية للمعدات والمرافق مع ضبط أعمال الصيانة بعد التنفيذ؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"9.3","referenceVerification":"needs-review"},{"question":"هل اختيار الموردين ومتابعتهم مبنيان على المخاطر والأداء ومتطلبات سلامة الغذاء؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"10.2","referenceVerification":"needs-review"},{"question":"هل فحص المواد الواردة يحدد معايير القبول والرفض والتعامل مع الشحنات غير المطابقة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"10.3","referenceVerification":"needs-review"},{"question":"هل التخزين والمخازن يحققان الفصل والظروف المناسبة والتدوير ومراقبة حالة المخزون؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"11.1","referenceVerification":"needs-review"},{"question":"هل تجهيز وإرسال الشحنات يضمن سلامة المنتج ونظافة وسلامة وحدات التحميل؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"11.2","referenceVerification":"needs-review"},{"question":"هل وسائل النقل مناسبة ونظيفة وتخضع للفحص والتحكم في الظروف التي تؤثر على المنتج؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"11.3","referenceVerification":"needs-review"},{"question":"هل تم تحديد مصادر التلوث المحتملة وضوابط منع التلوث الميكروبيولوجي والكيميائي والفيزيائي والتبادلي؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"12","referenceVerification":"needs-review"},{"question":"هل برامج التنظيف والتطهير تحدد المناطق والمسؤوليات والمواد والتركيزات والتكرار والتحقق؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"13.3","referenceVerification":"needs-review"},{"question":"هل مرافق غسل الأيدي ودورات المياه وغرف تغيير الملابس ومرافق العاملين مناسبة ومجهزة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"14.2","referenceVerification":"needs-review"},{"question":"هل ملابس العمل والملابس الواقية مناسبة ومخصصة ونظيفة ويتم تغييرها وفق المخاطر؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"14.4","referenceVerification":"needs-review"},{"question":"هل توجد ضوابط للإبلاغ عن الحالة الصحية للعاملين واستبعاد أو تقييد من قد يسبب خطرًا؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"14.5","referenceVerification":"needs-review"},{"question":"هل قواعد النظافة الشخصية وسلوك العاملين مطبقة ويتم التحقق منها ميدانيًا؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"14.6","referenceVerification":"needs-review"},{"question":"هل السلوكيات داخل مناطق الإنتاج تمنع الممارسات التي قد تسبب تلوث المنتج؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"14.7","referenceVerification":"needs-review"},{"question":"هل دخول الزوار والمقاولين ومقدمي الخدمات خاضع للتسجيل والتعليمات والملابس والرقابة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"14.8","referenceVerification":"needs-review"},{"question":"هل معلومات المنتج والمستهلك صحيحة ومحدثة وتدعم الاستخدام والتخزين الآمن؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"15","referenceVerification":"needs-review"},{"question":"هل تقييم تهديدات الدفاع الغذائي وخطة الحماية تغطي الموقع والعمليات والمنتجات وتخضع للمراجعة؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"16.2","referenceVerification":"needs-review"},{"question":"هل تقييم قابلية الغش الغذائي وخطة التخفيف يغطيان الخامات والمنتجات وسلاسل الإمداد؟","referenceId":"prp100","referenceStandard":"ISO 22002-100:2025","clause":"16.3","referenceVerification":"needs-review"},{"question":"هل يتم التحكم في كيماويات الغلايات بما يمنع انتقالها إلى البخار أو المنتج أو أسطح التلامس؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"6.6","referenceVerification":"needs-review"},{"question":"هل تقييم التلوث الميكروبيولوجي يشمل مصادره ومساراته وضوابط المنع والتحقق؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"12.2","referenceVerification":"needs-review"},{"question":"هل إدارة مسببات الحساسية تغطي الحصر والتقييم والفصل والتنظيف والتحقق والملصقات؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"12.3","referenceVerification":"needs-review"},{"question":"هل ضوابط التلوث الفيزيائي تشمل تقييم مصادر الأجسام الغريبة وأجهزة الكشف والكسر؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"12.4","referenceVerification":"needs-review"},{"question":"هل يتم منع التلوث الكيميائي من المنظفات والزيوت والمواد المساعدة وبقايا التشغيل؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"12.5","referenceVerification":"needs-review"},{"question":"هل أنظمة التنظيف في المكان CIP محددة ومراقبة ومتحقق من فعاليتها ومعاييرها؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"13.4","referenceVerification":"needs-review"},{"question":"هل إعادة التشغيل أو إعادة الاستخدام محددة ومقيمة من حيث السلامة والجودة والتتبع؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"17.1","referenceVerification":"needs-review"},{"question":"هل المواد المعاد تشغيلها معرفة ومخزنة ومفصولة ويمكن تتبعها خلال فترة التخزين؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"17.2","referenceVerification":"needs-review"},{"question":"هل توجد معايير معتمدة لاستخدام إعادة التشغيل تحدد الكمية والمنتج والمرحلة والحدود؟","referenceId":"prp1","referenceStandard":"ISO 22002-1:2025","clause":"17.3","referenceVerification":"needs-review"},,{"question":"هل ضوابط مسببات الحساسية في أنشطة تقديم الطعام تشمل الفصل وتسلسل التحضير والتنظيف ومعلومات المستهلك؟","referenceId":"prp2","referenceStandard":"ISO 22002-2:2025","clause":"12.2","referenceVerification":"needs-review"},{"question":"هل أنشطة تحضير الطعام المكشوف تشمل ضوابط موثقة ومراقبة للتحضير والطهي والتبريد وإعادة التسخين والتقسيم والتقديم؟","referenceId":"prp2","referenceStandard":"ISO 22002-2:2025","clause":"17","referenceVerification":"needs-review"},{"question":"هل مخاطر التلوث الكيميائي لمواد التعبئة تشمل الأحبار والمواد اللاصقة والمذيبات والمنظفات والتلامس مع الغذاء؟","referenceId":"prp4","referenceStandard":"ISO 22002-4:2025","clause":"12.2","referenceVerification":"needs-review"},{"question":"هل ضوابط التلوث الفيزيائي في تصنيع العبوات تشمل مصادر الشظايا والأجسام الغريبة وحماية المنتج والعبوة؟","referenceId":"prp4","referenceStandard":"ISO 22002-4:2025","clause":"12.3","referenceVerification":"needs-review"},{"question":"هل تقييم الهجرة من مواد التعبئة يراعي نوع المادة والغذاء وظروف الاستخدام وملاءمة التلامس المقصود؟","referenceId":"prp4","referenceStandard":"ISO 22002-4:2025","clause":"12.4","referenceVerification":"needs-review"},{"question":"هل يتم تصنيف البضائع المخزنة والمنقولة وفق طبيعتها ومتطلبات الحماية والتداول وظروف الحفظ؟","referenceId":"prp5","referenceStandard":"ISO 22002-5:2025","clause":"17.1","referenceVerification":"needs-review"},{"question":"هل الظروف المتحكم بها أثناء التخزين والنقل تشمل الحدود المحددة والرصد والإنذار والتصرف عند الانحراف؟","referenceId":"prp5","referenceStandard":"ISO 22002-5:2025","clause":"17.2","referenceVerification":"needs-review"},{"question":"هل لكل وحدة لوجستية أو شحنة تعريف فريد يضمن التعرف على البضائع وربطها بسجلات التتبع؟","referenceId":"prp5","referenceStandard":"ISO 22002-5:2025","clause":"17.3","referenceVerification":"needs-review"},{"question":"هل ضوابط منع التلوث في تصنيع الأعلاف تمنع انتقال الأدوية والإضافات وبقايا التشغيل بين الخلطات والخطوط؟","referenceId":"prp6","referenceStandard":"ISO 22002-6:2025","clause":"12","referenceVerification":"needs-review"},{"question":"هل مناطق البيع والتداول التي يوجد بها احتمال تلوث ميكروبيولوجي محددة وتطبق بها ضوابط الفصل والحركة والحرارة؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"12.2","referenceVerification":"needs-review"},{"question":"هل يتم منع التلامس التبادلي لمسببات الحساسية في التداول والتقسيم والعرض وإعادة التشغيل عند انطباقه؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"12.3","referenceVerification":"needs-review"},{"question":"هل توجد ضوابط لمنع التلوث الفيزيائي في مناطق التداول والعرض مع حماية المنتجات ومراقبة الكسر؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"12.4","referenceVerification":"needs-review"},{"question":"هل المواد الكيميائية المستخدمة في البيع والتنظيف والتطهير محفوظة ومستخدمة بما يمنع تلوث الغذاء؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"12.5","referenceVerification":"needs-review"},{"question":"هل إعادة التشغيل أو إعادة التعبئة في نشاط البيع بالجملة محددة بما يحافظ على سلامة المنتج وسلامته التعريفية؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"17.1","referenceVerification":"needs-review"},{"question":"هل المواد المعاد تشغيلها محمية ومميزة وقابلة للتتبع أثناء التخزين والتداول؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"17.2","referenceVerification":"needs-review"},{"question":"هل الكمية والنوع والظروف المقبولة لاستخدام إعادة التشغيل محددة ومعتمدة؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"17.3","referenceVerification":"needs-review"},{"question":"هل المنتجات المعروضة محمية من التلوث والتلاعب وتحافظ على ظروف العرض المناسبة طوال فترة البيع؟","referenceId":"prp7","referenceStandard":"ISO 22002-7:2025","clause":"18","referenceVerification":"needs-review"}],
haccp:["هل فريق سلامة الغذاء متعدد التخصصات ومؤهل؟","هل مخططات التدفق محدثة وتم التحقق منها ميدانيًا؟","هل تحليل الأخطار يشمل الأخطار البيولوجية والكيميائية والفيزيائية ومسببات الحساسية؟","هل تم تبرير اختيار تدابير التحكم وتصنيفها؟","هل حدود CCP ومعايير OPRP محددة ومثبتة علميًا؟","هل توجد إجراءات تصرف عند فقد السيطرة على CCP/OPRP؟"],
operation:["هل يتم تقييم واعتماد الموردين والخامات وفق معايير محددة؟","هل فحص الاستلام موثق ويشمل شروط القبول والرفض؟","هل تعليمات التشغيل ومعايير المنتج متاحة ومحدثة؟","هل يتم التحكم في إعادة التشغيل والمنتج المعاد استخدامه؟","هل يتم تقييم المنتج قبل الإفراج عنه؟","هل تتم مراجعة بيانات الملصق والتعبئة عند بدء التشغيل والتغيير؟"],
trace:["هل يمكن تتبع المواد الخام والتعبئة والمنتج النهائي خلال الزمن المحدد داخليًا؟","هل تم اختبار نظام التتبع من طرف إلى طرف؟","هل إجراء السحب والاستدعاء يحدد الأدوار وقنوات الاتصال؟","هل نتائج اختبار الاستدعاء موثقة ويتم إغلاق فجواته؟"],
lab:["هل أجهزة القياس محددة ومناسبة للاستخدام؟","هل توجد معايرة أو تحقق موثق وفق خطة ومخاطر الاستخدام؟","هل يتم تقييم صلاحية نتائج القياس عند اكتشاف جهاز غير مطابق؟","هل نتائج الاختبارات والتحاليل يتم مراجعتها واعتمادها؟"],
nc:["هل يتم تسجيل حالات عدم المطابقة والاحتواء الفوري؟","هل يتم تحليل الأسباب الجذرية بدل الاكتفاء بوصف المشكلة؟","هل الإجراءات التصحيحية مرتبطة بالأسباب والمخاطر؟","هل يتم التحقق من الفاعلية قبل الإغلاق؟"],
audit:["هل يوجد برنامج تدقيق داخلي يغطي النظام والنطاق والتكرار المبني على المخاطر؟","هل المدققون مستقلون عن الأنشطة التي يدققونها ومؤهلون؟","هل نتائج التدقيق يتم إبلاغها للمسؤولين ومتابعة إغلاقها؟","هل مراجعة الإدارة تشمل مدخلات ومخرجات النظام المطلوبة؟"],
fooddef:["هل تم تقييم تهديدات Food Defense ووضع تدابير مناسبة؟","هل تم تقييم قابلية التعرض للغش الغذائي وتحديد خطة تخفيف؟","هل يتم مراجعة فعالية خطط الدفاع والغش عند التغيير؟"],
allergen:["هل تم تحديد مسببات الحساسية الموجودة في الخامات والمنتجات؟","هل يتم الفصل والتحكم في التداول والتخزين لمنع التلوث التبادلي؟","هل تم التحقق من فعالية تنظيف معدات المنتجات المحتوية على مسببات الحساسية؟","هل بيانات الحساسية على الملصق مطابقة للتركيبة الفعلية؟"],
quality:["هل مواصفات المنتج النهائي ومعايير الجودة معتمدة ومحدثة؟","هل اختبارات الجودة مرتبطة بخطة أخذ عينات ومعايير قبول؟","هل يتم التحكم في الوزن الصافي والعيوب ومطابقة العبوة؟","هل يتم الإفراج عن المنتج بعد مراجعة نتائج الفحوص المطلوبة؟"]
};
window.FSCO_QBANK=qbank;
const docsSeed=[
["SOP-FS-001","SOP","ضبط الوثائق والسجلات","إنشاء ومراجعة واعتماد وتوزيع وحفظ الوثائق والسجلات."],
["SOP-FS-002","SOP","إدارة المخاطر وتحليل الأخطار","منهجية تقييم المخاطر وتحديد تدابير التحكم ومراجعتها."],
["SOP-PRP-001","SOP","التنظيف والتطهير","تحديد المناطق والمسؤوليات والمواد والتكرار والتحقق."],
["SOP-PRP-002","SOP","مكافحة الآفات","الوقاية والرصد والتعاقد والمتابعة وتحليل الاتجاهات."],
["SOP-OPS-001","SOP","ضبط الاستلام والموردين","تقييم الموردين وفحص الخامات والتعبئة وقبولها أو رفضها."],
["SOP-OPS-002","SOP","ضبط المنتج غير المطابق","العزل والتعريف والتقييم والتصرف والإفراج الاستثنائي."],
["SOP-TR-001","SOP","التتبع والسحب والاستدعاء","تحديد الدفعات والاتصال واختبار فعالية الاستدعاء."],
["SOP-CAPA-001","SOP","عدم المطابقة والإجراء التصحيحي","الاحتواء والتصحيح وتحليل السبب وخطة CAP والتحقق."],
["REC-CCP-001","Record","سجل مراقبة CCP / OPRP","نتائج المراقبة والانحراف والتصرف والتحقق."],
["REC-MD-001","Record","سجل اختبار كفاءة جهاز كشف المعادن","اختبارات قطع الاختبار والنتائج والإجراءات عند الفشل."],
["REC-CL-001","Record","سجل التنظيف والتطهير","المنطقة والمعدة والمنفذ والفحص والتحقق."],
["REC-TR-001","Record","سجل اختبار التتبع والاستدعاء","الدفعة والوقت والكمية والمطابقة والفجوات."],
["CHK-GMP-001","Checklist","قائمة فحص GMP","النظافة الشخصية والمباني والممارسات والتخزين."],
["CHK-START-001","Checklist","قائمة فحص بداية التشغيل","الخط والمعدة والمواد والملصق والنظافة والإعداد."],
["FRM-CAPA-001","Form","نموذج CAPA","وصف الحالة والأدلة والسبب والإجراء والفاعلية."]
].map(x=>({id:x[0],code:x[0],type:x[1],title:x[2],desc:x[3],version:"0.1",revision:1,state:"مسودة"}));
let db=load(),activeAudit=null,activeSection=null,activeDocId=null;
function normalizeDB(data){
 const source=data&&typeof data==="object"?data:{};
 return {
  ...source,
  audits:Array.isArray(source.audits)?source.audits:[],
  ncs:Array.isArray(source.ncs)?source.ncs.map(n=>({...n,suggestions:Array.isArray(n.suggestions)?n.suggestions:[],history:Array.isArray(n.history)?n.history:[]})):[],
  docs:Array.isArray(source.docs)?source.docs.map(d=>({...d,code:d.code||d.id||"",revision:Number(d.revision)||1,state:d.state||"مسودة"})):docsSeed
 };
}
function load(){try{return normalizeDB(JSON.parse(localStorage.getItem(DB)))}catch{return normalizeDB(null)}}
function updateSaveState(){
 const el=$("#save-state");if(!el)return;
 if(unsavedChanges){el.textContent="تغييرات غير محفوظة";el.classList.add("is-dirty");return}
 el.classList.remove("is-dirty");
 try{const value=localStorage.getItem(SAVE_KEY);el.textContent=value?"آخر حفظ محلي "+new Date(value).toLocaleTimeString("ar-SA",{hour:"2-digit",minute:"2-digit"}):"لم يتم الحفظ بعد"}catch{el.textContent="حفظ محلي"}
}
function save(){
 try{localStorage.setItem(DB,JSON.stringify(db));try{localStorage.setItem(SAVE_KEY,new Date().toISOString())}catch{}unsavedChanges=false;updateSaveState();return true}
 catch{toast("تعذر الحفظ؛ مساحة التخزين قد تكون ممتلئة.");return false}
}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function toast(s){const t=$("#toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function go(p){$$(".page").forEach(x=>x.classList.toggle("active",x.id==="page-"+p));$$(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===p));if(p==="home")renderHome();if(p==="audit")renderAudit();if(p==="nc")renderNC();if(p==="library")renderDocs();if(p==="reports")renderReport()}
$$("[data-page]").forEach(b=>b.onclick=()=>go(b.dataset.page));$$("[data-goto]").forEach(b=>b.onclick=()=>go(b.dataset.goto));
function score(a){const all=a.sections.flatMap(s=>s.items),done=all.filter(q=>["yes","no"].includes(q.status)),yes=done.filter(q=>q.status==="yes").length,no=done.filter(q=>q.status==="no").length,na=all.filter(q=>q.status==="na").length;return{pct:done.length?Math.round(yes/done.length*100):0,yes,no,na,pending:all.length-done.length-na,total:all.length,assessed:done.length}}

function auditHasStatus(a,status,sectionId=""){
 if(!status)return true;
 const sections=sectionId?a.sections.filter(sec=>sec.id===sectionId):a.sections;
 return sections.some(sec=>sec.items.some(q=>q.status===status));
}
function auditMatchesGlobal(a){
 const f=globalFilters, ncs=db.ncs.filter(n=>n.auditId===a.id);
 if(f.industry&&a.industry!==f.industry)return false;
 if(f.section&&!a.sections.some(s=>s.id===f.section))return false;
 if(f.product&&!(a.products||[]).includes(f.product))return false;
 if(f.process&&!(a.processes||[]).includes(f.process))return false;
 if(f.status&&!auditHasStatus(a,f.status,f.section))return false;
 if(f.from&&String(a.date||"")<f.from)return false;
 if(f.to&&String(a.date||"")>f.to)return false;
 if(f.search){
  const hay=[a.org,a.city,a.country,a.standard,a.industryLabel,(a.products||[]).join(" "),(a.processes||[]).join(" "),a.sections.map(s=>s.name+" "+s.items.map(q=>q.question+" "+q.clause+" "+q.subclause+" "+q.fsscClause+" "+q.fsscParagraph+" "+q.evidence).join(" ")).join(" "),ncs.map(n=>[n.description,n.clause,n.relatedClauses,n.owner,n.status].join(" ")).join(" ")].join(" ").toLocaleLowerCase("ar");
  if(!hay.includes(f.search.toLocaleLowerCase("ar")))return false;
 }
 return true;
}
function filteredAudits(){return db.audits.filter(auditMatchesGlobal)}
function ncMatchesGlobal(n){
 const a=db.audits.find(x=>x.id===n.auditId);
 if(a&&!auditMatchesGlobal(a))return false;
 if(!a&&Object.values(globalFilters).some(Boolean))return false;
 if(globalFilters.status&&a&&!auditHasStatus(a,globalFilters.status,globalFilters.section))return false;
 if(globalFilters.search){
  const q=[n.description,n.clause,n.relatedClauses,n.owner,n.root,n.action,n.status].join(" ").toLocaleLowerCase("ar");
  const aq=a?[a.org,a.standard,a.industryLabel,(a.products||[]).join(" "),(a.processes||[]).join(" ")].join(" ").toLocaleLowerCase("ar"):"";
  if(!q.includes(globalFilters.search.toLocaleLowerCase("ar"))&&!aq.includes(globalFilters.search.toLocaleLowerCase("ar")))return false;
 }
 return true;
}
function refreshGlobalFilterOptions(){
 const fill=(id,items,placeholder)=>{
  const el=$("#"+id),old=el.value,unique=[...new Map(items.filter(x=>x&&x.value).map(x=>[x.value,x])).values()];
  el.innerHTML='<option value="">'+placeholder+'</option>'+unique.map(x=>'<option value="'+esc(x.value)+'">'+esc(x.label)+'</option>').join("");
  if(unique.some(x=>x.value===old))el.value=old;
 };
 fill("gf-industry",db.audits.map(a=>({value:a.industry,label:a.industryLabel||a.industry})),"كل الأنشطة");
 if(globalFilters.industry&&!db.audits.some(a=>a.industry===globalFilters.industry))globalFilters.industry="";
 const industryAudits=db.audits.filter(a=>!globalFilters.industry||a.industry===globalFilters.industry);
 fill("gf-section",industryAudits.flatMap(a=>a.sections.map(s=>({value:s.id,label:s.name}))),"كل الأقسام");
 if(globalFilters.section&&!industryAudits.some(a=>a.sections.some(s=>s.id===globalFilters.section)))globalFilters.section="";
 const sectionAudits=industryAudits.filter(a=>!globalFilters.section||a.sections.some(s=>s.id===globalFilters.section));
 const productValues=new Set(sectionAudits.flatMap(a=>a.products||[]));
 const products=[...$("#products").options].filter(o=>productValues.has(o.value)).map(o=>({value:o.value,label:o.textContent}));
 fill("gf-product",products,"كل المنتجات");
 if(globalFilters.product&&!products.some(x=>x.value===globalFilters.product))globalFilters.product="";
 const productAudits=sectionAudits.filter(a=>!globalFilters.product||(a.products||[]).includes(globalFilters.product));
 const processValues=new Set(productAudits.flatMap(a=>a.processes||[]));
 const processes=[...$("#processes").options].filter(o=>processValues.has(o.value)).map(o=>({value:o.value,label:o.textContent}));
 fill("gf-process",processes,"كل العمليات والخطوط");
 if(globalFilters.process&&!processes.some(x=>x.value===globalFilters.process))globalFilters.process="";
}
function syncGlobalFilterUI(){
 for(const [key,id] of Object.entries({search:"gf-search",industry:"gf-industry",section:"gf-section",product:"gf-product",process:"gf-process",status:"gf-status",from:"gf-from",to:"gf-to"})){const el=$("#"+id);if(el)el.value=globalFilters[key]||""}
}
function applyGlobalFilterChange(){
 const draft={search:$("#gf-search").value.trim(),industry:$("#gf-industry").value,section:$("#gf-section").value,product:$("#gf-product").value,process:$("#gf-process").value,status:$("#gf-status").value,from:$("#gf-from").value,to:$("#gf-to").value};
 if(draft.from&&draft.to&&draft.from>draft.to){$("#gf-feedback").textContent="تاريخ البداية يجب ألا يتجاوز تاريخ النهاية. لم يتم تطبيق التغيير.";syncGlobalFilterUI();return}
 globalFilters=draft;
 refreshGlobalFilterOptions();syncGlobalFilterUI();
 $("#gf-feedback").textContent="";
 refreshGlobalFilterCounts();
 renderHome();renderNC();renderDocs();
 if($("#page-audit").classList.contains("active"))renderAudit();
}
function refreshGlobalFilterCounts(){
 const audits=filteredAudits(),ids=new Set(audits.map(a=>a.id)),ncs=db.ncs.filter(n=>ncMatchesGlobal(n)).length;
 const docs=db.docs.filter(d=>!globalFilters.search||(d.title+" "+d.code+" "+d.desc).toLocaleLowerCase("ar").includes(globalFilters.search.toLocaleLowerCase("ar"))).length;
 $("#global-filter-count").textContent=audits.length+" مراجعة • "+ncs+" حالة • "+docs+" وثيقة";
}
function initGlobalFilters(){
 try{const saved=JSON.parse(localStorage.getItem(GLOBAL_FILTER_KEY)||"null");if(saved&&typeof saved==="object")globalFilters={...globalFilters,...saved}}catch{}
 refreshGlobalFilterOptions();syncGlobalFilterUI();
 const filterPanel=$("#global-filter"),filterToggle=$("#gf-toggle");
 const setFilterPanel=collapsed=>{filterPanel.classList.toggle("is-collapsed",collapsed);filterToggle.setAttribute("aria-expanded",String(!collapsed));filterToggle.textContent=collapsed?"إظهار الفلاتر":"إخفاء الفلاتر"};
 setFilterPanel(window.matchMedia("(max-width: 700px)").matches);
 filterToggle.onclick=()=>setFilterPanel(!filterPanel.classList.contains("is-collapsed"));
 ["gf-search","gf-industry","gf-section","gf-product","gf-process","gf-status","gf-from","gf-to"].forEach(id=>$("#"+id).addEventListener(id==="gf-search"?"input":"change",applyGlobalFilterChange));
 $("#gf-reset").onclick=()=>{globalFilters={search:"",industry:"",section:"",product:"",process:"",status:"",from:"",to:""};try{localStorage.removeItem(GLOBAL_FILTER_KEY)}catch{}syncGlobalFilterUI();applyGlobalFilterChange();$("#gf-feedback").textContent="تم مسح جميع الفلاتر المحفوظة والحالية."};
 $("#gf-save").onclick=()=>{try{localStorage.setItem(GLOBAL_FILTER_KEY,JSON.stringify(globalFilters));$("#gf-feedback").textContent="تم حفظ معايير الفلترة على هذا الجهاز."}catch{$("#gf-feedback").textContent="تعذر حفظ الفلاتر على هذا الجهاز."}};
 $("#gf-share").onclick=()=>{const payload=JSON.stringify(globalFilters,null,2);if(navigator.clipboard?.writeText){navigator.clipboard.writeText(payload).then(()=>$("#gf-feedback").textContent="تم نسخ معايير الفلترة فقط، دون بيانات المنشأة.").catch(()=>$("#gf-feedback").textContent=payload)}else $("#gf-feedback").textContent=payload};
 refreshGlobalFilterCounts();
}

function renderHome(){
 const visibleAudits=filteredAudits(),visibleNCs=db.ncs.filter(n=>ncMatchesGlobal(n));
 const search=globalFilters.search.toLocaleLowerCase("ar");
 const visibleDocs=db.docs.filter(d=>!search||(d.title+" "+d.code+" "+d.desc).toLocaleLowerCase("ar").includes(search));
 $("#stat-audits").textContent=visibleAudits.length;
 $("#stat-checked").textContent=visibleAudits.reduce((n,a)=>n+score(a).assessed,0);
 $("#stat-open").textContent=visibleNCs.filter(n=>n.status!=="مغلقة بعد التحقق").length;
 $("#stat-docs").textContent=visibleDocs.length;
 renderInsights();
 const box=$("#recent-audits");
 box.innerHTML=visibleAudits.length?visibleAudits.slice().reverse().slice(0,8).map(a=>{const s=score(a);return '<div class="audit-row" data-open="'+a.id+'"><div><h4>'+esc(a.org)+'</h4><p>'+esc(a.industryLabel)+' • '+esc(a.standard)+' • '+esc(a.date)+'</p></div><div><span class="tag">'+s.pct+'% من البنود المقيمة</span> <span class="muted">'+s.no+' NC</span></div></div>'}).join(""):'<div class="empty-state">لا توجد مراجعات بعد. ابدأ بمراجعة جديدة.</div>';
 $$("[data-open]").forEach(x=>x.onclick=()=>{activeAudit=x.dataset.open;go("audit")})
}
function renderInsights(){
 const visibleAudits=filteredAudits(),visibleNCs=db.ncs.filter(n=>ncMatchesGlobal(n));
 const items=visibleAudits.flatMap(a=>a.sections.flatMap(s=>s.items));
 const states=[["yes","مطابق"],["no","غير مطابق"],["na","لا ينطبق"],["pending","لم يفحص"]];
 const counts=Object.fromEntries(states.map(([key])=>[key,items.filter(q=>q.status===key).length]));
 const reviewed=counts.yes+counts.no+counts.na;
 const coverage=items.length?Math.round(reviewed/items.length*100):0;
 $("#insight-coverage-value").textContent=items.length?coverage+"%":"—";
 $("#insight-coverage-bar").style.width=coverage+"%";
 $("#insight-status-bars").innerHTML=items.length?states.map(([key,label])=>{
  const count=counts[key],pct=Math.round(count/items.length*100);
  return '<div class="insight-status-row"><div><span>'+label+'</span><b>'+count+'</b></div><div class="insight-mini-track"><i class="status-'+key+'" style="width:'+pct+'%"></i></div></div>'
 }).join(""):'<p class="insight-empty">ستظهر المؤشرات بعد إنشاء مراجعة وإدخال نتائج فعلية.</p>';
 const stages=["مفتوحة","قيد التنفيذ","بانتظار التحقق من الفاعلية","مغلقة بعد التحقق"];
 $("#insight-nc-total").textContent=visibleNCs.length;
 $("#insight-nc-stages").innerHTML=db.ncs.length?stages.map((label,i)=>{
  const count=visibleNCs.filter(n=>n.status===label).length;
  const pct=Math.round(count/db.ncs.length*100);
  return '<div class="insight-stage-row"><div><span class="stage-index">0'+(i+1)+'</span><span>'+label+'</span><b>'+count+'</b></div><div class="insight-mini-track"><i class="stage-'+i+'" style="width:'+pct+'%"></i></div></div>'
 }).join(""):'<p class="insight-empty">لا توجد حالات مسجلة حتى الآن. سيظهر توزيع المراحل بعد تسجيل أول حالة.</p>';
}
const picker=$("#module-picker");picker.innerHTML=modules.map(m=>'<label class="module-option"><input type="checkbox" value="'+m.id+'" checked><span><b>'+m.name+'</b><small>'+m.desc+'</small></span></label>').join("");
function setupMultiPicker(id){
 const select=$("#"+id),search=$("#"+id+"-search"),list=$("#"+id+"-picker"),count=$("#"+id+"-count"),chips=$("#"+id+"-selected"),clear=$("[data-clear-picker='"+id+"']");
 if(!select||!search||!list||!count||!chips||!clear)return;
 const paint=()=>{
  const options=[...select.options],query=search.value.trim().toLocaleLowerCase("ar");
  const visible=options.filter(o=>o.textContent.toLocaleLowerCase("ar").includes(query));
  list.innerHTML=visible.map(o=>'<label class="picker-option"><input type="checkbox" value="'+esc(o.value)+'" '+(o.selected?"checked":"")+'><span>'+esc(o.textContent)+'</span></label>').join("")||'<p class="picker-no-results">لا توجد نتائج مطابقة.</p>';
  const selected=options.filter(o=>o.selected);
  count.textContent=selected.length?("تم اختيار "+selected.length+" عنصر"):"لم يتم اختيار عناصر";
  chips.innerHTML=selected.map(o=>'<span class="selected-chip">'+esc(o.textContent)+'<button type="button" data-remove-value="'+esc(o.value)+'" aria-label="إزالة '+esc(o.textContent)+'">×</button></span>').join("");
 };
 list.addEventListener("change",e=>{
  if(!e.target.matches('input[type="checkbox"]'))return;
  const option=[...select.options].find(o=>o.value===e.target.value);
  if(option)option.selected=e.target.checked;
  paint();
 });
 search.addEventListener("input",paint);
 clear.addEventListener("click",()=>{[...select.options].forEach(o=>o.selected=false);paint()});
 chips.addEventListener("click",e=>{
  const button=e.target.closest("[data-remove-value]");
  if(!button)return;
  const option=[...select.options].find(o=>o.value===button.dataset.removeValue);
  if(option)option.selected=false;
  paint();
 });
 paint();
}
setupMultiPicker("products");
setupMultiPicker("processes");

$("#toggle-all").onclick=()=>{const boxes=$$("#module-picker input");const all=boxes.every(x=>x.checked);boxes.forEach(x=>x.checked=!all);$("#toggle-all").textContent=all?"تحديد الكل":"إلغاء تحديد الكل"};
function syncPrpProfileFromIndustry(){
 const profile=$("#prp-profile"),note=$("#prp-profile-note"),standard=$("#standard").value,code=$("#industry").value;
 const map=window.FSCO_REFERENCE_LIBRARY?.fsscV7?.categoryProfiles||{};
 if(standard==="FSSC 22000 V7"&&Object.prototype.hasOwnProperty.call(map,code)){
  profile.value=map[code];profile.disabled=true;
  note.textContent=code==="FII"?"فئة FII مستثناة من تطبيق ISO 22002-x كمتطلب PRP قطاعي في FSSC V7؛ لا تضف جزءًا قطاعيًا تلقائيًا.":"تم تحديد مراجع PRP تلقائيًا من فئة النشاط وفق Part 1, Table 1 من FSSC V7.";
 }else if(standard==="FSSC 22000 V7"){
  profile.disabled=false;note.textContent="لا يمكن إنشاء مراجعة FSSC V7 قبل اختيار فئة معتمدة من جدول النطاق. راجع التصنيف قبل المتابعة.";
 }else{
  profile.disabled=false;note.textContent="اختر برنامج PRP المناسب لنطاق المنشأة. لا يُفترض أن كل أجزاء ISO 22002 تنطبق على كل نشاط.";
 }
}
function auditReferenceIds(standard,industry,profile){
 const lib=window.FSCO_REFERENCE_LIBRARY;
 const prps=standard==="FSSC 22000 V7"?(lib?.fsscV7?.categoryPRPs?.[industry]||[]):(lib?.profiles?.[profile]||[]);
 const base=standard==="FSSC 22000 V7"?["iso22000","fssc7"]:standard==="ISO 22000:2018"?["iso22000"]:[];
 return [...new Set([...base,...prps])];
}
function formatClauseReference(clause,subclause){
 if(!subclause)return clause||"";
 const nested=/^([a-z])\(([^)]+)\)$/.exec(subclause);
 return nested?clause+"("+nested[1]+")("+nested[2]+")":clause+"("+subclause+")";
}
function fsscScopeMatches(scopes,code){
 const group=code.startsWith("C")?"C":code.startsWith("F")?"F":code;
 const parent=code.includes("-")?code.split("-")[0]:code;
 if(scopes.includes("ALL"))return true;
 if(scopes.includes("ALL_EXCEPT_FII"))return parent!=="FII";
 if(scopes.includes("ALL_EXCEPT_I"))return parent!=="I";
 return scopes.includes(code)||scopes.includes(parent)||(scopes.includes("C")&&group==="C")||(scopes.includes("F")&&group==="F");
}
function fsscClauseData(a){
 const lib=window.FSCO_REFERENCE_LIBRARY?.fsscV7;
 if(!lib||a?.standard!=="FSSC 22000 V7")return [];
 return (lib.additionalRequirements||[]).filter(r=>fsscScopeMatches(r.appliesTo||[],a.industry||""));
}
function fsscClauseSelectOptions(a,selected){
 return fsscClauseData(a).flatMap(r=>[{value:r.id,label:r.id+" · "+r.title},...(r.subclauses||[]).map(id=>({value:id,label:id+" · "+r.title}))]).map(o=>'<option value="'+esc(o.value)+'" '+(selected===o.value?"selected":"")+'>'+esc(o.label)+'</option>').join("");
}
function fsscParagraphOptions(a,clauseId,selected){
 const r=fsscClauseData(a).find(x=>x.id===clauseId||(x.subclauses||[]).includes(clauseId));
 const values=r?(r.id===clauseId?(r.paragraphs||[]):(r.subclauseParagraphs||{})[clauseId]||[]):[];
 const applicable=values.filter(v=>!r.paragraphApplicability?.[v]||fsscScopeMatches(r.paragraphApplicability[v],a.industry||""));
 return '<option value="">اختر التفريع (اختياري)</option>'+applicable.map(v=>{const condition=r.paragraphConditions?.[v];return '<option value="'+esc(v)+'" '+(selected===v?"selected":"")+'>'+esc(v+(condition?" — "+condition:""))+'</option>'}).join("");
}
function renderFsscV7Index(a){
 const box=$("#fssc-v7-index"),list=$("#fssc-v7-clauses");
 if(!box||!list)return;
 const enabled=a?.standard==="FSSC 22000 V7";
 box.hidden=!enabled;if(!enabled)return;
 const lib=window.FSCO_REFERENCE_LIBRARY?.fsscV7,code=a.industry||"";
 const clauses=(lib?.additionalRequirements||[]).filter(r=>fsscScopeMatches(r.appliesTo||[],code));
 const paint=()=>{
  const query=($("#fssc-clause-search")?.value||"").trim().toLocaleLowerCase("ar");
  const visible=clauses.filter(r=>[r.id,r.title,r.scopeNote,(r.crossReferences||[]).join(" "),(r.paragraphs||[]).join(" "),(r.subclauses||[]).join(" ")].join(" ").toLocaleLowerCase("ar").includes(query));
  list.innerHTML=visible.map(r=>'<article class="fssc-clause"><div class="fssc-clause-top"><strong>'+esc(r.id)+'</strong><span>Part 2 • ص '+esc(r.page)+'</span></div><h4>'+esc(r.title)+'</h4><p>'+esc(r.scopeNote)+'</p><div class="fssc-paragraphs"><b>التفريعات:</b> '+esc([...(r.paragraphs||[]),...(r.subclauses||[])].join(" · ")||"متطلب دون تفريعات حرفية في الفهرس")+'</div><div class="fssc-crossrefs"><b>المراجع المتداخلة:</b> '+esc((r.crossReferences||[]).join(" • ")||"لا يوجد مرجع متداخل محدد في الفهرس")+'</div></article>').join("")||'<p class="empty-state">لا توجد متطلبات تطابق البحث.</p>';
 };
 const input=$("#fssc-clause-search");if(input&&!input.dataset.bound){input.dataset.bound="1";input.addEventListener("input",paint)}
 paint();
}

$("#audit-date").value=new Date().toISOString().slice(0,10);
syncPrpProfileFromIndustry();
$("#industry").addEventListener("change",syncPrpProfileFromIndustry);
$("#standard").addEventListener("change",syncPrpProfileFromIndustry);
$("#setup-form").onsubmit=e=>{e.preventDefault();syncPrpProfileFromIndustry();const chosen=$$("#module-picker input:checked").map(x=>modules.find(m=>m.id===x.value));if(!chosen.length){toast("اختر قسمًا واحدًا على الأقل.");return}const industry=$("#industry");if($("#standard").value==="FSSC 22000 V7"&&!Object.prototype.hasOwnProperty.call(window.FSCO_REFERENCE_LIBRARY?.fsscV7?.categoryPRPs||{},industry.value)){toast("فئة النشاط غير موجودة في جدول FSSC V7؛ راجع التصنيف قبل إنشاء المراجعة.");return}const auditStandard=$("#standard").value,auditRefs=auditReferenceIds(auditStandard,industry.value,$("#prp-profile").value);const a={id:uid(),contactName:$("#contact-name").value.trim(),org:$("#org-name").value.trim(),country:$("#org-country").value.trim(),city:$("#org-city").value.trim(),site:$("#org-city").value.trim(),industry:industry.value,industryLabel:industry.options[industry.selectedIndex].text,products:[...$("#products").selectedOptions].map(x=>x.value),processes:[...$("#processes").selectedOptions].map(x=>x.value),standard:auditStandard,prpProfile:$("#prp-profile").value,referenceIds:auditRefs,type:$("#audit-type").value,date:$("#audit-date").value,created:new Date().toISOString(),sections:chosen.map(m=>({id:m.id,name:m.name,items:(qbank[m.id]||[]).filter(q=>typeof q==="string"||auditRefs.includes(q.referenceId)).map((q,i)=>{const item=typeof q==="string"?{question:q}:q;return {id:m.id+"-"+i,question:item.question,referenceStandard:item.referenceStandard||auditStandard,referenceIds:auditRefs,referenceVerification:item.referenceVerification||"needs-review",clause:item.clause||"",subclause:item.subclause||"",relatedClauses:item.relatedClauses||"",fsscClause:"",fsscParagraph:"",status:"pending",evidence:""}})}))};db.audits.push(a);if(save()){refreshGlobalFilterOptions();refreshGlobalFilterCounts();activeAudit=a.id;activeSection=a.sections[0].id;toast("تم إنشاء المراجعة وحفظها محليًا.");go("audit")}};
function current(){return db.audits.find(a=>a.id===activeAudit)}
["#audit-filter-status","#audit-filter-reference","#audit-filter-verification"].forEach(sel=>{const el=$(sel);if(el&&!el.dataset.bound){el.dataset.bound="1";el.onchange=()=>renderAudit()}});const reset=$("#audit-filter-reset");if(reset&&!reset.dataset.bound){reset.dataset.bound="1";reset.onclick=()=>{["#audit-filter-status","#audit-filter-reference","#audit-filter-verification"].forEach(sel=>$(sel).value="");renderAudit()}};function renderAudit(){const a=current();$("#audit-empty").hidden=!!a;$("#audit-work").hidden=!a;if(!a){$("#audit-meta").textContent="لا توجد مراجعة محددة.";return}if(!auditMatchesGlobal(a)){$("#audit-work").hidden=true;$("#audit-empty").hidden=false;$("#audit-empty").textContent="المراجعة الحالية لا تطابق الفلاتر الموحدة. امسح بعض الفلاتر أو اختر مراجعة مطابقة من الرئيسية.";return}
 $("#audit-work").hidden=false;$("#audit-empty").hidden=true;
 renderFsscV7Index(a);
 $("#audit-meta").textContent=a.org+" • "+a.city+", "+a.country+" • "+a.industryLabel+" • "+a.standard+" • "+a.date+" • المنتجات: "+(a.products||[]).join("، ")+" • العمليات: "+(a.processes||[]).join("، ");const s=score(a);$("#audit-score").textContent=s.pct+"%";$("#score-caption").textContent=s.assessed+" من "+s.total+" بند مقيم (لا تشمل غير المنطبق)";$("#score-bar").style.width=s.pct+"%";$("#score-stats").innerHTML='<span>مطابق: '+s.yes+'</span><span>غير مطابق: '+s.no+'</span><span>غير منطبق: '+s.na+'</span><span>لم يفحص: '+s.pending+'</span>';if(globalFilters.section&&a.sections.some(x=>x.id===globalFilters.section))activeSection=globalFilters.section;else if(!a.sections.some(x=>x.id===activeSection))activeSection=a.sections[0]?.id;$("#section-tabs").innerHTML=a.sections.map(x=>'<button class="section-tab '+(x.id===activeSection?"active":"")+'" data-section="'+x.id+'">'+esc(x.name)+' ('+x.items.filter(q=>q.status!=="pending").length+'/'+x.items.length+')</button>').join("");$$("[data-section]").forEach(b=>b.onclick=()=>{activeSection=b.dataset.section;renderAudit()});const sec=a.sections.find(x=>x.id===activeSection);$("#question-list").innerHTML=sec?sec.items.filter(q=>{const st=$("#audit-filter-status")?.value||"",rf=$("#audit-filter-reference")?.value||"",vf=$("#audit-filter-verification")?.value||"";return(!st||q.status===st)&&(!globalFilters.status||q.status===globalFilters.status)&&(!globalFilters.section||sec.id===globalFilters.section)&&(!globalFilters.search||[q.question,q.clause,q.subclause,q.fsscClause,q.fsscParagraph,q.evidence].join(" ").toLocaleLowerCase("ar").includes(globalFilters.search.toLocaleLowerCase("ar")))&&(!rf||(q.referenceIds||a.referenceIds||[]).includes(rf))&&(!vf||(q.referenceVerification||"needs-review")===vf)}).map((q,i)=>'<article class="question"><div class="question-top"><div><h4>'+(i+1)+'. '+esc(q.question)+'</h4><small>المرجع الأساسي: '+esc(q.referenceStandard||a.standard)+' | '+esc(q.clause?formatClauseReference(q.clause,q.subclause):"رقم البند يحتاج تحققًا من النسخة المرجعية")+(q.fsscClause?' • FSSC 22000 V7 '+esc(formatClauseReference(q.fsscClause,q.fsscParagraph)): "")+'</small></div><select data-status="'+q.id+'"><option value="pending">لم يتم الفحص</option><option value="yes">مطابق</option><option value="no">غير مطابق</option><option value="na">لا ينطبق</option></select></div><div class="reference-grid"><input data-clause="'+q.id+'" placeholder="رقم البند الدقيق" value="'+esc(q.clause)+'"><input data-subclause="'+q.id+'" placeholder="البند الفرعي / مستوى أدق" value="'+esc(q.subclause)+'"><input data-related="'+q.id+'" placeholder="بنود تابعة / مراجع متداخلة" value="'+esc(q.relatedClauses)+'"></div><div class="fssc-question-reference" '+(a.standard==="FSSC 22000 V7"?"":"hidden")+'><label>اختيار بند FSSC V7 من المرجع الرسمي<select data-fssc-clause="'+q.id+'"><option value="">اختر بندًا مطابقًا للسؤال</option>'+fsscClauseSelectOptions(a,q.fsscClause||(q.referenceStandard==="FSSC 22000 V7"?q.clause:""))+'</select></label><label>الفقرة الفرعية<select data-fssc-paragraph="'+q.id+'">'+fsscParagraphOptions(a,q.fsscClause||(q.referenceStandard==="FSSC 22000 V7"?q.clause:""),q.fsscParagraph||(q.referenceStandard==="FSSC 22000 V7"?q.subclause:""))+'</select></label><small>الاختيار يثبت رقم البند/الفقرة من فهرس المخطط الرسمي؛ يظل على المدقق تأكيد انطباق المتطلب على السؤال والدليل.</small></div><input class="evidence" data-evidence="'+q.id+'" placeholder="الدليل الموضوعي: سجل/عينة/ملاحظة/مقابلة" value="'+esc(q.evidence)+'"></article>').join(""):"";$$("#question-list .question").forEach(card=>{const control=card.querySelector("[data-status]");const q=sec.items.find(x=>x.id===control?.dataset.status);if(!q)return;const refs=(q.referenceIds||a.referenceIds||[]).map(id=>window.FSCO_REFERENCE_LIBRARY?.standards.find(r=>r.id===id)).filter(Boolean);const box=document.createElement("div");box.className="reference-catalogue";box.innerHTML="<b>المراجع المنطبقة على النطاق:</b> "+refs.map(r=>"<span class=\"reference-chip\">"+esc(r.name)+"</span>").join(" ")+(q.referenceVerification==="verified"?"<small>رقم البند وعنوانه مطابقان لفهرس النسخة المرجعية؛ صياغة السؤال مساعدة وليست نصًا رسميًا.</small>":"<small>الإحالة الرقمية تحتاج تحققًا من النسخة المرجعية المضبوطة.</small>")+(a.standard==="FSSC 22000 V7"?"<small>عند وجود عدم مطابقة، اربطها بأدق فقرة من متطلبات FSSC V7 بعد التحقق من انطباقها.</small>":"");card.insertBefore(box,card.querySelector(".reference-grid"))});$$("[data-status]").forEach(el=>{const q=sec.items.find(x=>x.id===el.dataset.status);el.value=q.status;el.onchange=()=>{q.status=el.value;save();renderAudit()}});$$("[data-evidence]").forEach(el=>el.onchange=()=>{const q=sec.items.find(x=>x.id===el.dataset.evidence);q.evidence=el.value;save()});$$("[data-clause]").forEach(el=>el.onchange=()=>{const q=sec.items.find(x=>x.id===el.dataset.clause);q.clause=el.value.trim();q.referenceVerification="needs-review";save()});
$$("[data-fssc-clause]").forEach(el=>el.onchange=()=>{const q=sec.items.find(x=>x.id===el.dataset.fsscClause);if(!q)return;q.fsscClause=el.value;q.fsscParagraph="";const r=fsscClauseData(a).find(x=>x.id===q.fsscClause||(x.subclauses||[]).includes(q.fsscClause));q.relatedClauses=(r?.crossReferences||[]).join(" • ");q.referenceVerification=q.fsscClause?"verified":(q.clause?"verified":"needs-review");save();renderAudit()});
$$("[data-fssc-paragraph]").forEach(el=>el.onchange=()=>{const q=sec.items.find(x=>x.id===el.dataset.fsscParagraph);if(!q)return;q.fsscParagraph=el.value;const r=fsscClauseData(a).find(x=>x.id===q.fsscClause||(x.subclauses||[]).includes(q.fsscClause));q.relatedClauses=(r?.paragraphCrossReferences?.[el.value]||r?.paragraphCrossReferences?.[q.fsscClause]||r?.crossReferences||[]).join(" • ");q.referenceVerification=q.fsscClause?"verified":(q.clause?"verified":"needs-review");save();renderAudit()});
$$("[data-subclause]").forEach(el=>el.onchange=()=>{const q=sec.items.find(x=>x.id===el.dataset.subclause);q.subclause=el.value.trim();q.referenceVerification="needs-review";save()});$$("[data-related]").forEach(el=>el.onchange=()=>{const q=sec.items.find(x=>x.id===el.dataset.related);q.relatedClauses=el.value.trim();save()})}
function ncGateMessage(n,next){
 if(next==="مفتوحة")return "";
 const missing=[];
 if(!String(n.correction||"").trim())missing.push("الاحتواء / التصحيح الفوري");
 if(!String(n.root||"").trim())missing.push("تحليل السبب الجذري");
 if(!String(n.action||"").trim())missing.push("الإجراء التصحيحي");
 if(!String(n.owner||"").trim())missing.push("مسؤول التنفيذ");
 if(!String(n.due||"").trim())missing.push("موعد الاستحقاق");
 if(["بانتظار التحقق من الفاعلية","مغلقة بعد التحقق"].includes(next)&&!String(n.implementationEvidence||"").trim())missing.push("دليل تنفيذ الإجراء");
 if(next==="مغلقة بعد التحقق"){
  if(!String(n.effectiveness||"").trim())missing.push("دليل التحقق من الفاعلية");
  if(!String(n.verifier||"").trim())missing.push("اسم المتحقق من الفاعلية");
  if(String(n.verifier||"").trim().toLowerCase()===String(n.owner||"").trim().toLowerCase())missing.push("يجب أن يختلف المتحقق عن مسؤول التنفيذ");
 }
 return missing.length?"لا يمكن نقل الحالة إلى «"+next+"» قبل استكمال: "+missing.join("، ")+".":"";
}
function openNC(id){
 const n=db.ncs.find(x=>x.id===id);if(!n)return;
 $("#nc-edit-id").value=n.id;$("#nc-audit").value=n.auditId||"";$("#nc-audit").onchange();
 $("#nc-clause").value=n.clause||"";$("#nc-related").value=n.relatedClauses||"";
 $("#nc-question").value=n.questionId||"";$("#nc-description").value=n.description||"";
 $("#nc-grade").value=n.grade||"Minor";$("#nc-context").value=n.context||"internal";
 $("#nc-correction").value=n.correction||"";$("#nc-root").value=n.root||"";
 $("#nc-action").value=n.action||"";$("#nc-owner").value=n.owner||"";$("#nc-due").value=n.due||"";
 $("#nc-implementation").value=n.implementationEvidence||"";$("#nc-effectiveness").value=n.effectiveness||"";
 $("#nc-verifier").value=n.verifier||"";$("#nc-status").value=n.status||"مفتوحة";
 $("#nc-form-title").textContent="تعديل حالة عدم المطابقة";
 $("#nc-submit-btn").textContent="حفظ تحديث الحالة";
 $("#nc-cancel-edit").hidden=false;
 $("#nc-form").scrollIntoView({behavior:"smooth",block:"start"});
}
function resetNCEditor(){
 $("#nc-form").reset();$("#nc-edit-id").value="";
 $("#nc-form-title").textContent="تسجيل حالة عدم مطابقة جديدة";
 $("#nc-submit-btn").textContent="حفظ حالة عدم المطابقة";
 $("#nc-cancel-edit").hidden=true;deadlineHint();
}
function renderNC(){
 const sel=$("#nc-audit");
 sel.innerHTML=db.audits.map(a=>'<option value="'+a.id+'">'+esc(a.org)+' – '+esc(a.standard)+'</option>').join("")||'<option value="">لا توجد مراجعة</option>';
 const visibleNCs=db.ncs.filter(n=>ncMatchesGlobal(n));
 $("#nc-count").textContent=visibleNCs.length+" من "+db.ncs.length+" حالة";
 $("#nc-audit").onchange();
 $("#nc-list").innerHTML=visibleNCs.length?visibleNCs.slice().reverse().map(n=>{
  const history=Array.isArray(n.history)?n.history:[];
  return '<article class="nc-card"><div class="nc-card-head"><h4>'+esc(String(n.description||"").slice(0,110))+'</h4><span class="grade '+esc(n.grade||"Minor")+'">'+esc(n.grade||"غير مصنف")+'</span></div>'+
  '<p>المرجع: '+esc(n.clause||"غير محدد")+' • المسؤول: '+esc(n.owner||"غير محدد")+' • الاستحقاق: '+esc(n.due||"غير محدد")+'</p>'+
  '<p><b>المتطلبات المرتبطة:</b> '+esc(n.relatedClauses||"—")+'</p>'+
  '<p><b>الاحتواء:</b> '+esc(n.correction||"لم يسجل")+'</p><p><b>السبب:</b> '+esc(n.root||"لم يسجل")+'</p><p><b>الإجراء:</b> '+esc(n.action||"لم يسجل")+'</p>'+
  '<p><b>دليل التنفيذ:</b> '+esc(n.implementationEvidence||"لم يسجل")+'</p><p><b>التحقق من الفاعلية:</b> '+esc(n.effectiveness||"لم يسجل")+' • المتحقق: '+esc(n.verifier||"غير محدد")+'</p>'+
  '<p><b>الوثائق المقترحة:</b> '+esc((n.suggestions||[]).join("، ")||"راجع مكتبة الوثائق")+'</p>'+
  '<label class="muted">حالة المتابعة <select data-nc-status="'+n.id+'"><option>مفتوحة</option><option>قيد التنفيذ</option><option>بانتظار التحقق من الفاعلية</option><option>مغلقة بعد التحقق</option></select></label>'+
  (history.length?'<details class="nc-history"><summary>سجل التغييرات ('+history.length+')</summary>'+history.map(h=>'<p>'+esc(h.status||"تحديث")+' • '+esc(h.at?new Date(h.at).toLocaleString("ar-SA"):"وقت غير مسجل")+'</p>').join("")+'</details>':'<p class="muted">سجل انتقالات الحالة غير متاح لهذه الحالة القديمة.</p>')+
  '<div class="nc-card-actions"><button class="secondary" data-nc-edit="'+n.id+'">تعديل الأدلة والخطة</button><button class="secondary" data-nc-delete="'+n.id+'">حذف الحالة</button></div></article>'
 }).join(""):'<div class="empty-state">لا توجد حالات عدم مطابقة مسجلة.</div>';
 $$("[data-nc-status]").forEach(el=>{
  const n=db.ncs.find(x=>x.id===el.dataset.ncStatus);if(!n)return;
  el.value=n.status||"مفتوحة";
  el.onchange=()=>{
   const previous=n.status||"مفتوحة",next=el.value,reason=ncGateMessage(n,next);
   if(reason){el.value=previous;toast(reason);return}
   n.status=next;n.history=Array.isArray(n.history)?n.history:[];
   n.history.push({status:next,at:new Date().toISOString()});
   if(save()){renderNC();renderHome();toast("تم تحديث مرحلة الحالة وتسجيل الانتقال.")}
  };
 });
 $$("[data-nc-edit]").forEach(b=>b.onclick=()=>openNC(b.dataset.ncEdit));
 $$("[data-nc-delete]").forEach(b=>b.onclick=()=>{
  if(confirm("حذف الحالة نهائيًا من هذا الجهاز؟")){db.ncs=db.ncs.filter(n=>n.id!==b.dataset.ncDelete);save();renderNC();renderHome()}
 });
 deadlineHint();
}
function deadlineHint(){const g=$("#nc-grade").value,c=$("#nc-context").value;const box=$("#fssc-deadline");if(c!=="cert"){box.textContent="مراجعة داخلية: لا تنطبق مواعيد جهة التصديق تلقائيًا. حدد موعدًا داخليًا وفق مستوى الخطر، وحالة المنتج، والضوابط المؤقتة.";return}const m={Minor:"FSSC V7: على جهة التصديق مراجعة واعتماد خطة CAP وأدلة التصحيح خلال 28 يومًا تقويميًا من آخر يوم تدقيق. تنفيذ CA ضمن المدة المتفق عليها، ومراجعة الفاعلية بحد أقصى التدقيق التالي.",Major:"FSSC V7: إغلاق جهة التصديق خلال 28 يومًا تقويميًا من آخر يوم تدقيق، مع متابعة ميدانية (أو مراجعة مكتبية إذا كفت الأدلة)؛ وإذا تعذر الإغلاق تُعلّق الشهادة. الضوابط المؤقتة تُقدم وتُقبل خلال 28 يومًا عند الحاجة.",Critical:"FSSC V7: تعليق الشهادة خلال 3 أيام عمل للمنشأة المعتمدة؛ تقديم التحقيق والسبب والمخاطر وخطة CAP خلال 14 يومًا تقويميًا من آخر يوم تدقيق؛ متابعة ميدانية منفصلة خلال 6 أسابيع إلى 6 أشهر."};box.textContent=m[g]+" المواعيد خاصة بعملية التصديق ولا تمثل مهلة داخلية تلقائية."}
$("#nc-grade").onchange=deadlineHint;$("#nc-context").onchange=deadlineHint;
$("#nc-audit").onchange=()=>{const a=db.audits.find(x=>x.id===$("#nc-audit").value);const opts=a?a.sections.flatMap(s=>s.items.map(q=>({id:q.id,label:s.name+" – "+q.question,clause:q.clause,subclause:q.subclause,standard:q.referenceStandard,related:q.relatedClauses}))):[];$("#nc-question").innerHTML='<option value="">اختر بندًا من المراجعة (اختياري)</option>'+opts.map(q=>'<option value="'+esc(q.id)+'">'+esc(q.label.slice(0,150))+'</option>').join("")};
$("#nc-question").onchange=()=>{const a=db.audits.find(x=>x.id===$("#nc-audit").value),q=a?.sections.flatMap(s=>s.items).find(x=>x.id===$("#nc-question").value);if(q){$("#nc-clause").value=[q.referenceStandard||a.standard,q.clause,q.subclause].filter(Boolean).join(" – ");$("#nc-related").value=q.relatedClauses||""}};
$("#nc-form").onsubmit=e=>{
 e.preventDefault();
 const a=db.audits.find(x=>x.id===$("#nc-audit").value),desc=$("#nc-description").value.trim(),editId=$("#nc-edit-id").value;
 if(!desc){toast("أدخل وصف الحالة والدليل.");$("#nc-description").focus();return}
 const suggestions=db.docs.filter(d=>/CAPA|عدم المطابقة|مراقبة|تنظيف|تتبع|استلام|معدن|وثائق/i.test(d.title+" "+d.desc)).slice(0,5).map(d=>d.code+" – "+d.title);
 const now=new Date().toISOString(),status=$("#nc-status").value;
 const fields={auditId:a?.id||"",clause:$("#nc-clause").value.trim(),relatedClauses:$("#nc-related").value.trim(),questionId:$("#nc-question").value,description:desc,grade:$("#nc-grade").value,context:$("#nc-context").value,correction:$("#nc-correction").value.trim(),root:$("#nc-root").value.trim(),action:$("#nc-action").value.trim(),owner:$("#nc-owner").value.trim(),due:$("#nc-due").value,implementationEvidence:$("#nc-implementation").value.trim(),effectiveness:$("#nc-effectiveness").value.trim(),verifier:$("#nc-verifier").value.trim(),status,suggestions};
 if(editId){
  const existing=db.ncs.find(x=>x.id===editId);if(!existing){toast("الحالة المطلوبة غير موجودة.");return}
  const updated={...existing,...fields},reason=ncGateMessage(updated,status);
  if(reason){toast(reason);return}
  const previous=existing.status||"مفتوحة";
  Object.assign(existing,fields);
  existing.history=Array.isArray(existing.history)?existing.history:[];
  if(previous!==status)existing.history.push({status,at:now});
  existing.updatedAt=now;
  if(save()){resetNCEditor();renderNC();renderHome();toast("تم حفظ تحديث الأدلة والخطة.")}
 }else{
  const n={id:uid(),...fields,created:now,history:[{status,at:now}]};
  const reason=ncGateMessage(n,status);if(reason){toast(reason);return}
  db.ncs.push(n);
  if(save()){resetNCEditor();renderNC();renderHome();toast("تم حفظ حالة عدم المطابقة مع سجلها الأولي.")}
 }
};
$("#nc-cancel-edit").onclick=resetNCEditor;
function docContent(d){return d.content||{}}
function docPreviewHTML(d){
 const c=docContent(d),sections=[["الغرض",c.purpose||d.desc],["النطاق",c.scope],["المسؤوليات والصلاحيات",c.responsibilities],["خطوات التنفيذ",c.procedure],["المراقبة ومعايير القبول",c.monitoring],["السجلات والنماذج المرتبطة",c.records],["التحقق ومراجعة الفاعلية",c.verification]];
 return '<header class="doc-preview-title"><span>'+esc(d.type)+' • '+esc(d.code)+'</span><h2>'+esc(d.title)+'</h2><p>الإصدار '+esc(d.version||"0.1")+' • المراجعة '+esc(d.revision||1)+' • الحالة: '+esc(d.state||"مسودة")+'</p></header>'+sections.map(([name,value])=>'<section class="doc-preview-section"><h4>'+name+'</h4><p>'+esc(value||"لم يتم إدخال محتوى بعد.")+'</p></section>').join("")+'<footer class="doc-preview-footer"><span>المراجع / المعتمد: '+esc(d.approver||"غير محدد")+'</span><span>تاريخ الاعتماد: '+esc(d.approvalDate||"غير محدد")+'</span></footer><p class="doc-preview-disclaimer">نموذج محلي قابل للتخصيص؛ لا يصبح إجراءً معتمدًا إلا بعد المراجعة والاعتماد والتحقق وفق نظام المنشأة.</p>'
}
function docPlainText(d){
 const c=docContent(d);
 return [d.title,d.code+" | "+d.type+" | "+(d.version||"0.1")+" | "+(d.state||"مسودة"),"", "الغرض",c.purpose||d.desc,"النطاق",c.scope,"المسؤوليات والصلاحيات",c.responsibilities,"خطوات التنفيذ",c.procedure,"المراقبة ومعايير القبول",c.monitoring,"السجلات والنماذج المرتبطة",c.records,"التحقق ومراجعة الفاعلية",c.verification,"المراجع / المعتمد",d.approver,"تاريخ الاعتماد",d.approvalDate,"","نموذج محلي؛ يلزم مراجعته واعتماده قبل الاستخدام."].filter(x=>x!==undefined&&x!==null).join("\n");
}
function openDoc(id){
 const d=db.docs.find(x=>x.id===id);if(!d)return;
 activeDocId=id;const c=docContent(d);
 $("#doc-edit-id").value=d.id;$("#doc-edit-title").value=d.title||"";$("#doc-edit-code").value=d.code||"";
 $("#doc-edit-type").value=d.type||"SOP";$("#doc-edit-status").value=d.state||"مسودة";
 $("#doc-edit-purpose").value=c.purpose||d.desc||"";$("#doc-edit-scope").value=c.scope||"";
 $("#doc-edit-responsibilities").value=c.responsibilities||"";$("#doc-edit-procedure").value=c.procedure||"";
 $("#doc-edit-monitoring").value=c.monitoring||"";$("#doc-edit-records").value=c.records||"";
 $("#doc-edit-verification").value=c.verification||"";$("#doc-edit-approver").value=d.approver||"";
 $("#doc-edit-approval-date").value=d.approvalDate||"";
 $("#doc-editor-meta").textContent=(d.code||"بدون كود")+" • مراجعة "+(d.revision||1)+" • "+(d.state||"مسودة");
 $("#doc-preview").innerHTML=docPreviewHTML(d);$("#doc-workspace").hidden=false;
 $("#doc-workspace").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderDocs(){
 const q=$("#doc-search").value.toLowerCase(),f=$("#doc-filter").value;
 const arr=db.docs.filter(d=>(!f||d.type===f)&&(!q||(d.title+" "+d.code+" "+d.desc).toLowerCase().includes(q)));
 const globalSearch=globalFilters.search.toLocaleLowerCase("ar");
 const filteredDocs=arr.filter(d=>!globalSearch||(d.title+" "+d.code+" "+d.desc).toLocaleLowerCase("ar").includes(globalSearch));
 $("#doc-list").innerHTML=filteredDocs.map(d=>'<article class="doc-card"><span class="tag">'+esc(d.type)+' • مراجعة '+esc(d.revision||1)+'</span><h4>'+esc(d.title)+'</h4><p>'+esc(d.desc)+'</p><small class="muted">'+esc(d.code)+' • '+esc(d.state||"مسودة")+'</small><button class="secondary" data-doc="'+d.id+'">فتح محرر الوثيقة</button></article>').join("")||'<div class="empty-state">لا توجد وثائق مطابقة للبحث.</div>';
 $$("[data-doc]").forEach(b=>b.onclick=()=>openDoc(b.dataset.doc));
}
$("#doc-search").oninput=renderDocs;$("#doc-filter").onchange=renderDocs;
$("#doc-form").onsubmit=e=>{e.preventDefault();const d={id:uid(),code:$("#doc-code").value.trim(),type:$("#doc-type").value,title:$("#doc-title").value.trim(),desc:$("#doc-desc").value.trim(),version:"0.1",revision:1,state:"مسودة",content:{purpose:$("#doc-desc").value.trim()}};db.docs.push(d);if(save()){e.target.reset();renderDocs();renderHome();toast("أضيفت الوثيقة للمكتبة كمسودة.")}};
$("#doc-editor-form").onsubmit=e=>{
 e.preventDefault();const d=db.docs.find(x=>x.id===$("#doc-edit-id").value);if(!d)return;
 const state=$("#doc-edit-status").value,approver=$("#doc-edit-approver").value.trim(),approvalDate=$("#doc-edit-approval-date").value;
 if(state==="معتمد داخليًا"&&(!approver||!approvalDate||!$("#doc-edit-procedure").value.trim()||!$("#doc-edit-scope").value.trim())){toast("للاعتماد الداخلي أدخل النطاق وخطوات التنفيذ واسم المعتمد وتاريخ الاعتماد.");return}
 d.title=$("#doc-edit-title").value.trim();d.code=$("#doc-edit-code").value.trim();d.type=$("#doc-edit-type").value;d.state=state;
 d.content={purpose:$("#doc-edit-purpose").value.trim(),scope:$("#doc-edit-scope").value.trim(),responsibilities:$("#doc-edit-responsibilities").value.trim(),procedure:$("#doc-edit-procedure").value.trim(),monitoring:$("#doc-edit-monitoring").value.trim(),records:$("#doc-edit-records").value.trim(),verification:$("#doc-edit-verification").value.trim()};
 d.approver=approver;d.approvalDate=approvalDate;d.revision=(Number(d.revision)||1)+1;d.updatedAt=new Date().toISOString();
 if(save()){renderDocs();$("#doc-editor-meta").textContent=d.code+" • مراجعة "+d.revision+" • "+d.state;$("#doc-preview").innerHTML=docPreviewHTML(d);renderHome();toast("تم حفظ محتوى الوثيقة محليًا.")};
};
$("#doc-editor-form").addEventListener("input",()=>{const d=db.docs.find(x=>x.id===$("#doc-edit-id").value);if(!d)return;const draft={...d,title:$("#doc-edit-title").value,code:$("#doc-edit-code").value,type:$("#doc-edit-type").value,state:$("#doc-edit-status").value,approver:$("#doc-edit-approver").value,approvalDate:$("#doc-edit-approval-date").value,content:{purpose:$("#doc-edit-purpose").value,scope:$("#doc-edit-scope").value,responsibilities:$("#doc-edit-responsibilities").value,procedure:$("#doc-edit-procedure").value,monitoring:$("#doc-edit-monitoring").value,records:$("#doc-edit-records").value,verification:$("#doc-edit-verification").value}};$("#doc-preview").innerHTML=docPreviewHTML(draft)});
$("#doc-close").onclick=()=>{$("#doc-workspace").hidden=true;activeDocId=null};
$("#doc-print").onclick=()=>{document.body.classList.add("print-doc");window.print();window.onafterprint=()=>document.body.classList.remove("print-doc")};
$("#doc-export").onclick=()=>{const d=db.docs.find(x=>x.id===activeDocId);if(d)download((d.code||"document")+".txt",docPlainText(d),"text/plain;charset=utf-8")};

function reportHTML(){const a=current();if(!a)return "<p>لا توجد مراجعة محددة.</p>";const s=score(a);return '<h2>تقرير مراجعة – '+esc(a.org)+'</h2><p>مقدم الطلب: '+esc(a.contactName||'')+' | '+esc(a.city||'')+', '+esc(a.country||'')+' | '+esc(a.industryLabel)+' | '+esc(a.standard)+' | '+esc(a.date)+'</p><p>المنتجات: '+esc((a.products||[]).join('، '))+'</p><p>العمليات: '+esc((a.processes||[]).join('، '))+'</p><h3>نسبة المطابقة بين البنود المقيمة: '+s.pct+'% (م '+s.yes+' من '+s.assessed+')</h3><p>مطابق '+s.yes+' | غير مطابق '+s.no+' | لا ينطبق '+s.na+' | لم يفحص '+s.pending+'</p><p>هذه النسبة مؤشر داخلي للبنود المقيمة فقط، ولا تمثل قرار اجتياز أو شهادة مطابقة.</p>'+a.sections.map(sec=>'<h3>'+esc(sec.name)+'</h3><table><thead><tr><th>السؤال / المتطلب</th><th>المرجع</th><th>النتيجة</th><th>الأدلة الموضوعية</th></tr></thead><tbody>'+sec.items.map(q=>'<tr><td>'+esc(q.question)+'</td><td>'+esc(q.referenceStandard||a.standard)+' – '+esc(q.clause||"غير محدد")+(q.subclause?"."+esc(q.subclause):"")+(q.relatedClauses?"<br>متطلبات مرتبطة: "+esc(q.relatedClauses):"")+'</td><td>'+({yes:"مطابق",no:"غير مطابق",na:"لا ينطبق",pending:"لم يفحص"}[q.status])+'</td><td>'+esc(q.evidence||"لم يسجل")+'</td></tr>').join("")+'</tbody></table>').join("")+'<h3>سجل عدم المطابقة</h3><table><thead><tr><th>المرجع الأكثر تحديدًا</th><th>البنود المرتبطة</th><th>الوصف والدليل</th><th>التصنيف</th><th>الحالة</th></tr></thead><tbody>'+db.ncs.filter(n=>n.auditId===a.id).map(n=>'<tr><td>'+esc(n.clause)+'</td><td>'+esc(n.relatedClauses||"—")+'</td><td>'+esc(n.description)+'</td><td>'+esc(n.grade)+'</td><td>'+esc(n.status)+'</td></tr>').join("")+'</tbody></table><p><small>تقييم داخلي استرشادي؛ لا يمثل قرار جهة تصديق ولا شهادة مطابقة. يجب التحقق من كل إحالة معيارية مع النسخة المعتمدة.</small></p>'}
function renderReport(){$("#report-preview").innerHTML=reportHTML()}
$("#print-report").onclick=()=>{renderReport();window.print()};
function download(name,data,type){const blob=new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function updateBackupState(){
 const el=$("#backup-status");if(!el)return;
 try{const value=localStorage.getItem(BACKUP_KEY);el.textContent=value?"آخر نسخة احتياطية محلية: "+new Date(value).toLocaleString("ar-SA"):"لم يتم إنشاء نسخة احتياطية بعد."}catch{el.textContent="حالة النسخ الاحتياطي غير متاحة."}
}
function backup(){
 const now=new Date();
 download("food-safety-consulting-backup-"+now.toISOString().slice(0,10)+".json",JSON.stringify(db,null,2),"application/json");
 try{localStorage.setItem(BACKUP_KEY,now.toISOString())}catch{}
 updateBackupState();toast("تم تجهيز ملف النسخة الاحتياطية للتنزيل.");
}
$("#backup-btn").onclick=backup;$("#export-json").onclick=backup;
$("#import-json").onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  const x=JSON.parse(await file.text());
  if(!Array.isArray(x.audits)||!Array.isArray(x.ncs)||!Array.isArray(x.docs))throw Error("invalid");
  pendingImport=x;
  $("#import-summary").textContent="تحتوي النسخة على "+x.audits.length+" مراجعة، و"+x.ncs.length+" حالة عدم مطابقة، و"+x.docs.length+" وثيقة. راجع الملف قبل استبدال بيانات هذا الجهاز.";
  $("#import-preview").hidden=false;
 }catch{pendingImport=null;$("#import-preview").hidden=true;toast("ملف النسخة الاحتياطية غير صالح.")}
 e.target.value="";
};
$("#confirm-import").onclick=()=>{
 if(!pendingImport)return;
 db=normalizeDB(pendingImport);pendingImport=null;
 refreshGlobalFilterOptions();refreshGlobalFilterCounts();
 if(save()){activeAudit=null;$("#import-preview").hidden=true;renderHome();renderDocs();renderNC();renderReport();updateBackupState();toast("تم استيراد النسخة الاحتياطية.")}
};
$("#cancel-import").onclick=()=>{pendingImport=null;$("#import-preview").hidden=true};

initGlobalFilters();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
window.addEventListener("online",()=>$("#offline-state").textContent="متصل");window.addEventListener("offline",()=>$("#offline-state").textContent="أوفلاين");
const factoryNotes={receive:"الاستلام: مثال للتحقق من حالة المركبة، سلامة العبوات، درجات الحرارة عند انطباقها، ومطابقة بيانات المورد والمستندات. تُحدد الحدود وفق مواصفة المنتج وخطة المنشأة.",process:"المعالجة: مثال لمراجعة تدفق المنتج، التحكم في الزمن والحرارة، الفصل ومنع التلوث التبادلي. لا تُعد هذه القيم حدودًا حرجة معتمدة.",pack:"التعبئة: مثال للتحقق من سلامة مواد التعبئة، صحة الملصق والترميز، إدارة مسببات الحساسية، وكفاءة كشف الأجسام الغريبة عند انطباقه."};
$$("[data-factory-zone]").forEach(btn=>btn.addEventListener("click",()=>{const tip=$("#factory-tip");const active=btn.getAttribute("aria-pressed")==="true";$$("[data-factory-zone]").forEach(x=>x.setAttribute("aria-pressed","false"));if(active){tip.hidden=true;tip.textContent="";return;}btn.setAttribute("aria-pressed","true");tip.textContent=factoryNotes[btn.dataset.factoryZone]||"ملاحظة توضيحية.";tip.hidden=false;}));
let validationErrorId=0;
function clearFieldError(field){
 if(!field||!field.validity||!field.validity.valid)return;
 field.removeAttribute("aria-invalid");
 const described=(field.getAttribute("aria-describedby")||"").split(/\s+/).filter(Boolean);
 const error=field.parentElement?.querySelector(".field-error");
 if(error){const id=error.id;error.remove();field.setAttribute("aria-describedby",described.filter(x=>x!==id).join(" "))}
}
document.addEventListener("invalid",e=>{
 const field=e.target;if(!field||!field.validity)return;
 field.setAttribute("aria-invalid","true");
 const wrap=field.closest("label")||field.parentElement;
 let error=wrap?.querySelector(".field-error");
 if(!error){error=document.createElement("small");error.className="field-error";error.id="field-error-"+(++validationErrorId);wrap?.appendChild(error)}
 error.textContent=field.validity.valueMissing?"هذا الحقل مطلوب.":field.validity.typeMismatch?"أدخل قيمة بصيغة صحيحة.":"راجع قيمة الحقل.";
 const current=(field.getAttribute("aria-describedby")||"").split(/\s+/).filter(Boolean);
 if(!current.includes(error.id))field.setAttribute("aria-describedby",[...current,error.id].join(" "));
},true);
document.addEventListener("input",e=>{if(e.target.matches("input,textarea,select"))clearFieldError(e.target)});
document.addEventListener("change",e=>{if(e.target.matches("input,textarea,select"))clearFieldError(e.target)});
document.addEventListener("input",e=>{if(e.target.closest("form")){unsavedChanges=true;updateSaveState()}});
window.addEventListener("beforeunload",e=>{if(unsavedChanges){e.preventDefault();e.returnValue=""}});
updateSaveState();updateBackupState();
renderHome();renderDocs();renderNC();deadlineHint();
})();