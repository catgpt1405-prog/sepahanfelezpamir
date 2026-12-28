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

const extra={
en:{
"تولید تخصصی لولای درب":"DOOR HINGE MANUFACTURING",
"اتصالِ مطمئن،":"Reliable connections,",
"کیفیت ماندگار":"lasting quality",
"سپاهان فلز پامیر؛ تولیدکننده لولای درب با تمرکز بر کیفیت ساخت، استحکام و عملکرد مطمئن.":"Sepahan Felez Pamir manufactures door hinges with a focus on build quality, strength and dependable performance.",
"مشاهده محصولات":"Explore products","درخواست مشاوره":"Request an enquiry",
"مهندسی‌شده برای عملکردی دقیق و ماندگار":"Designed for dependable, lasting performance",
"جزئیات کوچک،":"Small details,","تفاوت‌های بزرگ می‌سازند.":"make a big difference.",
"در تولید لولای درب، کیفیت در جزئیات ساخت، استحکام قطعات و عملکرد روان محصول دیده می‌شود. تمرکز فعلی سپاهان فلز پامیر بر تولید لولای درب است.":"In door hinge manufacturing, quality is reflected in construction details, component strength and smooth operation. Sepahan Felez Pamir currently focuses on door hinges.",
"تولید تخصصی لولای درب":"Specialist door hinge manufacturing",
"لولای درب":"Door hinge",
"این تصویر، محصول تولیدی سپاهان فلز پامیر را نشان می‌دهد: لولای درب فلزی با ظاهر نقره‌ای. تصویر شامل ۱۲ عدد از محصول است.":"The photograph shows Sepahan Felez Pamir's door hinge product. Twelve pieces are shown.",
"نوع محصول: لولای درب":"Product: Door hinge","ظاهر: فلزی با رنگ نقره‌ای":"Appearance: Silver-tone metal","تعداد در تصویر: ۱۲ عدد":"Quantity shown: 12 pieces",
"ابعاد، جنس آلیاژ، ظرفیت تحمل بار، نوع پوشش و بسته‌بندی هنوز تأیید نشده‌اند. برای دریافت مشخصات فنی و قیمت، با واحد فروش تماس بگیرید.":"Dimensions, alloy grade, load rating, finish and packaging have not yet been verified. Contact the company for confirmed specifications and pricing.",
"درخواست مشخصات و قیمت ←":"Request specifications & pricing →",
"سپاهان فلز پامیر در حال حاضر بر تولید لولای درب تمرکز دارد. هدف مجموعه، ارائه محصولی کاربردی و قابل اعتماد با توجه به کیفیت ساخت و نیاز مشتریان است.":"Sepahan Felez Pamir currently focuses on manufacturing door hinges, with attention to product quality and customer requirements.",
"ما باور داریم لولای درب باید در کنار ساخت دقیق، عملکردی مطمئن و دوام مناسب داشته باشد.":"We believe a door hinge should combine precise construction, dependable operation and durability.",
"تلفن:":"Phone:","نشانی:":"Address:","ایمیل:":"Email:",
"ارسال پیام":"Send an enquiry","نام و نام خانوادگی":"Full name","شماره تماس":"Phone number","موضوع پیام":"Subject","پیام شما":"Your message","ثبت پیام ←":"Prepare email →",
"برای دریافت مشاوره، اطلاعات محصولات و همکاری با ما در ارتباط باشید.":"Contact us for product information, enquiries and business cooperation.",
"بیایید درباره نیاز پروژه شما صحبت کنیم.":"Let's discuss your project requirements.",
"اصفهان، شهرک صنعتی بزرگ، خیابان کارآفرینان ۱۰، پلاک ۱۳":"No. 13, Karafarinan 10, Isfahan Industrial Estate, Isfahan, Iran",
"این فرم در نسخه نمایشی است و هنوز به ایمیل یا سامانه دریافت پیام متصل نشده است.":"The form opens a pre-filled email in your mail app; it does not send automatically."
},
ar:{
"تولید تخصصی لولای درب":"تصنيع مفصلات الأبواب",
"اتصالِ مطمئن،":"وصلات موثوقة،","کیفیت ماندگار":"وجودة تدوم",
"سپاهان فلز پامیر؛ تولیدکننده لولای درب با تمرکز بر کیفیت ساخت، استحکام و عملکرد مطمئن.":"سباهان فلز بامير شركة متخصصة في تصنيع مفصلات الأبواب مع التركيز على جودة التصنيع والمتانة والأداء الموثوق.",
"مشاهده محصولات":"استكشف المنتجات","درخواست مشاوره":"طلب استشارة",
"مهندسی‌شده برای عملکردی دقیق و ماندگار":"مصممة لأداء دقيق وموثوق يدوم طويلاً",
"جزئیات کوچک،":"تفاصيل صغيرة،","تفاوت‌های بزرگ می‌سازند.":"تصنع فروقاً كبيرة.",
"در تولید لولای درب، کیفیت در جزئیات ساخت، استحکام قطعات و عملکرد روان محصول دیده می‌شود. تمرکز فعلی سپاهان فلز پامیر بر تولید لولای درب است.":"في تصنيع مفصلات الأبواب تظهر الجودة في دقة التصنيع ومتانة القطع وسلاسة الأداء. يتركز نشاط سباهان فلز بامير حالياً على إنتاج مفصلات الأبواب.",
"لولای درب":"مفصلة باب",
"این تصویر، محصول تولیدی سپاهان فلز پامیر را نشان می‌دهد: لولای درب فلزی با ظاهر نقره‌ای. تصویر شامل ۱۲ عدد از محصول است.":"تعرض الصورة منتج سباهان فلز بامير من مفصلات الأبواب المعدنية الفضية، وتظهر 12 قطعة.",
"نوع محصول: لولای درب":"المنتج: مفصلة باب","ظاهر: فلزی با رنگ نقره‌ای":"المظهر: معدن بلون فضي","تعداد در تصویر: ۱۲ عدد":"العدد في الصورة: 12 قطعة",
"ابعاد، جنس آلیاژ، ظرفیت تحمل بار، نوع پوشش و بسته‌بندی هنوز تأیید نشده‌اند. برای دریافت مشخصات فنی و قیمت، با واحد فروش تماس بگیرید.":"لم يتم تأكيد الأبعاد أو نوع السبيكة أو الحمولة أو الطلاء أو التغليف بعد. يرجى التواصل مع الشركة للحصول على المواصفات والأسعار المؤكدة.",
"درخواست مشخصات و قیمت ←":"طلب المواصفات والأسعار ←",
"سپاهان فلز پامیر در حال حاضر بر تولید لولای درب تمرکز دارد. هدف مجموعه، ارائه محصولی کاربردی و قابل اعتماد با توجه به کیفیت ساخت و نیاز مشتریان است.":"تركز سباهان فلز بامير حالياً على تصنيع مفصلات الأبواب مع الاهتمام بجودة المنتج واحتياجات العملاء.",
"ما باور داریم لولای درب باید در کنار ساخت دقیق، عملکردی مطمئن و دوام مناسب داشته باشد.":"نؤمن بأن مفصلة الباب يجب أن تجمع بين دقة التصنيع والأداء الموثوق والمتانة.",
"تلفن:":"الهاتف:","نشانی:":"العنوان:","ایمیل:":"البريد الإلكتروني:",
"ارسال پیام":"إرسال استفسار","نام و نام خانوادگی":"الاسم الكامل","شماره تماس":"رقم الهاتف","موضوع پیام":"الموضوع","پیام شما":"رسالتك","ثبت پیام ←":"إعداد البريد ←",
"اصفهان، شهرک صنعتی بزرگ، خیابان کارآفرینان ۱۰، پلاک ۱۳":"رقم 13، شارع كارآفرينان 10، المنطقة الصناعية الكبرى، أصفهان، إيران",
"این فرم در نسخه نمایشی است و هنوز به ایمیل یا سامانه دریافت پیام متصل نشده است.":"يفتح النموذج رسالة بريد إلكتروني جاهزة في تطبيق البريد لديك، ولا يرسلها تلقائياً."
}};
Object.keys(extra).forEach(l=>Object.assign(translations[l],extra[l]));
const finishingTranslations={
en:{
"مشاهده جزئیات ←":"View details →","به دنبال لولای درب باکیفیت هستید؟":"Looking for quality door hinges?","با ما در ارتباط باشید ←":"Get in touch →",
"لولای درب تولید سپاهان فلز پامیر":"Door hinges by Sepahan Felez Pamir","این تصویر واقعی محصول تولیدی سپاهان فلز پامیر است؛ لولای درب با ساختار استوانه‌ای و پرداخت فلزی نقره‌ای.":"This is an authentic product image supplied by the company, showing cylindrical door hinges with a silver metal finish.",
"نمایش محصول: مجموعه ۱۲ عددی":"Product shown: Set of 12 pieces","درباره سپاهان فلز پامیر":"About Sepahan Felez Pamir","ارتباط با مجموعه":"Contact the company","مشاهده محصولات ←":"Explore products →","© تمامی حقوق محفوظ است.":"© All rights reserved.",
"با ثبت فرم، برنامه ایمیل شما با متن آماده باز می‌شود؛ برای ارسال، پیام را از طریق ایمیل خودتان بفرستید.":"Submitting this form opens a pre-filled email in your mail app. You must send the email yourself.",
"گالری لولای درب":"Door hinge gallery","تصویر محصول تولیدی سپاهان فلز پامیر؛ لولای درب":"Sepahan Felez Pamir door hinge product","مجموعه ۱۲ عددی در تصویر ارسالی":"Set of 12 pieces in the supplied photograph","تصویر اصلی این صفحه از محصول واقعی ارسالی شرکت است. تصاویر محیط نصب و سایر مدل‌ها پس از دریافت عکس‌های تأییدشده کارخانه افزوده خواهند شد.":"This page uses the authentic product photograph supplied by the company. Installation and other model photos can be added when verified company images are available."
},
ar:{
"مشاهده جزئیات ←":"عرض التفاصيل ←","به دنبال لولای درب باکیفیت هستید؟":"هل تبحثون عن مفصلات أبواب عالية الجودة؟","با ما در ارتباط باشید ←":"تواصلوا معنا ←",
"لولای درب تولید سپاهان فلز پامیر":"مفصلات أبواب من إنتاج سباهان فلز بامير","این تصویر واقعی محصول تولیدی سپاهان فلز پامیر است؛ لولای درب با ساختار استوانه‌ای و پرداخت فلزی نقره‌ای.":"هذه صورة حقيقية للمنتج الذي قدمته الشركة، وتُظهر مفصلات أبواب أسطوانية بتشطيب معدني فضي.",
"نمایش محصول: مجموعه ۱۲ عددی":"المنتج المعروض: مجموعة من 12 قطعة","درباره سپاهان فلز پامیر":"عن سباهان فلز بامير","ارتباط با مجموعه":"تواصل مع الشركة","مشاهده محصولات ←":"استكشف المنتجات ←","© تمامی حقوق محفوظ است.":"© جميع الحقوق محفوظة.",
"با ثبت فرم، برنامه ایمیل شما با متن آماده باز می‌شود؛ برای ارسال، پیام را از طریق ایمیل خودتان بفرستید.":"عند إرسال النموذج، سيتم فتح رسالة بريد إلكتروني جاهزة في تطبيق البريد لديك. يجب عليك إرسالها بنفسك.",
"گالری لولای درب":"معرض مفصلات الأبواب","تصویر محصول تولیدی سپاهان فلز پامیر؛ لولای درب":"صورة منتج مفصلات الأبواب من سباهان فلز بامير","مجموعه ۱۲ عددی در تصویر ارسالی":"مجموعة من 12 قطعة في الصورة المقدمة","تصویر اصلی این صفحه از محصول واقعی ارسالی شرکت است. تصاویر محیط نصب و سایر مدل‌ها پس از دریافت عکس‌های تأییدشده کارخانه افزوده خواهند شد.":"تستخدم هذه الصفحة الصورة الحقيقية للمنتج التي قدمتها الشركة. يمكن إضافة صور التركيب والموديلات الأخرى عند توفر صور معتمدة من المصنع."
}};

