/* 2.57: لوحة لكل قسم رئيسي (طلب يحيى 25 ديسمبر 2026).
   القاعدة: أول فرع في كل قسم «اللوحة»: عدادات التقدم، وما يحتاج انتباهك، وآخر ما أُنجز، وأبواب الفروع، و«نصيحة اليوم» للقسم.
   النصيحة من بنك موثّق المصادر (اختيار يحيى أ)، والذكاء يصوغ «تطبيقك اليوم» فقط (نمط sectip)، ولا يضيف مصدراً.
   الصياغة للتطبيق لا اقتباس حرفي. ولا تُرسل بيانات المالية ولا النمو إلى الذكاء.
   لوحات جديدة: المكتبة (libd)، والتعلّم الذاتي، والمحتوى والنشر، وصناعة المعرفة. وتُضاف النصيحة إلى لوحات المالية والدراسة والنمو القائمة. */
const SD_TIPS={
 lib:[
  {t:'قيّد العلم ولا تتكل على الذاكرة',x:'الحفظ في الذهن يتفلّت، والكتابة تمسكه. قيّد الفكرة لحظة ورودها ولو في سطر، ثم عد إليها للتهذيب.',a:'افتح «للفرز» وهذّب ثلاث فوائد قيّدتها على عجل.',src:'أثر عن عمر بن الخطاب وأنس: «قيّدوا العلم بالكتاب» — ابن عبد البر، جامع بيان العلم وفضله 1/308'},
  {t:'أعد صياغة الفائدة بلغتك',x:'ما تولّده بنفسك يُحفظ أكثر مما تقرؤه جاهزاً (أثر التوليد). النقل الحرفي يملأ المكتبة ولا يبني الفهم.',a:'اختر فائدة منقولة حرفياً وأضف تحتها سطرين بلغتك: ما الفكرة؟ ومتى أستعملها؟',src:'Slamecka & Graf (1978), Journal of Experimental Psychology: Human Learning and Memory'},
  {t:'فكرة واحدة في كل فائدة',x:'الفائدة التي تحمل فكرة واحدة واضحة يسهل ربطها بغيرها وإعادة استعمالها في مقال أو فصل.',a:'قسّم أطول فائدة قيّدتها هذا الأسبوع إلى فوائد بفكرة واحدة لكل منها.',src:'Ahrens (2017), How to Take Smart Notes'},
  {t:'اربط الجديد بالقديم',x:'قيمة المكتبة في الصلات بين فوائدها لا في عددها؛ الربط يحوّل الملاحظات المتفرقة إلى شبكة أفكار تولّد كتابة.',a:'اربط فائدة اليوم بفائدتين قديمتين، واكتب سطراً عن العلاقة بينها.',src:'Ahrens (2017), How to Take Smart Notes'},
  {t:'التقط فوراً، وافرز لاحقاً',x:'إفراغ ما في الذهن إلى مكان موثوق يحرّر الانتباه للتفكير، بشرط أن يُراجع هذا المكان بانتظام.',a:'خصّص عشر دقائق لفرز الوارد اليوم: انقل، أو ادمج، أو احذف.',src:'Allen (2001), Getting Things Done'},
  {t:'مراجعة أسبوعية للمكتبة',x:'ما لا يُراجع يُنسى في مكانه. جلسة أسبوعية قصيرة تبقي المكتبة حية ونافعة.',a:'حدّد موعداً أسبوعياً ثابتاً لمراجعة الوارد وأفكار المتابعة.',src:'Allen (2001), Getting Things Done'},
  {t:'اقرأ ومعك سؤال',x:'صياغة سؤال قبل القراءة توجّه الانتباه إلى ما يجيب عنه، فتخرج بفوائد أدق وأنفع.',a:'قبل قراءتك القادمة اكتب سؤالاً واحداً تبحث عن جوابه، وقيّد الجواب.',src:'Robinson (1946), Effective Study'},
  {t:'اشرح لنفسك: لماذا؟',x:'من يشرح لنفسه سبب المعلومة وكيف تعمل يفهمها أعمق ممن يكتفي بقراءتها.',a:'أضف إلى فائدة مهمة سطراً يجيب عن: لماذا هذا صحيح؟',src:'Chi, Bassok, Lewis, Reimann & Glaser (1989), Cognitive Science'},
  {t:'الصورة مع الكلمة',x:'ما يُحفظ بصورة وكلمة معاً أسهل استرجاعاً مما يُحفظ بالكلمة وحدها.',a:'أضف إلى فائدة مركّبة مخططاً صغيراً أو صورة توضحها.',src:'Clark & Paivio (1991), Educational Psychology Review'},
  {t:'استرجع قبل أن تفتح',x:'محاولة تذكّر مضمون الفائدة من عنوانها قبل فتحها تثبّتها أكثر من إعادة قراءتها.',a:'اختر ثلاثة عناوين من مفضلتك وحاول تذكّر مضمونها قبل أن تفتحها.',src:'Roediger & Karpicke (2006), Psychological Science'}],
 learn:[
  {t:'الاسترجاع أقوى من إعادة القراءة',x:'اختبار نفسك على ما تعلمته يثبّته على المدى البعيد أكثر من قراءته مرة أخرى، وإن بدا أصعب.',a:'بعد درس اليوم أغلق المادة واكتب ما تتذكره منه في خمس دقائق.',src:'Roediger & Karpicke (2006), Psychological Science'},
  {t:'وزّع المراجعة على الأيام',x:'المراجعة الموزّعة على فترات تبقى في الذاكرة أطول بكثير من المراجعة المكثفة في جلسة واحدة.',a:'التزم بمراجعة اليوم في وقتها بدل تجميعها آخر الأسبوع.',src:'Cepeda, Pashler, Vul, Wixted & Rohrer (2006), Psychological Bulletin'},
  {t:'اخلط الموضوعات',x:'التدرّب على أنواع مختلفة من المسائل متداخلة يعلّمك التمييز بينها ومتى تستعمل كل طريقة.',a:'في اختبارك الذاتي القادم اخلط أسئلة من ثلاثة موضوعات بدل موضوع واحد.',src:'Rohrer & Taylor (2007), Instructional Science'},
  {t:'التظليل وإعادة القراءة قليلا النفع',x:'في مراجعة واسعة لأساليب المذاكرة جاء الاختبار الذاتي والتوزيع في أعلى النفع، والتظليل وإعادة القراءة في أدناه.',a:'استبدل جلسة إعادة قراءة اليوم ببطاقات أسئلة من المادة نفسها.',src:'Dunlosky, Rawson, Marsh, Nathan & Willingham (2013), Psychological Science in the Public Interest'},
  {t:'الصعوبة المرغوبة',x:'بعض الصعوبة أثناء التعلّم (الاسترجاع، والتنويع، والتباعد) تبطئ الإحساس بالتقدم لكنها تقوّي التعلّم الحقيقي.',a:'لا تحكم على درس بسهولته؛ احكم بقدرتك على شرحه غداً بلا نظر.',src:'Bjork (1994), in Metacognition: Knowing about Knowing'},
  {t:'اسأل: لماذا وكيف؟',x:'سؤال نفسك عن سبب الحقيقة وكيف ترتبط بما تعرف يعمّق الفهم (الاستجواب التفصيلي).',a:'اكتب لكل فكرة رئيسة في درس اليوم جواب «لماذا؟» في سطر.',src:'Dunlosky et al. (2013), Psychological Science in the Public Interest'},
  {t:'النوم جزء من التعلّم',x:'النوم بعد التعلّم يساعد الدماغ على تثبيت ما تعلّمته، فالسهر على المذاكرة يضيّع بعض ثمرتها.',a:'اجعل مراجعتك الخفيفة قبل النوم، ولا تقطع نومك لتزيد ساعات المذاكرة.',src:'Diekelmann & Born (2010), Nature Reviews Neuroscience'},
  {t:'تعلّم كأنك ستعلّم',x:'من يتعلّم وهو يتوقع أن يشرح لغيره ينظّم المادة أفضل ويتذكرها أكثر.',a:'تعامل مع درس اليوم كأنك ستشرحه لمتدرب غداً، واكتب ثلاث نقاط للشرح.',src:'Nestojko, Bui, Kornell & Bjork (2014), Memory & Cognition'},
  {t:'خفّف الحمل على ذاكرتك العاملة',x:'الذاكرة العاملة محدودة؛ تقسيم المادة الصعبة إلى أجزاء صغيرة يسهّل فهمها.',a:'قسّم الدرس الطويل القادم إلى ثلاثة أجزاء، وتوقف بعد كل جزء لتلخيصه.',src:'Sweller (1988), Cognitive Science'}],
 uni:[
  {t:'الاختبارات التدريبية قبل الامتحان',x:'التدرب بأسئلة تشبه الامتحان من أنفع طرق الاستعداد، في كثير من المواد والمراحل.',a:'ولّد اختباراً ذاتياً من مساق امتحانك القريب وحلّه بلا نظر.',src:'Adesope, Trevisan & Sundararajan (2017), Review of Educational Research'},
  {t:'وزّع المذاكرة على الفصل',x:'المذاكرة الموزعة على أسابيع الفصل تبقى أطول من مذاكرة الليلة الأخيرة.',a:'ضع في جدول الأسبوع جلستين قصيرتين لكل مساق، ولو عشرين دقيقة.',src:'Cepeda et al. (2006), Psychological Bulletin'},
  {t:'اكتب قلقك قبل الامتحان',x:'في دراسة صفية، كتابة الطالب مخاوفه عشر دقائق قبل امتحان مهم حسّنت درجات القلقين خاصة، ولم تتكرر النتيجة في كل دراسة لاحقة، فهي تجربة تستحق المحاولة لا وعد مضمون.',a:'قبل امتحانك القادم اكتب عشر دقائق ما يقلقك منه، ثم ادخل.',src:'Ramirez & Beilock (2011), Science'},
  {t:'إدارة الوقت تخفف الضغط',x:'الطلاب الذين يخططون أوقاتهم ويشعرون بالتحكم فيها أقل توتراً وأرضى عن دراستهم.',a:'راجع الواجبات والمواعيد في الأسابيع الثلاثة القادمة، وحدد لكل منها يوم بدء.',src:'Macan, Shahani, Dipboye & Phillips (1990), Journal of Educational Psychology'},
  {t:'اربط المادة بخبرتك العملية',x:'المعلومة الجديدة تثبت حين تُربط بما تعرفه سلفاً (التعلم ذو المعنى).',a:'لكل مفهوم نفسي في محاضرة اليوم اكتب مثالاً من عملك في التوجيه الأسري.',src:'Ausubel (1968), Educational Psychology: A Cognitive View'},
  {t:'اقرأ التغذية الراجعة بعناية',x:'ملاحظات الأستاذ على عملك من أقوى ما يحسّن الأداء، إذا أخبرتك أين أنت وما الخطوة التالية.',a:'افتح آخر واجب مصحّح واكتب ملاحظة واحدة ستطبقها في الواجب القادم.',src:'Hattie & Timperley (2007), Review of Educational Research'},
  {t:'خطة «إذا… فسأفعل» للمذاكرة',x:'ربط المذاكرة بموقف ثابت يرفع احتمال تنفيذها كثيراً مقارنة بالنية العامة.',a:'اكتب: «إذا رجعت من العمل يوم … ذاكرت مساق … ثلاثين دقيقة».',src:'Gollwitzer & Sheeran (2006), Advances in Experimental Social Psychology'},
  {t:'النوم ليلة الامتحان',x:'النوم يساعد على تثبيت ما ذاكرته، والسهر الطويل قبل الامتحان يضر أكثر مما ينفع.',a:'اجعل آخر مراجعة ليلة الامتحان خفيفة، ونم في وقتك.',src:'Diekelmann & Born (2010), Nature Reviews Neuroscience'},
  {t:'اسأل قبل أن تتعثر',x:'طلب التوضيح من الأستاذ مبكراً، في الساعات المكتبية أو بالبريد، يوفر عليك ساعات من الحيرة. والسؤال الجيد نصف العلم.',a:'اكتب سؤالاً واحداً عالقاً في مساق، وأرسله لأستاذه هذا الأسبوع.',src:'أثر مشهور: «حسن السؤال نصف العلم» (يُنسب إلى بعض السلف، ويُذكر في كتب الآداب)'}],
 fin:[
  {t:'ادّخر من الزيادة قبل أن تصل',x:'الالتزام المسبق بادّخار جزء من الزيادات القادمة في الدخل رفع نسب الادخار كثيراً في التجربة، لأنه لا يُشعر بالحرمان.',a:'قرّر الآن نسبة تدّخرها من أي زيادة أو دخل إضافي قادم.',src:'Thaler & Benartzi (2004), Journal of Political Economy'},
  {t:'اجعل الادخار تلقائياً',x:'ما يحدث تلقائياً يستمر، وما يحتاج قراراً كل شهر يتعثر (قوة الخيار الافتراضي).',a:'اضبط تحويلاً تلقائياً للادخار يوم نزول الراتب، قبل أي إنفاق.',src:'Madrian & Shea (2001), Quarterly Journal of Economics'},
  {t:'قسّم المال إلى أوعية',x:'الناس يتعاملون مع المال بحسب «الحساب» الذي وضعوه فيه، فتسمية أوعية للأغراض (طوارئ، زكاة، أسرة) تحمي المال من الإنفاق العابر.',a:'سمِّ ثلاثة أوعية لمالك هذا الشهر، وحدد مبلغ كل وعاء.',src:'Thaler (1999), Journal of Behavioral Decision Making'},
  {t:'القصد في الإنفاق',x:'التوازن بين الإمساك والإسراف أصل في تدبير المال.',a:'راجع أكبر ثلاثة مصروفات غير ضرورية هذا الشهر، واختر واحداً تخففه.',src:'القرآن الكريم، سورة الإسراء، الآية 29'},
  {t:'اكتب الدين وموعده',x:'الأمر بكتابة الدين المؤجل أصل في حفظ الحقوق وتجنب النزاع، ويعين على الوفاء في الموعد.',a:'تأكد أن كل دين لك أو عليك مسجل في الالتزامات بموعده.',src:'القرآن الكريم، سورة البقرة، الآية 282'},
  {t:'تمهّل قبل الشراء غير المخطط',x:'نميل إلى تفضيل المتعة الحاضرة على مصلحتنا بعد قليل (الانحياز للحاضر)، والانتظار يكسر هذا الاندفاع.',a:'ضع أي شراء غير مخطط فوق حد معين في «قائمة الرغبات» يوماً كاملاً قبل القرار.',src:'Laibson (1997), Quarterly Journal of Economics'},
  {t:'الإنفاق على غيرك يسعدك',x:'في التجارب، من أنفق على غيره أو تصدّق شعر بسعادة أكبر ممن أنفق المبلغ نفسه على نفسه.',a:'خصّص مبلغاً صغيراً هذا الأسبوع لصدقة أو هدية لأحد أفراد البيت.',src:'Dunn, Aknin & Norton (2008), Science'},
  {t:'تابع إنفاقك لتبلغ هدفك',x:'متابعة التقدم نحو الهدف وتسجيله ترفع احتمال بلوغه.',a:'افتح «الحركات» وراجع مصروف الأسبوع في دقيقتين.',src:'Harkin et al. (2016), Psychological Bulletin'},
  {t:'الزكاة طهرة ونماء',x:'الزكاة حق في المال يطهّره، فاعرف حولها ونصابها قبل موعدها.',a:'تأكد من تاريخ حول زكاتك في صفحة الزكاة.',src:'القرآن الكريم، سورة التوبة، الآية 103'}],
 grow:[
  {t:'خطة «إذا… فسأفعل»',x:'ربط السلوك المرغوب بموقف محدد يرفع احتمال تنفيذه رفعاً واضحاً مقارنة بالنية العامة.',a:'اكتب لعادة تتعثر فيها: «إذا … فسأفعل …».',src:'Gollwitzer & Sheeran (2006), Advances in Experimental Social Psychology'},
  {t:'تصوّر العائق لا النجاح فقط',x:'تخيّل الهدف ثم العائق الداخلي الذي سيعترضك، ثم خطتك له (WOOP)، أنفع من التفكير الإيجابي وحده.',a:'لهدف هذا الأسبوع: ما العائق الداخلي الأرجح؟ وماذا ستفعل حين يظهر؟',src:'Oettingen (2014), Rethinking Positive Thinking'},
  {t:'العادة تحتاج وقتاً يختلف من شخص لآخر',x:'تتكوّن العادة بتكرارها في سياق ثابت، والمدة تختلف كثيراً من شخص لآخر ومن عادة لأخرى، ولا يضر تفويت يوم واحد.',a:'إن فاتتك عادة أمس فعد إليها اليوم بلا جلد للذات.',src:'Lally, van Jaarsveld, Potts & Wardle (2010), European Journal of Social Psychology'},
  {t:'أحب الأعمال أدومها وإن قل',x:'الاستمرار على القليل خير من الكثير المنقطع، والعبرة بالسير والانضباط.',a:'صغّر عادة كبيرة إلى نسخة تستطيع المداومة عليها كل يوم.',src:'صحيح البخاري (6465)، وصحيح مسلم (783)، عن عائشة رضي الله عنها'},
  {t:'سجّل تقدمك',x:'متابعة التقدم وتسجيله ترفع احتمال بلوغ الهدف، والأثر أكبر حين يُسجَّل فعلاً.',a:'سجّل اليوم ما أنجزته في هدف واحد، ولو خطوة صغيرة.',src:'Harkin et al. (2016), Psychological Bulletin'},
  {t:'الامتنان يغيّر النظرة',x:'من دوّن نعمه بانتظام كان أكثر تفاؤلاً ورضا ممن دوّن متاعبه.',a:'اكتب في اليوميات ثلاث نعم محددة من يومك.',src:'Emmons & McCullough (2003), Journal of Personality and Social Psychology'},
  {t:'الرحمة بالنفس بعد الإخفاق',x:'من عامل نفسه بلطف بعد الخطأ كان أكثر استعداداً للإصلاح والتعلم من غيره.',a:'عن تقصير هذا الأسبوع: اكتب لنفسك ما كنت ستقوله لصديق في الموقف نفسه.',src:'Breines & Chen (2012), Personality and Social Psychology Bulletin'},
  {t:'أهداف تنبع من قيمك',x:'الأهداف المنسجمة مع قيم الشخص يُبذل فيها جهد أدوم وتُحقق أكثر، وتورث رضا أكبر.',a:'اربط هدفك الحالي بقيمة من قيمك في الخطة الشخصية.',src:'Sheldon & Elliot (1999), Journal of Personality and Social Psychology'},
  {t:'هدف محدد صعب بقدر',x:'الهدف المحدد الصعب بقدر معقول، مع متابعة، يرفع الأداء أكثر من «سأبذل جهدي».',a:'حوّل هدفاً عاماً إلى رقم وموعد.',src:'Locke & Latham (2002), American Psychologist'},
  {t:'خاطب نفسك باسمك',x:'الحديث مع النفس بالاسم بدل «أنا» في المواقف المقلقة يعين على ضبط الانفعال والتفكير بهدوء.',a:'في موقف ضاغط اليوم اسأل: «ماذا ينبغي أن يفعل يحيى الآن؟».',src:'Kross et al. (2014), Journal of Personality and Social Psychology'}],
 cont:[
  {t:'المشاعر عالية التنشيط تنتشر',x:'في تحليل آلاف المقالات انتشر ما يثير الدهشة والإعجاب أكثر مما يثير الحزن الهادئ. فلتكن دهشة المعنى لا الإثارة الرخيصة.',a:'افتح منشور الغد بمفارقة أو معلومة تدهش القارئ.',src:'Berger & Milkman (2012), Journal of Marketing Research'},
  {t:'الفائدة العملية تُشارك',x:'الناس يشاركون ما ينفع غيرهم؛ المحتوى العملي القابل للتطبيق من أسباب الانتشار.',a:'اختم منشور اليوم بخطوة عملية واحدة يطبقها القارئ الليلة.',src:'Berger (2013), Contagious'},
  {t:'القصة تفتح القلب للفكرة',x:'القارئ المستغرق في قصة أقل مقاومة لرسالتها وأكثر تأثراً بها.',a:'ابدأ منشوراً قادماً بحالة قصيرة من عملك (بلا بيانات تكشف أصحابها).',src:'Green & Brock (2000), Journal of Personality and Social Psychology'},
  {t:'الملموس يُتذكر',x:'الأفكار التي تبقى في الذاكرة بسيطة ملموسة بمثال محدد، لا عامة مجردة.',a:'استبدل في مسودة اليوم جملة عامة بمثال محدد.',src:'Heath & Heath (2007), Made to Stick'},
  {t:'الكلمة البسيطة أقوى',x:'استعمال الألفاظ المعقدة بلا حاجة يجعل الكاتب يبدو أقل ذكاء عند القارئ لا أكثر.',a:'راجع مسودة اليوم واستبدل كل لفظ ثقيل بأبسط منه.',src:'Oppenheimer (2006), Applied Cognitive Psychology'},
  {t:'البداية تقرر القراءة',x:'القارئ على الشاشة يمسح السطور الأولى ثم يقرر؛ فضع الخلاصة والفائدة في الأعلى.',a:'أعد كتابة السطر الأول من منشور الغد ليحمل الفكرة كلها.',src:'Nielsen (2006), F-Shaped Pattern for Reading Web Content, Nielsen Norman Group'},
  {t:'الصورة تخدم الفكرة',x:'الكلمة مع صورة مناسبة تُفهم وتُتذكر أكثر من الكلمة وحدها، بشرط أن تخدم الصورة المعنى لا الزينة.',a:'اختر لمنشور اليوم صورة أو مخططاً يشرح الفكرة لا يزيّنها فقط.',src:'Mayer (2009), Multimedia Learning'},
  {t:'المصدر يصنع الثقة',x:'مصداقية المصدر من أقوى ما يجعل الرسالة مقنعة، فاذكر مرجعك ولا تنسب ما لم يثبت.',a:'تأكد أن منشور اليوم يذكر مصدره بين الخطين المنقوطين.',src:'Pornpitakpan (2004), Journal of Applied Social Psychology'}]};
