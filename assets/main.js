(() => {
const translations = {
en:{
"خانه":"Home","محصولات":"Products","گالری تصاویر":"Gallery","درباره ما":"About us","تماس با ما":"Contact",
"سپاهان فلز پامیر":"Sepahan Felez Pamir","صنعت، دقت، اعتماد":"Industry · Precision · Trust",
"تولید تخصصی یراق‌آلات فلزی":"Door hinge manufacturing","اتصالِ مطمئن،":"Reliable connections,","کیفیت ماندگار":"lasting quality","سپاهان فلز پامیر؛ تولیدکننده لولای درب با تمرکز بر کیفیت ساخت، استحکام و عملکرد مطمئن.":"Sepahan Felez Pamir — a door hinge manufacturer focused on quality and reliable performance.",
"مشاهده محصولات":"Explore products","درخواست مشاوره":"Request a consultation","مهندسی‌شده برای عملکردی دقیق و ماندگار":"Engineered for precise, lasting performance",
"جزئیات کوچک،":"Small details","تفاوت‌های بزرگ می‌سازند.":"make a big difference.","در تولید لولای درب، کیفیت در جزئیات ساخت، استحکام قطعات و عملکرد روان محصول دیده می‌شود. تمرکز فعلی سپاهان فلز پامیر بر تولید لولای درب است.":"In door hinge manufacturing, quality is reflected in construction details, component strength and reliable operation. Sepahan Felez Pamir currently focuses on producing door hinges.",
"بیشتر درباره ما":"More about us","محصولات ما":"Our products","راهکارهایی برای هر اتصال":"Solutions for every connection","همه محصولات":"All products","انواع لولا":"Hinges","اتصالات شیشه‌ای":"Glass fittings","یراق‌آلات فلزی":"Metal hardware","مشاهده جزئیات":"View details",
"چرا سپاهان فلز پامیر؟":"Why Sepahan Felez Pamir?","کیفیتی که":"Quality you can","می‌توان به آن تکیه کرد.":"count on.","انتخاب متریال مناسب، توجه به جزئیات ساخت و پایبندی به کیفیت، اصولی هستند که در مسیر ارائه محصولات قابل اعتماد دنبال می‌کنیم.":"Careful material selection, attention to manufacturing details and a commitment to quality guide our work.",
"آشنایی با مجموعه":"Discover our company","برای پروژه بعدی آماده‌ایم":"Ready for your next project","به دنبال یراق‌آلات مطمئن هستید؟":"Looking for dependable hardware?","با ما در ارتباط باشید":"Get in touch",
"تولیدکننده لولای درب":"Door hinge manufacturer","© تمامی حقوق برای سپاهان فلز پامیر محفوظ است.":"© All rights reserved by Sepahan Felez Pamir.","طراحی مدرن | کیفیت ماندگار":"Modern design | Lasting quality",
"ترکیبی از استحکام، ظرافت و عملکرد دقیق":"A balance of strength, elegance and precision","برای دریافت مشخصات فنی، تنوع مدل‌ها و استعلام قیمت هر محصول با واحد فروش تماس بگیرید.":"Contact our sales team for technical specifications, available models and quotations.",
"راهکارهای اتصال برای کاربردهای متنوع ساختمانی و صنعتی. مشخصات و مدل‌ها بر اساس نیاز پروژه قابل بررسی است.":"Connection solutions for a range of construction and industrial applications. Models can be reviewed to suit your project.",
"یراق و اتصالات مورد استفاده در سازه‌ها و درب‌های شیشه‌ای با تمرکز بر زیبایی و عملکرد.":"Hardware and fittings for glass structures and doors, designed with appearance and function in mind.",
"قطعات و ملزومات فلزی برای تکمیل اتصالات و کاربردهای گوناگون.":"Metal components and accessories for a variety of applications.",
"محصولات سفارشی":"Custom products","برای بررسی سفارش‌های خاص و نیازهای اختصاصی پروژه با ما در ارتباط باشید.":"Contact us to discuss custom orders and project-specific requirements.",
"برای انتخاب محصول مناسب راهنمایی می‌خواهید؟":"Need help choosing the right product?","مشاوره و استعلام":"Consultation & quotation","تماس با ما ←":"Contact us ←",
"نگاهی به دنیای اتصالات، فلز و طراحی":"A closer look at fittings, metal and design","تصاویر این نسخه برای نمایش اولیه و الهام بصری استفاده شده‌اند. برای نسخه نهایی بهتر است عکس واقعی محصولات و تولیدات شرکت جایگزین شوند.":"Images shown are illustrative. We recommend replacing them with authentic product and factory photography for the final website.",
"نگاهی دقیق به کیفیت و جزئیات":"A close look at quality and detail","ساختن اعتماد، با توجه به جزئیات":"Building trust through attention to detail",
"سپاهان فلز پامیر در حال حاضر بر تولید لولای درب تمرکز دارد. هدف مجموعه، ارائه محصولی کاربردی و قابل اعتماد با توجه به کیفیت ساخت و نیاز مشتریان است.":"Sepahan Felez Pamir currently focuses on manufacturing door hinges, with an emphasis on dependable products, manufacturing quality and customer needs.",
"ما باور داریم لولای درب باید در کنار ساخت دقیق، عملکردی مطمئن و دوام مناسب داشته باشد.":"We believe a door hinge should combine precise construction, reliable operation and durability.",
"هویت مجموعه":"Our identity","همراه پروژه‌های شما هستیم.":"We are here for your projects.",
"برای دریافت مشاوره، اطلاعات محصولات و همکاری با ما در ارتباط باشید.":"Contact us for advice, product information and business enquiries.",
"در کنار شما هستیم":"Here to help","بیایید درباره نیاز پروژه شما صحبت کنیم.":"Let's discuss your project needs.",
"از طریق راه‌های ارتباطی شرکت با ما تماس بگیرید یا فرم روبه‌رو را تکمیل کنید. اطلاعات تماس دقیق پس از دریافت از مجموعه در این بخش قرار می‌گیرد.":"Reach us through the company contact details or complete the form. Verified contact information will be added here once provided.",
"اطلاعات ارتباطی":"Contact information","تلفن:":"Phone:","در انتظار ثبت شماره شرکت":"Company phone number to be added","نشانی:":"Address:","در انتظار ثبت آدرس شرکت":"Company address to be added","ایمیل:":"Email:","در انتظار ثبت ایمیل شرکت":"Company email to be added",
"ارسال پیام":"Send a message","نام و نام خانوادگی":"Full name","شماره تماس":"Phone number","موضوع پیام":"Subject","پیام شما":"Your message","ثبت پیام ←":"Submit message ←",
"نام شما":"Your name","موضوع درخواست":"Enquiry subject","توضیحات خود را بنویسید":"Write your message","این فرم در نسخه نمایشی است و هنوز به ایمیل یا سامانه دریافت پیام متصل نشده است.":"This is a demo form and is not yet connected to an email or message-handling service.",
"از پیام شما سپاسگزاریم. برای ارسال واقعی فرم، اتصال به ایمیل یا سامانه پیام‌رسان لازم است.":"Thank you for your message. A mail or messaging integration is required to send it.",
"قطعات فلزی دقیق برای اتصالات مطمئن":"Precision metal components for reliable connections",
"لولای درب":"Door hinge",
"این تصویر، محصول تولیدی سپاهان فلز پامیر را نشان می‌دهد: لولای درب فلزی با ظاهر نقره‌ای. تصویر شامل ۱۲ عدد از محصول است.":"This image shows a product manufactured by Sepahan Felez Pamir: a silver-finish metal door hinge. The image contains 12 pieces.",
"نوع محصول: لولای درب":"Product type: Door hinge",
"ظاهر: فلزی با رنگ نقره‌ای":"Appearance: Silver-finish metal",
"تعداد در تصویر: ۱۲ عدد":"Quantity shown: 12 pieces",
"ابعاد، جنس آلیاژ، ظرفیت تحمل بار، نوع پوشش و بسته‌بندی هنوز تأیید نشده‌اند. برای دریافت مشخصات فنی و قیمت، با واحد فروش تماس بگیرید.":"Dimensions, alloy, load capacity, coating and packaging have not yet been confirmed. Contact sales for verified specifications and pricing.",
"درخواست مشخصات و قیمت ←":"Request specifications & pricing ←",
"برای مشاهده مدل‌ها و دریافت اطلاعات فنی اتصالات شیشه‌ای، با واحد فروش در ارتباط باشید.":"Contact our sales team for available glass fitting models and technical information.",
"برای اطلاع از تنوع قطعات و ملزومات فلزی قابل ارائه، درخواست خود را برای ما ارسال کنید.":"Send us an enquiry to learn about available metal components and accessories.",
"برای دریافت کاتالوگ و استعلام قیمت با ما در ارتباط باشید.":"Contact us for a catalogue and quotation.",
"گالری محصولات":"Product gallery","نمای نزدیک از محصولات سپاهان فلز پامیر":"A closer look at Sepahan Felez Pamir products",
"مجموعه ۱۲ عددی لولای استوانه‌ای فلزی":"Set of 12 cylindrical metal hinges",
"این گالری با تصویر محصول ارسالی شما آغاز شده است. تصاویر بیشتر از محصولات و خط تولید را می‌توان در همین بخش اضافه کرد.":"This gallery starts with the product image you supplied. More product and factory images can be added here."

},
ar:{
"خانه":"الرئيسية","محصولات":"المنتجات","گالری تصاویر":"معرض الصور","درباره ما":"من نحن","تماس با ما":"اتصل بنا",
"سپاهان فلز پامیر":"سباهان فلز بامير","صنعت، دقت، اعتماد":"الصناعة · الدقة · الثقة",
"تولید تخصصی یراق‌آلات فلزی":"تصنيع متخصص للمستلزمات المعدنية","اتصالِ مطمئن،":"وصلات موثوقة،","کیفیت ماندگار":"جودة تدوم","سپاهان فلز پامیر؛ همراه حرفه‌ای شما در انتخاب لولا و اتصالات شیشه‌ای باکیفیت و بادوام.":"سباهان فلز بامير شريككم الموثوق لاختيار المفصلات ووصلات الزجاج عالية الجودة والمتينة.",
"مشاهده محصولات":"استكشف المنتجات","درخواست مشاوره":"اطلب استشارة","مهندسی‌شده برای عملکردی دقیق و ماندگار":"مصممة لأداء دقيق وطويل الأمد",
"جزئیات کوچک،":"تفاصيل صغيرة،","تفاوت‌های بزرگ می‌سازند.":"تصنع فروقاً كبيرة.","در صنعت یراق‌آلات، کیفیت واقعی در جزئیات دیده می‌شود. ما با تمرکز بر تولید و عرضه لولا و اتصالات فلزی، به دنبال ارائه محصولاتی هستیم که زیبایی، استحکام و کارایی را در کنار هم قرار دهند.":"في صناعة المستلزمات المعدنية، تظهر الجودة الحقيقية في التفاصيل. نركز على المفصلات والوصلات المعدنية التي تجمع بين الجمال والمتانة والأداء.",
"بیشتر درباره ما":"المزيد عنا","محصولات ما":"منتجاتنا","راهکارهایی برای هر اتصال":"حلول لكل وصلة","همه محصولات":"كل المنتجات","انواع لولا":"المفصلات","اتصالات شیشه‌ای":"وصلات الزجاج","یراق‌آلات فلزی":"مستلزمات معدنية","مشاهده جزئیات":"عرض التفاصيل",
"چرا سپاهان فلز پامیر؟":"لماذا سباهان فلز بامير؟","کیفیتی که":"جودة يمكنكم","می‌توان به آن تکیه کرد.":"الاعتماد عليها.","انتخاب متریال مناسب، توجه به جزئیات ساخت و پایبندی به کیفیت، اصولی هستند که در مسیر ارائه محصولات قابل اعتماد دنبال می‌کنیم.":"اختيار المواد المناسبة والاهتمام بتفاصيل التصنيع والالتزام بالجودة هي مبادئنا لتقديم منتجات موثوقة.",
"آشنایی با مجموعه":"تعرف على شركتنا","برای پروژه بعدی آماده‌ایم":"جاهزون لمشروعكم القادم","به دنبال یراق‌آلات مطمئن هستید؟":"هل تبحثون عن مستلزمات موثوقة؟","با ما در ارتباط باشید":"تواصلوا معنا",
"تولید و عرضه لولا و اتصالات شیشه‌ای":"تصنيع وتوريد المفصلات ووصلات الزجاج","© تمامی حقوق برای سپاهان فلز پامیر محفوظ است.":"© جميع الحقوق محفوظة لسباهان فلز بامير.","طراحی مدرن | کیفیت ماندگار":"تصميم عصري | جودة دائمة",
"ترکیبی از استحکام، ظرافت و عملکرد دقیق":"مزيج من المتانة والأناقة والأداء الدقيق","برای دریافت مشخصات فنی، تنوع مدل‌ها و استعلام قیمت هر محصول با واحد فروش تماس بگیرید.":"يرجى التواصل مع قسم المبيعات للحصول على المواصفات الفنية والموديلات والأسعار.",
"راهکارهای اتصال برای کاربردهای متنوع ساختمانی و صنعتی. مشخصات و مدل‌ها بر اساس نیاز پروژه قابل بررسی است.":"حلول وصل لمجموعة متنوعة من التطبيقات الإنشائية والصناعية. يمكن مراجعة الموديلات وفق احتياجات المشروع.",
"یراق و اتصالات مورد استفاده در سازه‌ها و درب‌های شیشه‌ای با تمرکز بر زیبایی و عملکرد.":"مستلزمات ووصلات للهياكل والأبواب الزجاجية مع التركيز على المظهر والأداء.",
"قطعات و ملزومات فلزی برای تکمیل اتصالات و کاربردهای گوناگون.":"مكونات وإكسسوارات معدنية لمختلف الاستخدامات.",
"محصولات سفارشی":"منتجات حسب الطلب","برای بررسی سفارش‌های خاص و نیازهای اختصاصی پروژه با ما در ارتباط باشید.":"تواصلوا معنا لمناقشة الطلبات الخاصة واحتياجات مشاريعكم.",
"برای انتخاب محصول مناسب راهنمایی می‌خواهید؟":"هل تحتاجون إلى مساعدة في اختيار المنتج المناسب؟","مشاوره و استعلام":"استشارة وطلب عرض سعر","تماس با ما ←":"اتصل بنا ←",
"نگاهی به دنیای اتصالات، فلز و طراحی":"نظرة على عالم الوصلات والمعادن والتصميم","تصاویر این نسخه برای نمایش اولیه و الهام بصری استفاده شده‌اند. برای نسخه نهایی بهتر است عکس واقعی محصولات و تولیدات شرکت جایگزین شوند.":"الصور المعروضة توضيحية. يُنصح باستبدالها بصور حقيقية للمنتجات والمصنع في النسخة النهائية.",
"نگاهی دقیق به کیفیت و جزئیات":"نظرة دقيقة على الجودة والتفاصيل","ساختن اعتماد، با توجه به جزئیات":"نبني الثقة بالاهتمام بالتفاصيل",
"سپاهان فلز پامیر با تمرکز بر حوزه لولا، یراق‌آلات و اتصالات شیشه‌ای، در مسیر ارائه محصولات کاربردی و قابل اعتماد فعالیت می‌کند. هدف ما همراهی با مشتریان و فعالان صنعت ساختمان از طریق پاسخ‌گویی مناسب و توجه به کیفیت محصول است.":"تركز شركة سباهان فلز بامير حالياً على تصنيع مفصلات الأبواب، مع الاهتمام بجودة التصنيع واحتياجات العملاء.",
"ما باور داریم یک اتصال خوب باید در کنار ظاهر مناسب، عملکردی مطمئن و دوام قابل قبول داشته باشد.":"نؤمن بأن مفصلة الباب يجب أن تجمع بين دقة التصنيع والأداء الموثوق والمتانة.",
"هویت مجموعه":"هويتنا","همراه پروژه‌های شما هستیم.":"نرافق مشاريعكم.",
"برای دریافت مشاوره، اطلاعات محصولات و همکاری با ما در ارتباط باشید.":"تواصلوا معنا للاستشارات ومعلومات المنتجات والتعاون.",
"در کنار شما هستیم":"نحن إلى جانبكم","بیایید درباره نیاز پروژه شما صحبت کنیم.":"دعونا نتحدث عن احتياجات مشروعكم.",
"از طریق راه‌های ارتباطی شرکت با ما تماس بگیرید یا فرم روبه‌رو را تکمیل کنید. اطلاعات تماس دقیق پس از دریافت از مجموعه در این بخش قرار می‌گیرد.":"تواصلوا معنا عبر بيانات الشركة أو املؤوا النموذج. ستضاف بيانات الاتصال المؤكدة بعد استلامها من الشركة.",
"اطلاعات ارتباطی":"معلومات الاتصال","تلفن:":"الهاتف:","در انتظار ثبت شماره شرکت":"سيضاف رقم الشركة","نشانی:":"العنوان:","در انتظار ثبت آدرس شرکت":"سيضاف عنوان الشركة","ایمیل:":"البريد الإلكتروني:","در انتظار ثبت ایمیل شرکت":"سيضاف بريد الشركة",
"ارسال پیام":"إرسال رسالة","نام و نام خانوادگی":"الاسم الكامل","شماره تماس":"رقم الهاتف","موضوع پیام":"الموضوع","پیام شما":"رسالتكم","ثبت پیام ←":"إرسال الرسالة ←",
"نام شما":"اسمكم","موضوع درخواست":"موضوع الطلب","توضیحات خود را بنویسید":"اكتبوا رسالتكم","این فرم در نسخه نمایشی است و هنوز به ایمیل یا سامانه دریافت پیام متصل نشده است.":"هذا نموذج تجريبي ولم يتم ربطه بالبريد الإلكتروني أو نظام استقبال الرسائل بعد.",
"از پیام شما سپاسگزاریم. برای ارسال واقعی فرم، اتصال به ایمیل یا سامانه پیام‌رسان لازم است.":"شكراً لرسالتكم. يلزم ربط النموذج بالبريد الإلكتروني أو نظام مراسلة لإرسالها فعلياً.",
"قطعات فلزی دقیق برای اتصالات مطمئن":"مكونات معدنية دقيقة لوصلات موثوقة",
"لولای استوانه‌ای فلزی":"مفصلة باب معدنية",
"تصویر محصول ارائه‌شده از سوی مجموعه؛ لولاهای استوانه‌ای با بدنه فلزی و پرداخت نقره‌ای. این تصویر، مجموعه‌ای ۱۲ عددی را نشان می‌دهد.":"صورة المنتج المقدمة من الشركة: مفصلات أسطوانية بهيكل معدني ولمسة فضية. تعرض الصورة مجموعة من 12 قطعة.",
"نوع محصول: لولای استوانه‌ای":"نوع المنتج: مفصلة باب",
"ظاهر: فلزی با رنگ نقره‌ای":"المظهر: معدن بلمسة فضية",
"تعداد در تصویر: ۱۲ عدد":"العدد الظاهر: 12 قطعة",
"ابعاد، جنس آلیاژ، ظرفیت تحمل بار، نوع پوشش و بسته‌بندی هنوز تأیید نشده‌اند. برای دریافت مشخصات فنی و قیمت، با واحد فروش تماس بگیرید.":"لم يتم تأكيد الأبعاد أو نوع السبيكة أو قدرة التحمل أو الطلاء أو التغليف بعد. يرجى التواصل مع المبيعات للحصول على المواصفات والأسعار المؤكدة.",
"درخواست مشخصات و قیمت ←":"طلب المواصفات والأسعار ←",
"برای مشاهده مدل‌ها و دریافت اطلاعات فنی اتصالات شیشه‌ای، با واحد فروش در ارتباط باشید.":"تواصلوا مع قسم المبيعات لمعرفة موديلات وصلات الزجاج والمعلومات الفنية.",
"برای اطلاع از تنوع قطعات و ملزومات فلزی قابل ارائه، درخواست خود را برای ما ارسال کنید.":"أرسلوا استفساركم للتعرف على المكونات والإكسسوارات المعدنية المتاحة.",
"برای دریافت کاتالوگ و استعلام قیمت با ما در ارتباط باشید.":"تواصلوا معنا للحصول على الكتالوج وعرض الأسعار.",
"گالری محصولات":"معرض المنتجات","نمای نزدیک از محصولات سپاهان فلز پامیر":"نظرة عن قرب على منتجات سباهان فلز بامير",
"مجموعه ۱۲ عددی لولای استوانه‌ای فلزی":"مجموعة من 12 مفصلة معدنية أسطوانية",
"این گالری با تصویر محصول ارسالی شما آغاز شده است. تصاویر بیشتر از محصولات و خط تولید را می‌توان در همین بخش اضافه کرد.":"يبدأ هذا المعرض بصورة المنتج التي أرسلتموها. يمكن إضافة المزيد من صور المنتجات وخط الإنتاج هنا."

}
};
const labels={fa:{title:"زبان خود را انتخاب کنید",sub:"برای ادامه، زبان موردنظر را انتخاب کنید",fa:"فارسی / دری",en:"English",ar:"العربية",continue:"ادامه به سایت"},en:{title:"Choose your language",sub:"Select your preferred language to continue",fa:"فارسی / دری",en:"English",ar:"العربية",continue:"Continue to website"},ar:{title:"اختر لغتك",sub:"اختر اللغة المفضلة للمتابعة",fa:"فارسی / دری",en:"English",ar:"العربية",continue:"متابعة إلى الموقع"}};
const langNames={fa:"فارسی / دری",en:"English",ar:"العربية"};
function setLanguage(lang){if(!["fa","en","ar"].includes(lang))lang="fa";localStorage.setItem("sfp-language",lang);document.documentElement.lang=lang==="fa"?"fa":lang;document.documentElement.dir=lang==="en"?"ltr":"rtl";const dict=translations[lang]||{};document.querySelectorAll("body *").forEach(el=>{if(el.children.length===0&&el.textContent.trim()){if(!el.dataset.sourceText)el.dataset.sourceText=el.textContent.trim();const original=el.dataset.sourceText;el.textContent=dict[original]||original;}});document.querySelectorAll("[placeholder]").forEach(el=>{if(!el.dataset.sourcePlaceholder)el.dataset.sourcePlaceholder=el.placeholder;el.placeholder=dict[el.dataset.sourcePlaceholder]||el.dataset.sourcePlaceholder;});document.querySelectorAll("img[alt]").forEach(el=>{if(!el.dataset.sourceAlt)el.dataset.sourceAlt=el.alt;el.alt=dict[el.dataset.sourceAlt]||el.dataset.sourceAlt;});const page=location.pathname.split("/").pop()||"index.html";const pageTitles={ "index.html":{fa:"سپاهان فلز پامیر | تولیدکننده لولای درب",en:"Sepahan Felez Pamir | Door Hinge Manufacturer",ar:"سباهان فلز بامير | مصنع مفصلات الأبواب"},"products.html":{fa:"محصولات | سپاهان فلز پامیر",en:"Products | Sepahan Felez Pamir",ar:"المنتجات | سباهان فلز بامير"},"gallery.html":{fa:"گالری تصاویر | سپاهان فلز پامیر",en:"Gallery | Sepahan Felez Pamir",ar:"معرض الصور | سباهان فلز بامير"},"about.html":{fa:"درباره ما | سپاهان فلز پامیر",en:"About | Sepahan Felez Pamir",ar:"من نحن | سباهان فلز بامير"},"contact.html":{fa:"تماس با ما | سپاهان فلز پامیر",en:"Contact | Sepahan Felez Pamir",ar:"اتصل بنا | سباهان فلز بامير"}};document.title=pageTitles[page]?.[lang]||"Sepahan Felez Pamir";document.body.classList.toggle("lang-en",lang==="en");document.body.classList.toggle("lang-ar",lang==="ar");document.querySelectorAll(".language-current").forEach(el=>el.textContent=lang.toUpperCase());document.querySelectorAll(".language-menu button").forEach(b=>b.classList.toggle("selected",b.dataset.lang===lang));}
function openPicker(force=false){if(!force&&localStorage.getItem("sfp-language"))return;const overlay=document.createElement("div");overlay.className="language-overlay";overlay.innerHTML='<section class="language-glass" role="dialog" aria-modal="true" aria-labelledby="language-title"><div class="language-emblem"><span class="emblem-blue"></span><span class="emblem-white"></span><span class="emblem-red"></span></div><p class="language-kicker">SEPAHAN FELEZ PAMIR · GLOBAL</p><h2 id="language-title"></h2><p class="language-sub"></p><div class="language-options"><button data-lang="fa"><b>فا</b><span>فارسی / دری</span><i>›</i></button><button data-lang="en"><b>EN</b><span>English</span><i>›</i></button><button data-lang="ar"><b>عر</b><span>العربية</span><i>›</i></button></div><button class="language-continue" disabled></button><small class="language-foot">PRECISION · QUALITY · TRUST</small></section></div>';document.body.appendChild(overlay);let chosen=localStorage.getItem("sfp-language")||"";function update(){const l=chosen||"fa",t=labels[l];overlay.querySelector("#language-title").textContent=t.title;overlay.querySelector(".language-sub").textContent=t.sub;overlay.querySelector(".language-continue").textContent=t.continue;overlay.querySelector(".language-continue").disabled=!chosen;overlay.querySelectorAll(".language-options button").forEach(b=>b.classList.toggle("selected",b.dataset.lang===chosen));}overlay.querySelectorAll(".language-options button").forEach(b=>b.addEventListener("click",()=>{chosen=b.dataset.lang;update();}));overlay.querySelector(".language-continue").addEventListener("click",()=>{setLanguage(chosen);overlay.remove();});update();}
document.querySelectorAll(".brand-mark").forEach(el=>el.innerHTML='<svg viewBox="0 0 64 64" aria-label="SP logo"><path d="M8 9h48v46H8z" fill="none" stroke="#fff" stroke-width="2"/><path d="M8 9h16v46H8z" fill="#1769aa"/><path d="M40 9h16v46H40z" fill="#d93642"/><path d="M24 9h16v46H24z" fill="#fff"/><path d="M16 43c8-20 23-22 32-8M16 21c7 12 20 17 32 8" fill="none" stroke="#111820" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="32" r="4" fill="#d93642"/></svg>');
document.querySelectorAll(".menu-toggle").forEach(button=>button.addEventListener("click",()=>document.querySelector(".nav")?.classList.toggle("open")));
const header=document.querySelector(".site-header");if(header){const controls=document.createElement("div");controls.className="language-controls";controls.innerHTML='<button class="language-current" aria-label="Change language">FA</button><div class="language-menu"><button data-lang="fa">فارسی / دری</button><button data-lang="en">English</button><button data-lang="ar">العربية</button></div>';header.appendChild(controls);controls.querySelector(".language-current").addEventListener("click",()=>controls.classList.toggle("show-languages"));controls.querySelectorAll(".language-menu button").forEach(b=>b.addEventListener("click",()=>{setLanguage(b.dataset.lang);controls.classList.remove("show-languages");}));}

/* Dark theme is the first-visit default; the selected theme is remembered. */
const root=document.documentElement;
function applyTheme(theme){
 const next=theme==="light"?"light":"dark";
 root.dataset.theme=next;
 try{localStorage.setItem("sfp-theme",next)}catch(e){}
 document.querySelectorAll(".theme-toggle").forEach(b=>{
  b.textContent=next==="dark"?"☀":"☾";
  b.setAttribute("aria-label",next==="dark"?"Switch to light theme":"Switch to dark theme");
  b.setAttribute("title",next==="dark"?"تم روز":"تم شب");
 });
}
let initialTheme="dark";
try{initialTheme=localStorage.getItem("sfp-theme")==="light"?"light":"dark"}catch(e){}
if(header){
 const themeButton=document.createElement("button");
 themeButton.className="theme-toggle";themeButton.type="button";
 themeButton.addEventListener("click",()=>applyTheme(root.dataset.theme==="dark"?"light":"dark"));
 header.appendChild(themeButton);
}
applyTheme(initialTheme);
\ndocument.querySelectorAll(".contact-form").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();const msg=form.querySelector(".form-message");if(msg)msg.textContent="از پیام شما سپاسگزاریم. برای ارسال واقعی فرم، اتصال به ایمیل یا سامانه پیام‌رسان لازم است.";}));
const saved=localStorage.getItem("sfp-language");if(saved)setLanguage(saved);openPicker();
})();