Object.keys(finishingTranslations).forEach(l=>Object.assign(translations[l],finishingTranslations[l]));
const finalCopy={
en:{
"تولید تخصصی لولای درب":"Specialist Door Hinge Manufacturing",
"به دنبال لولای درب باکیفیت هستید؟":"Looking for dependable door hinges?",
"نگاهی به دنیای اتصالات، فلز و طراحی":"A closer look at our product and craftsmanship",
"تصاویر این نسخه برای نمایش اولیه و الهام بصری استفاده شده‌اند. برای نسخه نهایی بهتر است عکس واقعی محصولات و تولیدات شرکت جایگزین شوند.":"The gallery features the authentic product photograph supplied by the company. More verified product and factory photos can be added as they become available.",
"از طریق راه‌های ارتباطی شرکت با ما تماس بگیرید یا فرم روبه‌رو را تکمیل کنید. اطلاعات تماس دقیق پس از دریافت از مجموعه در این بخش قرار می‌گیرد.":"Call or email us using the contact details shown here, or prepare an enquiry using the form.",
"برای پروژه بعدی آماده‌ایم":"Ready for your next project",
"به دنبال لولای درب باکیفیت هستید؟":"Looking for dependable door hinges?",
"درخواست مشخصات و قیمت ←":"Request specifications & pricing →",
"لولای درب تولید سپاهان فلز پامیر":"Door hinges by Sepahan Felez Pamir",
"تصویر محصول ارائه‌شده از سوی مجموعه؛ لولاهای استوانه‌ای با بدنه فلزی و پرداخت نقره‌ای. این تصویر، مجموعه‌ای ۱۲ عددی را نشان می‌دهد.":"Authentic product photograph supplied by the company, showing a set of 12 cylindrical metal door hinges."
},
ar:{
"تولید تخصصی لولای درب":"تصنيع متخصص لمفصلات الأبواب",
"به دنبال لولای درب باکیفیت هستید؟":"هل تبحثون عن مفصلات أبواب موثوقة؟",
"نگاهی به دنیای اتصالات، فلز و طراحی":"نظرة على منتجاتنا وجودة التصنيع",
"تصاویر این نسخه برای نمایش اولیه و الهام بصری استفاده شده‌اند. برای نسخه نهایی بهتر است عکس واقعی محصولات و تولیدات شرکت جایگزین شوند.":"يعرض المعرض صورة المنتج الحقيقية التي قدمتها الشركة. ويمكن إضافة المزيد من صور المنتجات والمصنع المعتمدة عند توفرها.",
"از طریق راه‌های ارتباطی شرکت با ما تماس بگیرید یا فرم روبه‌رو را تکمیل کنید. اطلاعات تماس دقیق پس از دریافت از مجموعه در این بخش قرار می‌گیرد.":"اتصلوا بنا أو راسلونا باستخدام بيانات الاتصال المعروضة هنا، أو أعدّوا استفساراً عبر النموذج.",
"برای پروژه بعدی آماده‌ایم":"جاهزون لمشروعكم القادم",
"به دنبال لولای درب باکیفیت هستید؟":"هل تبحثون عن مفصلات أبواب موثوقة؟",
"درخواست مشخصات و قیمت ←":"طلب المواصفات والأسعار ←",
"لولای درب تولید سپاهان فلز پامیر":"مفصلات أبواب من سباهان فلز بامير",
"تصویر محصول ارائه‌شده از سوی مجموعه؛ لولاهای استوانه‌ای با بدنه فلزی و پرداخت نقره‌ای. این تصویر، مجموعه‌ای ۱۲ عددی را نشان می‌دهد.":"صورة المنتج الأصلية التي قدمتها الشركة، وتعرض مجموعة من 12 مفصلة باب معدنية أسطوانية."
}};