const SD_NAME={lib:'المكتبة',learn:'التعلّم الذاتي',uni:'الدراسة الجامعية',fin:'الإدارة المالية',grow:'النمو الشخصي',cont:'المحتوى والنشر',make:'صناعة المعرفة'};
const SD_FIELD={lib:'البحث العلمي ومناهجه',learn:'علم النفس',uni:'البحث العلمي ومناهجه',fin:'الاقتصاد وإدارة الأعمال',grow:'التنمية البشرية',cont:'التنمية البشرية',make:'البحث العلمي ومناهجه'};
const SD_OFF={lib:0,learn:3,uni:5,fin:7,grow:2,cont:4,make:9};
const SD_PRIV={fin:1,grow:1}; /* لا يُرسل سياقها إلى الذكاء */
function sdBank(s){return s==='make'?AU_TIPS.map(x=>({t:x[0],x:x[1],a:'',src:x[2]})):SD_TIPS[s]||[]}
function sdDOY(){const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/DAY)}
function sdTip(s){const B=sdBank(s);if(!B.length)return null;const alt=(S.sdAlt||{})[s]||0,i=(sdDOY()+SD_OFF[s]+alt)%B.length,P=(PREFS.sdTip||{})[s],d=ymd(Date.now());return {i,tip:B[i],ap:P&&P.d===d&&P.i===i?P:null}}
function sdCtx(s){try{if(s==='lib')return 'فوائده '+S.items.filter(i=>!isVault(i)).length+'، وفي «للفرز» '+S.items.filter(i=>i.field==='صندوق الأفكار'&&i.notebook==='للفرز').length;
 if(s==='learn')return 'مراجعات مستحقة اليوم '+srsQueue('').total+'، وبرامج تعليمية غير مكتملة '+lpIncomplete().length;
 if(s==='uni')return 'يدرس بكالوريوس علم النفس التطبيقي بجامعة العين، وطالب دكتوراه في المرافعات المدنية بجامعة القاهرة';
 if(s==='cont'){const w=pwCur();return w?'منشورات الأسبوع: '+w.slots.filter(x=>x.st==='draft').length+' بانتظار الاعتماد، و'+w.slots.filter(x=>x.st==='done').length+' نُشر':'لم تُجهّز منشورات الأسبوع بعد'}
 if(s==='make'){const pr=auCurPr();return 'مشروعه الحالي «'+(pr?pr.p:'')+'»، وكتب هذا الأسبوع '+auLogSum(auWk0(),auWk0()+7*DAY).w+' كلمة'}}catch(e){}return ''}