Object.keys(finalCopy).forEach(l=>Object.assign(translations[l],finalCopy[l]));
Object.assign(translations.en,{
"تولید تخصصی یراق‌آلات فلزی":"Specialist Door Hinge Manufacturing",
"اتصالات شیشه‌ای":"Glass fittings",
"یراق‌آلات فلزی":"Metal hardware",
"راهکارهایی برای هر اتصال":"Door hinge products",
"به دنبال یراق‌آلات مطمئن هستید؟":"Looking for dependable door hinges?",
"تولید و عرضه لولا و اتصالات شیشه‌ای":"Door hinge manufacturing",
"سباهان فلز پامیر":"Sepahan Felez Pamir",
"کد کشور":"Country calling code",
"شماره تماس":"Phone number",
"شماره را بدون کد کشور وارد کنید؛ اگر شماره کامل بین‌المللی دارید، همان را وارد کنید.":"Enter your number without the country code, or paste the full international number.",
"کد کشور را با + وارد کنید؛ مانند +98 یا +49":"Enter a country calling code with +, such as +98 or +49.",
"برای دریافت اطلاعات محصول، استعلام قیمت و همکاری بین‌المللی با ما تماس بگیرید. لطفاً شماره تماس را همراه با کد کشور وارد کنید.":"Contact us for product information, quotations and international business enquiries. Include your country calling code.",
"این فرم پیام را مستقیماً ارسال نمی‌کند؛ پس از ثبت، برنامهٔ ایمیل شما با متن آماده باز می‌شود و باید ایمیل را خودتان ارسال کنید.":"This form opens a pre-filled email in your mail app. You must review and send it yourself.",
"مشاهدهٔ پروفایل شرکت در سامانه شهرک صنعتی":"View company listing on the industrial portal"
});
Object.assign(translations.ar,{
"تولید تخصصی یراق‌آلات فلزی":"تصنيع متخصص لمفصلات الأبواب",
"اتصالات شیشه‌ای":"وصلات الزجاج",
"یراق‌آلات فلزی":"مستلزمات معدنية",
"راهکارهایی برای هر اتصال":"منتجات مفصلات الأبواب",
"به دنبال یراق‌آلات مطمئن هستید؟":"هل تبحثون عن مفصلات أبواب موثوقة؟",
"تولید و عرضه لولا و اتصالات شیشه‌ای":"تصنيع مفصلات الأبواب",
"سباهان فلز پامیر":"سباهان فلز بامير",
"کد کشور":"رمز الاتصال الدولي",
"شماره تماس":"رقم الهاتف",
"شماره را بدون کد کشور وارد کنید؛ اگر شماره کامل بین‌المللی دارید، همان را وارد کنید.":"أدخل الرقم دون رمز الدولة أو الصق الرقم الدولي كاملاً.",
"کد کشور را با + وارد کنید؛ مانند +98 یا +49":"أدخل رمز الدولة مسبوقاً بعلامة + مثل ‎+98 أو ‎+49.",
"برای دریافت اطلاعات محصول، استعلام قیمت و همکاری بین‌المللی با ما تماس بگیرید. لطفاً شماره تماس را همراه با کد کشور وارد کنید.":"اتصلوا بنا لمعلومات المنتجات والأسعار والتعاون الدولي. يرجى إدخال رمز الدولة مع رقم الهاتف.",
"این فرم پیام را مستقیماً ارسال نمی‌کند؛ پس از ثبت، برنامهٔ ایمیل شما با متن آماده باز می‌شود و باید ایمیل را خودتان ارسال کنید.":"يفتح هذا النموذج رسالة بريد إلكتروني جاهزة؛ يرجى مراجعتها وإرسالها بنفسك.",
"مشاهدهٔ پروفایل شرکت در سامانه شهرک صنعتی":"عرض ملف الشركة في بوابة المنطقة الصناعية"
});

Object.assign(translations.en,{"برای دریافت اطلاعات محصول، استعلام قیمت و همکاری بین‌المللی با ما تماس بگیرید. لطفاً شماره تماس را همراه با کد کشور وارد کنید.":"Contact us for product information, quotations and international business enquiries. Enter your phone number with its country calling code.","کد کشور":"Country calling code","شماره تماس":"Phone number","شماره را بدون کد کشور وارد کنید؛ اگر شماره کامل بین‌المللی دارید، همان را وارد کنید.":"Enter your number without the country code, or enter the full international number.","این فرم پیام را مستقیماً ارسال نمی‌کند؛ پس از ثبت، برنامهٔ ایمیل شما با متن آماده باز می‌شود و باید ایمیل را خودتان ارسال کنید.":"This form does not send messages directly. It opens a pre-filled email in your mail app; you must send it yourself."});
Object.assign(translations.ar,{"برای دریافت اطلاعات محصول، استعلام قیمت و همکاری بین‌المللی با ما تماس بگیرید. لطفاً شماره تماس را همراه با کد کشور وارد کنید.":"اتصلوا بنا للحصول على معلومات المنتج والأسعار وفرص التعاون الدولي. يرجى إدخال رقم الهاتف مع رمز الدولة.","کد کشور":"رمز الاتصال الدولي","شماره تماس":"رقم الهاتف","شماره را بدون کد کشور وارد کنید؛ اگر شماره کامل بین‌المللی دارید، همان را وارد کنید.":"أدخل الرقم دون رمز الدولة، أو أدخل الرقم الدولي كاملاً.","این فرم پیام را مستقیماً ارسال نمی‌کند؛ پس از ثبت، برنامهٔ ایمیل شما با متن آماده باز می‌شود و باید ایمیل را خودتان ارسال کنید.":"هذا النموذج لا يرسل الرسائل مباشرةً؛ بل يفتح رسالة بريد إلكتروني جاهزة ويجب عليك إرسالها بنفسك."});
Object.assign(translations.en,{"اطلاعات تماس و نشانی بر اساس فهرست شرکت در سامانه شهرک صنعتی بزرگ اصفهان درج شده است.":"The company contact details and address are shown as listed in the Isfahan Industrial Town directory; this is a third-party listing, not an independent certification."});
Object.assign(translations.ar,{"اطلاعات تماس و نشانی بر اساس فهرست شرکت در سامانه شهرک صنعتی بزرگ اصفهان درج شده است.":"تُعرض بيانات الاتصال والعنوان كما وردت في دليل المدينة الصناعية بأصفهان؛ وهذا دليل تابع لجهة خارجية وليس شهادة اعتماد مستقلة."});
const uiTranslations={
en:{"باز کردن منو":"Open menu","Change language":"Change language","Switch to light mode":"Switch to light mode","Switch to dark mode":"Switch to dark mode"},
ar:{"باز کردن منو":"فتح القائمة","Change language":"تغيير اللغة","Switch to light mode":"التبديل إلى الوضع الفاتح","Switch to dark mode":"التبديل إلى الوضع الداكن"}
};
Object.keys(uiTranslations).forEach(l=>Object.assign(translations[l],uiTranslations[l]));
const labels={fa:{title:"انتخاب زبان / Choose your language / اختر لغتك",sub:"فارسی / دری: زبان دلخواه را انتخاب کنید · English: Select your preferred language · العربية: اختر لغة الموقع المفضلة",fa:"فارسی / دری",en:"English",ar:"العربية",continue:"ورود به وب‌سایت / Enter website / دخول الموقع"},en:{title:"انتخاب زبان / Choose your language / اختر لغتك",sub:"فارسی / دری: زبان دلخواه را انتخاب کنید · English: Select your preferred language · العربية: اختر لغة الموقع المفضلة",fa:"فارسی / دری",en:"English",ar:"العربية",continue:"ورود به وب‌سایت / Enter website / دخول الموقع"},ar:{title:"انتخاب زبان / Choose your language / اختر لغتك",sub:"فارسی / دری: زبان دلخواه را انتخاب کنید · English: Select your preferred language · العربية: اختر لغة الموقع المفضلة",fa:"فارسی / دری",en:"English",ar:"العربية",continue:"ورود به وب‌سایت / Enter website / دخول الموقع"}};
function setLanguage(lang){
 if(!["fa","en","ar"].includes(lang))lang="fa";
 try{localStorage.setItem("sfp-language",lang)}catch(e){}
 document.documentElement.lang=lang==="fa"?"fa":lang;
 document.documentElement.dir=lang==="en"?"ltr":"rtl";
 const dict=translations[lang]||{};
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{const raw=n.nodeValue;const key=raw.trim();if(!key)return;if(!n.__sfpOriginal)n.__sfpOriginal=raw;const original=n.__sfpOriginal.trim();n.nodeValue=dict[original]?n.__sfpOriginal.replace(original,dict[original]):n.__sfpOriginal;});
 document.querySelectorAll("[placeholder]").forEach(el=>{if(!el.dataset.origPlaceholder)el.dataset.origPlaceholder=el.placeholder;el.placeholder=dict[el.dataset.origPlaceholder]||el.dataset.origPlaceholder;});
 document.querySelectorAll("img[alt]").forEach(el=>{if(!el.dataset.origAlt)el.dataset.origAlt=el.alt;el.alt=dict[el.dataset.origAlt]||el.dataset.origAlt;});
 document.querySelectorAll("[aria-label],[title]").forEach(el=>{["ariaLabel","title"].forEach(k=>{const attr=k==="ariaLabel"?"aria-label":"title";const data=k==="ariaLabel"?"origAriaLabel":"origTitle";if(el.hasAttribute(attr)){if(!el.dataset[data])el.dataset[data]=el.getAttribute(attr);el.setAttribute(attr,dict[el.dataset[data]]||el.dataset[data]);}})});
 const page=location.pathname.split("/").pop()||"index.html";
 const titles={"index.html":["سپاهان فلز پامیر | تولیدکننده لولای درب","Sepahan Felez Pamir | Door Hinge Manufacturer","سباهان فلز بامير | مصنع مفصلات الأبواب"],"products.html":["محصولات | سپاهان فلز پامیر","Products | Sepahan Felez Pamir","المنتجات | سباهان فلز بامير"],"gallery.html":["گالری تصاویر | سپاهان فلز پامیر","Gallery | Sepahan Felez Pamir","معرض الصور | سباهان فلز بامير"],"about.html":["درباره ما | سپاهان فلز پامیر","About us | Sepahan Felez Pamir","من نحن | سباهان فلز بامير"],"contact.html":["تماس با ما | سپاهان فلز پامیر","Contact | Sepahan Felez Pamir","اتصل بنا | سباهان فلز بامير"]};
 document.title=(titles[page]||titles["index.html"])[["fa","en","ar"].indexOf(lang)];
 const descriptions={"index.html":["سپاهان فلز پامیر؛ تولیدکننده لولای درب","Sepahan Felez Pamir manufactures door hinges with a focus on quality and dependable performance.","سباهان فلز بامير متخصصة في تصنيع مفصلات الأبواب بجودة وأداء موثوق."],"products.html":["محصولات لولای درب سپاهان فلز پامیر","Door hinge products by Sepahan Felez Pamir.","منتجات مفصلات الأبواب من سباهان فلز بامير."],"gallery.html":["گالری تصاویر لولای درب سپاهان فلز پامیر","Product gallery of Sepahan Felez Pamir door hinges.","معرض صور مفصلات الأبواب من سباهان فلز بامير."],"about.html":["درباره سپاهان فلز پامیر، تولیدکننده لولای درب","About Sepahan Felez Pamir, a door hinge manufacturer.","عن سباهان فلز بامير، شركة تصنيع مفصلات الأبواب."],"contact.html":["تماس با سپاهان فلز پامیر برای اطلاعات و سفارش لولای درب","Contact Sepahan Felez Pamir for door hinge enquiries.","تواصلوا مع سباهان فلز بامير للاستفسار عن مفصلات الأبواب."]};
 const metaDescription=document.querySelector('meta[name="description"]');if(metaDescription)metaDescription.content=(descriptions[page]||descriptions["index.html"])[["fa","en","ar"].indexOf(lang)];
 document.body.classList.toggle("lang-en",lang==="en");document.body.classList.toggle("lang-ar",lang==="ar");
 document.querySelectorAll(".language-current").forEach(el=>el.textContent=lang.toUpperCase());
 document.querySelectorAll(".language-menu button").forEach(b=>b.classList.toggle("selected",b.dataset.lang===lang));
}
function openPicker(force=false){
 let seen="";try{seen=sessionStorage.getItem("sfp-picker-seen")||""}catch(e){}
 if(seen&&!force)return;
 const overlay=document.createElement("div");overlay.className="language-overlay";
 overlay.innerHTML='<section class="language-glass" role="dialog" aria-modal="true" aria-labelledby="language-title"><div class="glass-logo"><span>SP</span></div><p class="language-kicker">SEPAHAN FELEZ PAMIR · GLOBAL</p><h2 id="language-title"></h2><p class="language-sub"></p><div class="language-options"><button type="button" data-lang="fa"><b>فا</b><span>فارسی / دری</span><i>←</i></button><button type="button" data-lang="en"><b>EN</b><span>English</span><i>→</i></button><button type="button" data-lang="ar"><b>عر</b><span>العربية</span><i>←</i></button></div><button class="language-continue" type="button" disabled></button><small class="language-foot">PRECISION · QUALITY · TRUST</small></section>';
 document.body.appendChild(overlay);let chosen="";
 function render(){const t=labels[chosen||"fa"];overlay.querySelector("#language-title").textContent=t.title;overlay.querySelector(".language-sub").textContent=t.sub;overlay.querySelector(".language-continue").textContent=t.continue;overlay.querySelector(".language-continue").disabled=!chosen;overlay.querySelectorAll(".language-options button").forEach(b=>b.classList.toggle("selected",b.dataset.lang===chosen));}
 overlay.querySelectorAll(".language-options button").forEach(b=>b.addEventListener("click",()=>{chosen=b.dataset.lang;render()}));
 overlay.querySelector(".language-continue").addEventListener("click",()=>{setLanguage(chosen);try{sessionStorage.setItem("sfp-picker-seen","1")}catch(e){}overlay.remove()});render();
}
document.querySelectorAll(".brand-mark").forEach(el=>el.innerHTML='<svg viewBox="0 0 64 64" aria-label="SP"><rect x="2" y="2" width="60" height="60" rx="14" fill="#102b43" stroke="#6bb8ef" stroke-width="2"/><path d="M13 18h38M13 32h38M13 46h38" stroke="#fff" stroke-opacity=".22"/><text x="32" y="41" text-anchor="middle" font-family="Arial" font-size="24" font-weight="800" fill="#fff">SP</text><path d="M45 10h8v8" fill="none" stroke="#d93642" stroke-width="3"/></svg>');
document.querySelectorAll(".menu-toggle").forEach(b=>b.addEventListener("click",()=>document.querySelector(".nav")?.classList.toggle("open")));
const header=document.querySelector(".site-header");
if(header){
 const controls=document.createElement("div");controls.className="language-controls";
 controls.innerHTML='<button class="language-current" type="button" aria-label="Change language">FA</button><div class="language-menu"><button type="button" data-lang="fa">فارسی / دری</button><button type="button" data-lang="en">English</button><button type="button" data-lang="ar">العربية</button></div>';
 header.appendChild(controls);controls.querySelector(".language-current").addEventListener("click",()=>controls.classList.toggle("show-languages"));
 controls.querySelectorAll(".language-menu button").forEach(b=>b.addEventListener("click",()=>{setLanguage(b.dataset.lang);controls.classList.remove("show-languages")}));
 const theme=document.createElement("button");theme.className="theme-toggle";theme.type="button";theme.addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));header.appendChild(theme);
}
function applyTheme(t){const v=t==="light"?"light":"dark";document.documentElement.dataset.theme=v;try{localStorage.setItem("sfp-theme",v)}catch(e){}let lang="fa";try{lang=localStorage.getItem("sfp-language")||"fa"}catch(e){}const names={fa:{light:"تغییر به حالت روز",dark:"تغییر به حالت شب"},en:{light:"Switch to light mode",dark:"Switch to dark mode"},ar:{light:"التبديل إلى الوضع الفاتح",dark:"التبديل إلى الوضع الداكن"}};document.querySelectorAll(".theme-toggle").forEach(b=>{b.textContent=v==="dark"?"☀":"☾";b.title=v==="dark"?names[lang].light:names[lang].dark;b.setAttribute("aria-label",b.title)})}
let theme="light";try{theme=localStorage.getItem("sfp-theme")==="dark"?"dark":"light"}catch(e){}applyTheme(theme);
document.querySelectorAll(".contact-form [name=countryCode],.contact-form [name=phone]").forEach(el=>el.addEventListener("input",()=>el.setCustomValidity("")));
document.querySelectorAll(".contact-form").forEach(form=>form.addEventListener("submit",async e=>{
 e.preventDefault();const d=new FormData(form);const digits=s=>String(s||"").replace(/[۰-۹٠-٩]/g,ch=>{const p="۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(ch);return p<0?ch:String(p%10)}).replace(/\D/g,"");
 let raw=String(d.get("phone")||"").trim(),cc=String(d.get("countryCode")||"+98").trim(),international=raw.startsWith("+")||raw.startsWith("00"),number=digits(raw);
 if(raw.startsWith("00"))number=number.slice(2);
 if(!international){if(!/^\+[1-9][0-9]{0,2}$/.test(cc)){form.querySelector('[name="countryCode"]').setCustomValidity("کد کشور معتبر نیست؛ مانند +98 یا +49.");form.querySelector('[name="countryCode"]').reportValidity();return;}number=digits(cc)+number.replace(/^0+/,"");}
 if(number.length<7||number.length>15){form.querySelector('[name="phone"]').setCustomValidity("شماره بین‌المللی معتبر وارد کنید.");form.querySelector('[name="phone"]').reportValidity();return;}
 const button=form.querySelector('button[type="submit"]'),notice=form.querySelector(".form-message");button.disabled=true;button.textContent="در حال ثبت…";
 try{const response=await fetch("https://sepahan-felez-pamir-admin.catgpt1405.workers.dev/api/contact",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:d.get("name"),email:d.get("email"),phone:"+"+number,subject:d.get("subject"),message:d.get("message"),language:document.documentElement.lang||"fa"})});const result=await response.json();if(!response.ok)throw new Error(result.error||"ثبت پیام انجام نشد.");notice.textContent=result.message||"پیام شما ثبت شد.";form.reset();const country=form.querySelector('[name="countryCode"]');if(country)country.value="+98";}
 catch(error){notice.textContent="ارسال پیام ناموفق بود. لطفاً چند دقیقه بعد دوباره تلاش کنید یا از راه‌های تماس درج‌شده استفاده کنید.";}
 finally{button.disabled=false;button.textContent="ثبت پیام ←";}
}));