const SD_BUSY={},SD_FAIL={};
async function sdTipAI(s){if(!S.aiOn||SD_BUSY[s]||SD_FAIL[s]===ymd(Date.now())+':'+((S.sdAlt||{})[s]||0))return;const T=sdTip(s);if(!T||T.ap)return;SD_BUSY[s]=1;
 try{const j=await aiJ('sectip',{sec:SD_NAME[s],t:T.tip.t,x:T.tip.x,src:T.tip.src,ctx:SD_PRIV[s]?'':sdCtx(s)});if(j&&j.a){PREFS.sdTip=PREFS.sdTip||{};PREFS.sdTip[s]={d:ymd(Date.now()),i:T.i,a:j.a,sk:j.sk||''};await prefsSave();if(document.querySelector('.sdtip[data-s="'+s+'"]'))render()}else SD_FAIL[s]=ymd(Date.now())+':'+((S.sdAlt||{})[s]||0)}catch(e){SD_FAIL[s]=ymd(Date.now())+':'+((S.sdAlt||{})[s]||0)}SD_BUSY[s]=0}
function sdTipCard(s){const T=sdTip(s);if(!T)return '';const x=T.tip,a=T.ap?T.ap.a:'',saved=S.items.some(i=>i.source_app==='sdtip'&&i.title===x.t);
 if(!T.ap&&S.aiOn&&s!=='fin')setTimeout(()=>sdTipAI(s),700);
 if(s==='fin'&&typeof finTipNow==='function'){let P=null;try{P=finTipNow()}catch(e){}if(P&&P.t)return `<div class="card sdtip" data-s="fin" data-sdfk="fin:tip" data-sdfd="1" data-sdfs="${esc(x.t)}"><div class="sdth"><b>💡 نصيحة اليوم</b></div><h3>${esc(x.t)}</h3><p>${esc(x.x)}</p><div class="sdtap"><small>من بياناتك اليوم · ${esc(P.h||'')}</small><p>${esc(P.t)}</p></div><small class="sdsrc">📚 ${esc(x.src)}</small><div class="sdtb"><button type="button" class="btn g sdsv" data-act="fn_adv">💬 اسأل المستشار المالي الذكي</button>${S.aiOn?`<button type="button" class="btn g" data-act="tip_new" ${FIN.tipBusy?'disabled':''}>${FIN.tipBusy?'يفكّر…':'🔄 نصيحة مالية أخرى'}</button>`:''}</div><div class="sdtb" style="margin-top:6px"><button type="button" class="btn g sdsv" data-act="sd_tsave" data-s="fin" ${saved?'disabled':''}>${saved?'✓ محفوظة في مكتبتك':'⭐ احفظها فائدة'}</button><button type="button" class="btn g" data-act="sd_tnext" data-s="fin">↻ غيرها</button></div></div>`}
 return `<div class="card sdtip" data-s="${s}" data-sdfk="${s}:tip" data-sdfd="1" data-sdfs="${esc(x.t)}"><div class="sdth"><b>💡 نصيحة اليوم</b></div>
 <h3>${esc(x.t)}</h3><p>${esc(x.x)}</p>
 <div class="sdtap"><small>${a?'تطبيقك اليوم':'جرّب اليوم'}</small><p>${esc(a||x.a||'طبّقها في موقف واحد من يومك، ثم سجّل ما لاحظت.')}</p>${T.ap&&T.ap.sk?`<small class="muted">المهارة: ${esc(T.ap.sk)}</small>`:''}${!a&&S.aiOn&&x.a?'<small class="muted">… يصوغ الكوتش تطبيقها على حالك</small>':''}</div>
 <small class="sdsrc">📚 ${esc(x.src)}</small>
 <div class="sdtb"><button type="button" class="btn g sdsv" data-act="sd_tsave" data-s="${s}" ${saved?'disabled':''}>${saved?'✓ محفوظة في مكتبتك':'⭐ احفظها فائدة'}</button><button type="button" class="btn g" data-act="sd_tnext" data-s="${s}">↻ غيرها</button></div></div>`}
function sdIns(h,c){let k=-1,p=-1;for(let n=0;n<2;n++){p=h.indexOf('class="card',p+1);if(p<0)break;k=p}if(p<0||k<0)return h+c;const s=h.lastIndexOf('<',k);return s<0?h+c:h.slice(0,s)+c+h.slice(s)}
const sdN=n=>'<bdi dir="ltr">'+(+n||0).toLocaleString('en-US')+'</bdi>';
/* أجزاء اللوحة */
function sdHero(s,sub,T){return `<div class="card sdhero"><div class="sdhh"><span class="sdic">${MENU_IC[SD_NAME[s]]||'📊'}</span><div><b>لوحة ${SD_NAME[s]}</b>${sub?`<small>${sub}</small>`:''}</div></div>
 <div class="sdtiles">${T.map(([n,l,act,ex])=>`<button type="button" class="sdtl" ${act?`data-act="${act}"${ex||''}`:'disabled'}><b>${typeof n==='number'?sdN(n):n}</b><small>${l}</small></button>`).join('')}</div></div>`}
function sdAtt(L,s){return `<div class="card sdatt" data-sdfk="${s}:att" data-sdfd="1" data-sdfs="${L.length?L.length+(L.length===1?' أمر':' أمور'):'لا شيء الآن'}"><div class="sdsec">🔔 يحتاج انتباهك</div>${L.length?L.map(([e,t,act,ex])=>`<button type="button" class="sdar" data-act="${act}"${ex||''}><span>${e}</span><b>${t}</b><i>${ic('chev')}</i></button>`).join(''):'<div class="sdok">✓ لا شيء ينتظرك الآن</div>'}</div>`}
function sdRecent(ttl,L,s){return L.length?`<div class="card sdrec" data-sdfk="${s}:rec" data-sdfd="0" data-sdfs="آخر ${L.length}"><div class="sdsec">🕘 ${ttl}</div>${L.map(([t,sub,act,ex])=>`<button type="button" class="sdrr" ${act?`data-act="${act}"${ex||''}`:'disabled'}><b>${esc(t)}</b><small>${esc(sub)}</small></button>`).join('')}</div>`:''}
function sdDoors(ttl){return `<div class="sec sdds"><span>${ttl||'الفروع'}</span></div>`}
const sdRel=t=>{try{return relT(t)}catch(e){return ''}};