/* The admin keyword opens the server-authenticated Cloudflare management portal. */
let adminSequence="";
document.addEventListener("keydown",event=>{
 if(event.ctrlKey||event.metaKey||event.altKey||location.pathname.endsWith("admin.html"))return;
 const active=document.activeElement;
 if(active&&(/INPUT|TEXTAREA|SELECT/.test(active.tagName)||active.isContentEditable))return;
 if(event.key.length!==1)return;
 adminSequence=(adminSequence+event.key.toLowerCase()).slice(-5);
 if(adminSequence==="admin"){adminSequence="";location.href="https://sepahan-felez-pamir-admin.catgpt1405.workers.dev/admin";}
});

async function loadPublicCompanySettings(){try{const r=await fetch("https://sepahan-felez-pamir-admin.catgpt1405.workers.dev/api/public-content");if(!r.ok)return;const d=await r.json();const lang=document.documentElement.lang||"fa";for(const item of d.content||[]){const value=item["value_"+lang]||item.value_fa||"";if(!value)continue;document.querySelectorAll('[data-site-content="'+item.content_key+'"]').forEach(el=>{el.textContent=value;if(item.content_key==="company_phone")el.href="tel:"+value.replace(/[^+0-9]/g,"");if(item.content_key==="company_email")el.href="mailto:"+value;});}}catch(e){}}
let current="";try{current=localStorage.getItem("sfp-language")||""}catch(e){}if(current)setLanguage(current);
applyTheme(theme);
loadPublicCompanySettings();
/* Always show the language chooser on a first visit; remembered choices are reused afterwards. */
if(!current)openPicker();

})();