/* المكتبة */
function vLibD(){const now=Date.now(),L=S.items.filter(i=>!isVault(i)),wk=L.filter(i=>+i.created>now-7*DAY).length,mo=L.filter(i=>+i.created>now-30*DAY).length,libs=new Set(L.map(i=>i.field)).size,fav=L.filter(i=>i.fav).length,
 srt=L.filter(i=>i.field==='صندوق الأفكار'&&i.notebook==='للفرز').length,fu=L.filter(i=>i.field==='صندوق الأفكار'&&i.notebook===FU_NB).length,box=L.filter(i=>i.field==='صندوق الأفكار').length;let ib=0;try{ib=ibxRows().reduce((s,r)=>s+(r.v||1),0)}catch(e){}
 const att=[];if(srt)att.push(['🗂',sdN(srt)+' فائدة في «للفرز» تنتظر التصنيف','sd_srt']);if(fu)att.push(['🔔',sdN(fu)+' فكرة للمتابعة','drw_go',' data-k="fu" data-v=""']);if(ib)att.push(['📥',sdN(ib)+' في الوارد','drw_go',' data-k="nav" data-v="inbox"']);
 const R=L.filter(i=>i.field!=='صندوق الأفكار').sort((a,b)=>(+b.created||0)-(+a.created||0)).slice(0,5).map(i=>[i.title||autoTitle(i.text),i.field+(i.notebook?' › '+i.notebook:'')+' · '+sdRel(+i.created),'open',` data-id="${i.id}"`]);
 const doors=[['nav','lib','📝','فوائدي','كل الفوائد بالبحث والتصفية'],['act','fav_open','⭐','المفضلة',sdN(fav)+' فائدة'],['nav','map','🗂','المكتبات',sdN(libs)+' مكتبة ورفوفها'],['box','','💡','صندوق الأفكار',sdN(box)+' فكرة'],['act','lab_open_list','🧪','مختبر الأفكار','تقييم الأفكار وربطها وتحويلها'],['fu','','🔔','أفكار للمتابعة',sdN(fu)+' فكرة']];
 return sdHero('lib','مكتبتك بنظرة واحدة',[[L.length,'فائدة','tab',' data-t="lib"'],[wk,'هذا الأسبوع'],[mo,'هذا الشهر'],[libs,'مكتبة','tab',' data-t="map"']])+sdAtt(att,'lib')+sdTipCard('lib')+sdRecent('آخر ما قيّدته',R,'lib')
 +sdDoors()+`<div class="${navCls('sd')}">${doors.map(([k,v,e,t,sub])=>`<button class="setrow" data-act="drw_go" data-k="${k}" data-v="${v}"><span class="sei">${e}</span><span class="set"><b>${t}</b><small>${sub}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`}

/* التعلّم الذاتي */
function sdLearn(){let q={total:0},due=0,mem=0,inc=[],progs=[],weps=0,rec=[],lect=0;const now=Date.now();
 try{q=srsQueue('')}catch(e){}try{due=dueCards().length}catch(e){}try{mem=memItems().filter(i=>(i.mem.due||0)<=now).length}catch(e){}try{inc=lpIncomplete(now)}catch(e){}try{lect=lcList().filter(x=>x.st==='rev').length}catch(e){}
 try{progs=lpProgs();progs.forEach(p=>lpEps(p).forEach(e=>{if(e.st==='done'&&e.dt){if(e.dt>now-7*DAY)weps++;rec.push([e.t||e.title||'حلقة',(p.title||'')+' · '+sdRel(e.dt),'sd_lp',` data-id="${p.id}"`,e.dt])}}))}catch(e){}
 rec=rec.sort((a,b)=>b[4]-a[4]).slice(0,4).map(x=>x.slice(0,4));
 const att=[];if(q.total)att.push(['🔁',sdN(q.total)+' مراجعة مستحقة اليوم','tab',' data-t="review"']);if(mem)att.push(['📖',sdN(mem)+' نصاً للتسميع اليوم','ln_sec',' data-p="memo"']);if(inc.length)att.push(['▶️',sdN(inc.length)+' برنامجاً لم تكمله منذ مدة','ln_sec',' data-p="prog"']);if(lect)att.push(['🎧',sdN(lect)+' محاضرة تنتظر مراجعتك','ln_sec',' data-p="lect"']);
 return sdHero('learn','مراجعاتك وبرامجك وتقدّمك',[[q.total,'مراجعة اليوم','tab',' data-t="review"'],[due,'بطاقة مستحقة','ln_sec',' data-p="cards"'],[weps,'حلقة هذا الأسبوع','ln_sec',' data-p="prog"'],[progs.length,'برنامجاً','ln_sec',' data-p="prog"']])+sdAtt(att,'learn')+sdTipCard('learn')+sdRecent('آخر ما أتممته',rec,'learn')}
{const _v=vLearn;vLearn=function(){const h=_v.apply(this,arguments);if(S.lnSec&&S.lnSec!=='rev')return h;return sdLearn()+h}}

/* المحتوى والنشر */
vCont=function(){const pq=S.items.filter(i=>i.lab&&i.lab.pubq&&i.lab.st==='post').length,w=pwCur(),n=k=>w?w.slots.filter(s=>s.st===k).length:0;
 const row=(act,ico,t,sub,ex)=>`<button class="setrow" data-act="${act}"${ex||''}><span class="sei">${ico}</span><span class="set"><b>${t}</b><small>${sub}</small></span><span class="sech">${ic('chev')}</span></button>`;
 const att=[];if(!w)att.push(['✍️','منشورات الأسبوع لم تُجهّز بعد','pw_open']);if(n('draft'))att.push(['✓',sdN(n('draft'))+' منشور بانتظار اعتمادك','pw_open']);if(n('err'))att.push(['↻',sdN(n('err'))+' تعثّر تجهيزه','pw_open']);if(pq)att.push(['💡',sdN(pq)+' فكرة قررت نشرها','lab_list',' data-s="post"']);
 const R=w?w.slots.filter(s=>s.st==='done').sort((a,b)=>(+b.pat||0)-(+a.pat||0)).slice(0,4).map(s=>{const i=S.items.find(x=>x.id===s.id);return i?[i.title||autoTitle(i.text),'نُشر'+(s.pat?' · '+sdRel(s.pat):''),'open',` data-id="${i.id}"`]:null}).filter(Boolean):[];
 return sdHero('cont',w?'منشورات الأسبوع من السبت '+nf({day:'numeric',month:'long'}).format(pwDate(w,0)):'منشورات الأسبوع، والمنصات، والإحصاءات',[[w?w.slots.filter(s=>s.id&&s.st!=='skip'&&s.st!=='empty').length:0,'منشور هذا الأسبوع','pw_open'],[n('draft'),'بانتظار اعتمادك','pw_open'],[n('ok'),'معتمد','pw_open'],[n('done'),'نُشر','pw_open']])
 +pwTodayCard().replace('<div class="card pwtd','<div data-sdfk="cont:today" data-sdfd="0" data-sdfs="منشور اليوم" class="card pwtd')+(w?'':pwStudioCard())+sdAtt(att,'cont')+sdTipCard('cont')+sdRecent('آخر ما نُشر',R,'cont')
 +`${vwBar('المنصات','nav','cont',VW_NAV,'list')}<div class="${navCls('cont')}">${PLATS.map(p=>row('st_sec',brandIc(p.k),p.t,plCount(p.k)||p.sub,` data-p="pl_${p.k}"`)).join('')}</div>
 <div class="sec"><span>الأدوات</span></div><div class="${navCls('cont')}">${row('pw_open','✍️','منشورات الأسبوع','7 منشورات من فوائدك بنسب المحاور، ومراجعتها واعتمادها')}${row('st_sec','✨','التوليد بالذكاء','كابشن، كاروسيل، نص ريل، مقال، مخطط محاضرة من الفوائد المحددة',' data-p="gen"')}
 ${row('st_sec','📤','النشر المباشر وسجل ما نُشر','من أي فائدة إلى المنصات مباشرة',' data-p="pub"')}
 ${row('lab_list','💡','أفكار قررتَ نشرها',pq?pq+' فكرة من مختبر الأفكار، وتتقدّم في دفعة الأسبوع':'ما تحوّله في المختبر إلى «منشور» يظهر هنا',' data-s="post"')}
 ${row('st_open','📊','الإحصاءات','المتابعون، والإرسال لكل 1000 وصول، والأفضل والأضعف، وتجربة الأوقات')}
 ${row('pub_doc','📜','سياسة النشر ومنهجيته','المحاور ونسبها، الجدول والأوقات، الضوابط التحريرية')}
 ${row('set_sec','🔗','الحسابات المربوطة','ربط إنستغرام وإكس للنشر المباشر، وحالة الربط',' data-p="svc"')}</div>`};

/* صناعة المعرفة */
function sdMake(){let P=[],wk={w:0,n:0},st=0,nx=null,pr=null;try{P=auProjects();wk=auLogSum(auWk0(),auWk0()+7*DAY);st=auStreak();pr=auCurPr();nx=auTLNext(pr)}catch(e){}const W=auW(),td=ymd(Date.now());
 const act=P.filter(p=>{const s=auSt(p.k).stage;return s>=1&&s<6}).length,ready=P.filter(p=>auSt(p.k).stage===6).length;
 const att=[];if(nx&&nx.d<td)att.push(['⏰','محطة متأخرة: '+esc(nx.t),'auc_tl']);else if(nx)att.push(['🗓','المحطة القادمة: '+esc(nx.t)+' · حتى '+esc(auDt(nx.d)),'auc_tl']);
 if(!(W.log[td]&&(W.log[td].w||W.log[td].m))&&W.on)att.push(['✍️','لم تكتب اليوم بعد · جلستك '+esc(W.hm),'auc_sess']);
 try{const B=auBal(auWk0(),auWk0()+7*DAY);if(B.eps+B.fw>=5&&B.words<300)att.push(['⚖️','الميزان مائل إلى التعلّم هذا الأسبوع','st_sec',' data-p="auth"'])}catch(e){}
 const R=S.items.filter(i=>i.field===AUTH_LIB).sort((a,b)=>(+b.created||0)-(+a.created||0)).slice(0,4).map(i=>[i.title||autoTitle(i.text),String(i.topic||'').split('>')[0].trim()+' · '+sdRel(+i.created),'open',` data-id="${i.id}"`]);
 return sdHero('make',pr?'المشروع الحالي: '+esc(pr.p):'التأليف وأدوات الإنتاج',[[wk.w,'كلمة هذا الأسبوع','st_sec',' data-p="auth"'],[wk.n,'جلسة كتابة','st_sec',' data-p="auth"'],[act,'مشروعاً قيد العمل','st_sec',' data-p="auth"'],[ready,'جاهز','st_sec',' data-p="auth"']])
 +sdAtt(att,'make')+sdTipCard('make')+sdRecent('آخر ما كتبته في مشاريعك',R,'make')}
{const _v=vStudio;vStudio=function(){if(S.stSec)return _v.apply(this,arguments);const c=contHubCard;contHubCard=()=>'';let h='';try{h=_v.apply(this,arguments)}finally{contHubCard=c}return sdMake()+h}}

/* النصيحة في اللوحات القائمة: المالية والدراسة والنمو */
{const _g=vGrow;vGrow=function(){const h=_g.apply(this,arguments);return S.grSec?h:sdIns(h,sdTipCard('grow'))}}
/* المالية: النصيحة تُلحق ببطاقة «يحتاج انتباهك» من 15e-fin-batch.js */
{const _u=vUni;vUni=function(){const h=_u.apply(this,arguments);try{const sp=uniSelP();if((S.uniSec||'dash')==='dash'&&!S.crs&&!(sp&&sp.thesis))return sdIns(h,sdTipCard('uni'))}catch(e){}return h}}

/* عنوان أعلى الصفحة يتبع القسم */
const sdIsCont=()=>S.tab==='studio'&&(['cont','gen','pub'].includes(S.stSec)||/^pl_/.test(S.stSec||''));
function sdTitle(T){if(S.tab==='studio')return sdIsCont()?'المحتوى والنشر':'صناعة المعرفة';if(S.tab==='grow')return 'النمو الشخصي';if(S.tab==='libd')return 'المكتبة';return T[S.tab]}

Object.assign(A,{
 sd_tnext:d=>{S.sdAlt=S.sdAlt||{};S.sdAlt[d.s]=(S.sdAlt[d.s]||0)+1;render()},
 sd_tsave:d=>{const T=sdTip(d.s);if(!T)return;const x=T.tip,a=T.ap?T.ap.a:'';sheetCapture(null,{title:x.t,text:x.x+(a?'\n\nتطبيقي: '+a:x.a?'\n\nالتطبيق: '+x.a:''),field:SD_FIELD[d.s],source:x.src,source_app:'sdtip'})},
 sd_lp:d=>{S.lnSec='prog';S.lpId=d.id;S.lpSum=null;render();window.scrollTo(0,0)},
 sd_srt:()=>{const y=window.scrollY;S.fieldF='صندوق الأفكار';S.nbF='للفرز';S.q='';A.tab({t:'lib'});S.from={t:'libd',y};render()}});
{const _t=A.tab;A.tab=function(d){if(d&&d.t==='cont'){S.stSec='cont';return _t.call(this,Object.assign({},d,{t:'studio'}))}if(d&&d.t==='studio'&&sdIsCont()&&tabsSel().includes('cont'))S.stSec='';return _t.apply(this,arguments)}}
{const _g=A.drw_go;A.drw_go=function(d){if(d&&d.k==='nav'&&d.v==='studio')S.stSec='';if(d&&d.k==='nav'&&d.v==='learn')S.lnSec='';return _g.apply(this,arguments)}}

/* طيّ البطاقات الكبيرة (اختيار يحيى أ): العدادات ثابتة، و«يحتاج انتباهك» والنصيحة مفتوحتان أول مرة، و«آخر ما أُنجز» والبطاقات الكبيرة مطوية أول مرة، وتتذكّر كل بطاقة حالها */
function sdfGet(){try{return JSON.parse(localStorage.getItem('sdFold')||'{}')}catch(e){return {}}}
function sdFoldApply(){const F=sdfGet();document.querySelectorAll('.card[data-sdfk]').forEach(c=>{if(c.dataset.sdfp)return;c.dataset.sdfp='1';c.dataset.gf='1';const k=c.dataset.sdfk,open=k in F?!!F[k]:c.dataset.sdfd!=='0',h=c.firstElementChild;
 if(h){const m=document.createElement('small');m.className='sdfsum';m.textContent=c.dataset.sdfs||'';h.appendChild(m)}
 const b=document.createElement('button');b.type='button';b.className='sdfbt';b.dataset.act='sd_fold';b.dataset.k=k;b.innerHTML=ic('chev');b.setAttribute('aria-label','اطوِ البطاقة أو افتحها');b.setAttribute('aria-expanded',open?'true':'false');c.appendChild(b);c.classList.toggle('sdfold',!open)})}
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{sdFoldApply()}catch(e){}return x}}
Object.assign(A,{sd_fold:(d,el)=>{const c=el.closest('.card');if(!c)return;const open=c.classList.contains('sdfold');c.classList.toggle('sdfold',!open);el.setAttribute('aria-expanded',open?'true':'false');const F=sdfGet();F[d.k]=open?1:0;try{localStorage.setItem('sdFold',JSON.stringify(F))}catch(e){}}});
