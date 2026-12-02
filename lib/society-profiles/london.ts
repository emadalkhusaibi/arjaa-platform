import type {SocietyProfile} from './types';

// Sources (checked 29 Nov 2026):
// - OSAL “London, sorted.” guide (17 pages, October 2026), linked from @osal_london's bio
// - instagram.com/osal_london (bio, highlights, posts of 15 Oct 2026)
// - @ossm_uk, 11 Nov 2026: the London association took part in the central National Day 282 celebration
// - British Omani Society: 27 Feb 2026 (Ramadan iftar) and 12 Dec 2024 (National Day gathering)
// - Omani Cultural Attaché, “Student advisory council and student associations” (aims of UK associations)
// Facts only. The guide notes its information is general; check details with the official source.

const GUIDE='https://drive.google.com/file/d/13fDGHL1Aa6gWsUbUnr18sSu3WTcnzwA_/view';
const b=(en:string,ar:string)=>({en,ar});

export const londonProfile:SocietyProfile={
 tagline:b('A new city, and a start that deserves to be easier.','مدينة جديدة، وبداية تستاهل تكون أسهل.'),
 facts:[
  {value:'2,200+',label:b('Followers on Instagram','متابع على إنستغرام')},
  {value:'17',label:b('Pages in “London, sorted.”','صفحة في دليل «⁦London, sorted.⁩»')},
  {value:'6',label:b('Steps for your first week','خطوات لأسبوعك الأول')},
  {value:'40 min',label:b('Heathrow to central London on the Elizabeth line','من هيثرو إلى وسط لندن بخط Elizabeth')},
 ],
 about:[
  b('The Omani Student Association in London brings together Omani students studying in the capital, from first-year undergraduates to PhD researchers and their families.',
    'تجمع جمعية الطلبة العُمانيين في لندن الطلبة العُمانيين الدارسين في العاصمة، من طلبة السنة الأولى إلى باحثي الدكتوراه وعائلاتهم.'),
  b('In October 2026 it published “London, sorted.”, a short guide written for students coming from Oman, covering housing, banks, transport and life in the city, so the start is easier.',
    'وفي أكتوبر 2026 أصدرت الجمعية دليل «⁦London, sorted.⁩» للطالب العُماني في لندن، ويجمع معلومات السكن والبنوك والمواصلات والحياة في المدينة، لتكون البداية أسهل.'),
  b('Like every Omani student association in the UK, it works under the supervision of the Omani Cultural Attaché in London.','وكسائر جمعيات الطلبة العُمانيين في المملكة المتحدة، تعمل الجمعية تحت إشراف الملحقية الثقافية العُمانية في لندن.'),
 ],
 pillars:[
  {title:b('Settle in','الاستقرار'),text:b('Helping new scholars find their feet in British life, from the first week onwards.','مساعدة الطلبة الجدد على التأقلم مع الحياة في بريطانيا منذ الأسبوع الأول.')},
  {title:b('Celebrate Oman','الاحتفاء بعُمان'),text:b('National Day, Ramadan iftars and gatherings that keep students close to home.','اليوم الوطني والإفطارات الرمضانية واللقاءات التي تُبقي الطلبة قريبين من الوطن.')},
  {title:b('Share the culture','نشر الثقافة'),text:b('Introducing Omani culture and history to the city through events like LiveOman.','التعريف بالثقافة والتاريخ العُماني في المدينة عبر فعاليات مثل LiveOman.')},
 ],
 quote:{
  text:b('London has one of Europe’s largest Arab and Muslim communities. Home is closer than you think.','تضم لندن واحدة من أكبر الجاليات العربية والمسلمة في أوروبا. الوطن أقرب مما تظن.'),
  by:b('From “London, sorted.”, the association’s guide','من دليل «⁦London, sorted.⁩» الصادر عن الجمعية'),
 },
 join:{steps:[
  {title:b('Follow @osal_london','تابع ‎@osal_london'),text:b('Events, gatherings and registration links are announced on Instagram first.','تُعلن الفعاليات واللقاءات وروابط التسجيل أولاً عبر إنستغرام.'),href:'https://www.instagram.com/osal_london/',cta:b('Follow on Instagram','تابع على إنستغرام')},
  {title:b('Read “London, sorted.”','اقرأ «⁦London, sorted.⁩»'),text:b('Everything for your first weeks: visa, SIM, GP, housing, bank and the Tube.','كل ما تحتاجه في أسابيعك الأولى: التأشيرة والشريحة والطبيب والسكن والبنك والمترو.'),href:GUIDE,cta:b('Open the guide','افتح الدليل')},
  {title:b('Ask Omani students first','اسأل الطلبة العُمانيين أولاً'),text:b('Graduating students pass rooms on through Omani society WhatsApp groups. Say hello through the form below.','يمرر الطلبة المتخرجون غرفهم عبر مجموعات الواتساب الخاصة بالجمعية. تواصل معنا عبر النموذج أدناه.'),href:'#contact',cta:b('Get in touch','تواصل الآن')},
 ]},
 events:[
  {id:'national-day-282',title:b('National Day 282 central celebration','الحفل المركزي لليوم الوطني 282'),date:'2026-11-21',time:'12:00',venue:b('The Sheridan, Manchester','The Sheridan، مانشستر'),
   summary:b('The UK’s central National Day celebration, hosted in Manchester with the Omani student associations of London, Leeds, Bristol, Sheffield and Huddersfield, under the patronage of H.E. Ambassador Badr Al Mantheri.','الحفل المركزي لليوم الوطني في المملكة المتحدة، استضافته مانشستر بمشاركة جمعيات الطلبة العُمانيين في لندن وليدز وبريستول وشيفيلد وهادرسفيلد، تحت رعاية سعادة السفير بدر بن محمد المنذري.'),
   href:'https://www.instagram.com/ossm_uk/',cta:b('See the celebration','شاهد الحفل'),source:b('Instagram @ossm_uk, 11 Nov 2026','إنستغرام ‎@ossm_uk، 11 نوفمبر 2026')},
  {id:'iftar-2026',title:b('Ramadan iftar for Omani students','إفطار رمضاني للطلبة العُمانيين'),date:'2026-02-27',venue:b('British Omani Society, 34 Sackville Street','الجمعية البريطانية العُمانية، 34 Sackville Street'),
   summary:b('An iftar for Omani students from across the UK, organised with the British Omani Society and the Cultural Attaché of the Embassy of Oman.','إفطار للطلبة العُمانيين من مختلف أنحاء المملكة المتحدة، بالتعاون مع الجمعية البريطانية العُمانية والملحقية الثقافية بسفارة سلطنة عُمان.'),
   href:'https://www.britishomani.org/news/bos/omani-students-come-together-for-ramadan-at-the-british-omani-society-iftar',cta:b('Read the report','اقرأ التقرير'),source:b('British Omani Society, 27 Feb 2026','الجمعية البريطانية العُمانية، 27 فبراير 2026')},
 ],
 guide:{
  title:b('London, sorted.','⁦London, sorted.⁩'),href:GUIDE,pages:17,year:'2026/2027',
  emergency:[
   {number:'999',label:b('Police, ambulance or fire. Emergencies only','الشرطة أو الإسعاف أو الإطفاء، للطوارئ فقط')},
   {number:'111',label:b('Urgent medical advice, day or night','استشارة طبية عاجلة ليلاً ونهاراً')},
   {number:'101',label:b('Police, when it is not an emergency','الشرطة في الحالات غير الطارئة')},
   {number:'+44 7503 339995',label:b('Cultural Attaché emergency WhatsApp','واتساب الطوارئ في الملحقية الثقافية')},
  ],
  checklist:{title:b('Your first week, in this order','أسبوعك الأول، بهذا الترتيب'),items:[
   b('Set up your eVisa before you fly: its share code proves your visa to your landlord, bank and university','فعّل التأشيرة الإلكترونية قبل السفر: رمز المشاركة يثبت تأشيرتك للمؤجر والبنك والجامعة'),
   b('Tap your bank card to travel: the Elizabeth line from Heathrow takes about 40 minutes','استخدم بطاقتك البنكية للتنقل: خط Elizabeth من هيثرو يستغرق نحو 40 دقيقة'),
   b('Get a UK SIM on day one: a 30-day plan with no contract','احصل على شريحة بريطانية في اليوم الأول: باقة 30 يوماً بلا عقد'),
   b('Enrol and ask your university for a bank letter','سجّل في الجامعة واطلب خطاب البنك'),
   b('Open your bank account: it can take up to three weeks, so start early','افتح حسابك البنكي: قد يستغرق حتى ثلاثة أسابيع، فابدأ مبكراً'),
   b('Register with a GP: free, and takes ten minutes online','سجّل لدى طبيب عام: مجاناً وخلال عشر دقائق عبر الإنترنت'),
  ]},
  topics:[
   {id:'arrive',label:b('First week','الأسبوع الأول'),heading:b('Before you leave Oman','قبل أن تغادر عُمان'),groups:[
    {title:b('Pack and prepare','التحضير والتجهيز'),items:[
     {title:b('Tell your Omani bank','أبلغ بنكك في عُمان'),text:b('Switch on international payments, and bring about £200 in cash.','فعّل المدفوعات الدولية، واحمل نحو 200 جنيه نقداً.')},
     {title:b('Carry your letters','احمل خطاباتك'),text:b('Keep your offer and scholarship letters in your hand luggage.','احتفظ بخطاب القبول وخطاب الابتعاث في حقيبة اليد.')},
     {title:b('Leave the adapters','لا حاجة للمحوّلات'),text:b('UK plugs are the same as in Oman.','المقابس في بريطانيا مثل عُمان.')},
     {title:b('Scholarship students','الطلبة المبتعثون'),text:b('Message the Cultural Attaché the day you land.','راسل الملحقية الثقافية يوم وصولك.')},
    ]},
    {title:b('From Heathrow','من مطار هيثرو'),items:[
     {title:b('Elizabeth line','خط Elizabeth'),meta:b('≈ 40 min','نحو 40 دقيقة'),text:b('The best mix of speed and price.','أفضل توازن بين السرعة والسعر.')},
     {title:b('Piccadilly line','خط Piccadilly'),meta:b('≈ 1 h','نحو ساعة'),text:b('Cheapest, but hard with big suitcases.','الأرخص، لكنه صعب مع الحقائب الكبيرة.')},
     {title:b('Pre-booked car','سيارة محجوزة مسبقاً'),text:b('Worth it with family or lots of luggage. Book ahead.','مناسبة مع العائلة أو الأمتعة الكثيرة، واحجزها مسبقاً.')},
    ]},
   ]},
   {id:'visa',label:b('Visa','التأشيرة'),heading:b('Your visa rules','قواعد تأشيرتك'),intro:b('Your Student visa comes with conditions. Breaking them can end your visa, so know them from day one.','تأشيرة الطالب لها شروط، ومخالفتها قد تنهي التأشيرة، فاعرفها من اليوم الأول.'),groups:[
    {title:b('You can','يمكنك'),items:[
     {title:b('Study at the university that sponsors you','الدراسة في الجامعة الكفيلة')},
     {title:b('Work up to 20 hours a week in term time','العمل حتى 20 ساعة أسبوعياً خلال الفصل'),text:b('Below degree level: 10 hours. Full-time in official holidays.','10 ساعات لما دون البكالوريوس، ودوام كامل في العطلات الرسمية.')},
     {title:b('Use the NHS','استخدام خدمات NHS'),text:b('Your health surcharge is already paid.','رسوم الرعاية الصحية مدفوعة مع التأشيرة.')},
     {title:b('Travel abroad and return while your visa is valid','السفر والعودة ما دامت التأشيرة سارية')},
    ]},
    {title:b('You cannot','لا يمكنك'),items:[
     {title:b('Be self-employed or freelance','العمل الحر'),text:b('Including most delivery apps.','بما في ذلك معظم تطبيقات التوصيل.')},
     {title:b('Work over your weekly limit, even once','تجاوز ساعات العمل الأسبوعية ولو مرة')},
     {title:b('Work as a professional sportsperson or coach','العمل كرياضي أو مدرب محترف')},
     {title:b('Claim UK benefits (public funds)','الحصول على الإعانات الحكومية')},
    ]},
    {title:b('Keep your visa safe','حافظ على تأشيرتك'),items:[
     {title:b('Attend and engage','الحضور والمشاركة'),text:b('Universities must report students who stop engaging.','تلتزم الجامعات بالإبلاغ عن الطلبة المنقطعين.')},
     {title:b('Keep your UKVI account up to date','حدّث حسابك في UKVI'),text:b('New passport, address, phone and email.','جواز السفر الجديد والعنوان والهاتف والبريد.')},
     {title:b('Talk before you change anything','استشر قبل أي تغيير'),text:b('Speak to your international office and the Cultural Attaché before changing, pausing or withdrawing.','تحدث مع مكتب الطلبة الدوليين والملحقية قبل تغيير التخصص أو التأجيل أو الانسحاب.')},
     {title:b('Know your end date','اعرف تاريخ انتهاء التأشيرة'),text:b('It is on your eVisa.','تجده في التأشيرة الإلكترونية.')},
    ]},
   ],note:b('After you graduate, the Graduate visa lets you stay and work for 2 years if you apply by 31 December 2026, or 18 months from 1 January 2027 (3 years after a PhD). Scholarship students should check their sponsorship terms first. Full rules at gov.uk/student-visa.','بعد التخرج، تتيح تأشيرة الخريجين البقاء والعمل لمدة سنتين لمن يقدّم حتى 31 ديسمبر 2026، أو 18 شهراً اعتباراً من 1 يناير 2027 (3 سنوات بعد الدكتوراه). وعلى الطلبة المبتعثين مراجعة شروط الابتعاث أولاً. التفاصيل في gov.uk/student-visa.')},
   {id:'phone',label:b('Phone & SIM','الهاتف'),heading:b('Phone and SIM card','الهاتف والشريحة'),intro:b('Get a UK number on day one: you need it for your bank, your university and your landlord. The best start is a 30-day SIM-only plan: no contract, no credit check and no UK bank account needed.','احصل على رقم بريطاني في اليوم الأول، فستحتاجه للبنك والجامعة والمؤجر. أفضل بداية باقة SIM لمدة 30 يوماً: بلا عقد ولا فحص ائتماني ولا حاجة لحساب بنكي بريطاني.'),groups:[
    {title:b('Which network','أي شركة'),items:[
     {title:b('Three','Three'),text:b('Lots of data for a low price, with shops on most high streets.','بيانات كثيرة بسعر منخفض، ومتاجر في معظم الشوارع الرئيسية.')},
     {title:b('EE','EE'),text:b('Usually the strongest coverage and fastest speeds. Costs more.','عادةً الأقوى تغطية والأسرع، لكنها أغلى.')},
     {title:b('giffgaff or VOXI','giffgaff أو VOXI'),text:b('Cheap app-only networks: order a free SIM online.','شبكات اقتصادية عبر التطبيق، اطلب شريحة مجانية أونلاين.')},
    ]},
    {title:b('Setting up','الإعداد'),items:[
     {title:b('Unlock your phone before you leave','افتح قفل هاتفك قبل السفر'),text:b('Ask Omantel or Ooredoo to confirm it is unlocked.','تأكد من Omantel أو Ooredoo أن الهاتف غير مقفل.')},
     {title:b('Keep your Omani SIM active','أبقِ الشريحة العُمانية فعّالة'),text:b('Your Omani bank sends security codes to that number. Use the UK plan as an eSIM or second SIM, and turn data roaming off on the Omani one.','يرسل بنكك العُماني رموز الأمان إلى ذلك الرقم. استخدم الباقة البريطانية كشريحة إلكترونية أو ثانية، وأوقف التجوال على العُمانية.')},
     {title:b('Share your new number','شارك رقمك الجديد'),text:b('With your university, bank, landlord and the Cultural Attaché.','مع الجامعة والبنك والمؤجر والملحقية الثقافية.')},
    ]},
   ],note:b('Don’t sign a 12- or 24-month contract in your first weeks: it needs a UK credit history, and you keep paying even if you go home early.','لا توقّع عقداً لمدة 12 أو 24 شهراً في أسابيعك الأولى، فهو يتطلب سجلاً ائتمانياً بريطانياً وستستمر بالدفع حتى لو عدت مبكراً.')},
   {id:'health',label:b('Health','الصحة'),heading:b('Registering with a GP','التسجيل لدى طبيب عام'),intro:b('A GP is the doctor you see first for anything that is not an emergency. It is free. Register before you are ill: you can’t see a GP until you are registered.','الطبيب العام هو أول من تراجعه لأي حالة غير طارئة، والخدمة مجانية. سجّل قبل أن تمرض، فلا يمكنك مراجعة الطبيب قبل التسجيل.'),groups:[
    {title:b('How to register','طريقة التسجيل'),items:[
     {title:b('Find a GP near your home','ابحث عن طبيب قريب من سكنك'),text:b('Search “Find a GP” on nhs.uk with your postcode, or use your university health centre.','ابحث في «Find a GP» على nhs.uk بالرمز البريدي، أو استخدم المركز الصحي الجامعي.'),href:'https://www.nhs.uk/service-search/find-a-gp'},
     {title:b('Register online and fill in your details','سجّل أونلاين وأدخل بياناتك'),text:b('Name, date of birth, UK address and phone number. No passport or proof of address needed.','الاسم وتاريخ الميلاد والعنوان والهاتف، دون حاجة لجواز أو إثبات عنوان.')},
     {title:b('Wait for confirmation','انتظر التأكيد'),text:b('You get an NHS number by text or letter. Then download the NHS App.','يصلك رقم NHS برسالة أو خطاب، ثم حمّل تطبيق NHS.')},
    ]},
    {title:b('Common questions','أسئلة شائعة'),items:[
     {title:b('Your choice of doctor','اختيار الطبيب'),text:b('Ask for a female or male doctor, or a free Arabic interpreter.','يمكنك طلب طبيبة أو طبيب، أو مترجم عربي مجاناً.')},
     {title:b('Emergencies','الطوارئ'),text:b('Go to A&E at the nearest NHS hospital or call 999. Emergency treatment is free.','توجه إلى قسم الطوارئ في أقرب مستشفى أو اتصل بـ 999، وعلاج الطوارئ مجاني.')},
     {title:b('Specialists','الأطباء المختصون'),text:b('Through your GP, who refers you.','عن طريق الطبيب العام الذي يحيلك.')},
     {title:b('Medicine and dentists','الأدوية والأسنان'),text:b('A fixed charge per prescription item. Dentists and opticians usually charge.','رسوم ثابتة لكل دواء موصوف، وغالباً ما تكون عيادات الأسنان والنظر بمقابل.')},
    ]},
   ],note:b('Question not covered? Email your academic supervisor, always with the Cultural Attaché in CC, and explain your situation in detail.','سؤال آخر؟ راسل مشرفك الأكاديمي مع إضافة الملحقية الثقافية دائماً، واشرح وضعك بالتفصيل.')},
   {id:'home',label:b('Housing','السكن'),heading:b('Finding a home','إيجاد سكن'),intro:b('Best for year one: university halls. No guarantor, bills included, and bookable from Oman. Apply as soon as you accept your offer.','الأفضل للسنة الأولى: السكن الجامعي. لا يحتاج ضامناً، والفواتير مشمولة، ويمكن حجزه من عُمان. قدّم فور قبول العرض.'),groups:[
    {title:b('Best places to search','أفضل مواقع البحث'),items:[
     {title:b('SpareRoom','SpareRoom'),meta:b('Rooms','غرف'),text:b('The biggest site for a room in a shared flat.','أكبر موقع لغرف في شقق مشتركة.')},
     {title:b('Rightmove','Rightmove'),meta:b('Whole flats','شقق كاملة'),text:b('Nearly every agent lists here. Set alerts: good flats go in days.','تعرض فيه معظم الوكالات، وفعّل التنبيهات فالشقق الجيدة تُؤجر خلال أيام.')},
     {title:b('Unite, iQ, Scape','Unite وiQ وScape'),meta:b('Private halls','سكن خاص'),text:b('Studios and en-suites if you missed university halls.','استوديوهات وغرف بحمام خاص إن فاتك السكن الجامعي.')},
    ]},
    {title:b('No UK guarantor? Options, best first','لا يوجد ضامن؟ الخيارات بالترتيب'),items:[
     {title:b('Your university’s guarantor scheme','برنامج الضامن في جامعتك'),text:b('Several London universities act as guarantor. Ask the accommodation office first.','عدد من جامعات لندن تكون ضامناً لطلابها، فاسأل مكتب السكن أولاً.')},
     {title:b('A guarantor company','شركة ضامن'),text:b('Housing Hand is the best known: you pay a fee and they sign as your guarantor.','أشهرها Housing Hand: تدفع رسوماً ويوقّعون بصفتهم ضامنك.')},
     {title:b('Scholarship students','الطلبة المبتعثون'),text:b('Ask the Cultural Attaché for a financial guarantee letter. Some halls and agents accept it.','اطلب من الملحقية خطاب ضمان مالي، فبعض السكنات والوكالات تقبله.')},
    ]},
    {title:b('Know your rights','اعرف حقوقك'),items:[
     {title:b('1 month','شهر واحد'),text:b('The most rent a private landlord can ask for in advance.','أقصى إيجار مقدّم يمكن للمؤجر طلبه.')},
     {title:b('5 weeks','5 أسابيع'),text:b('The maximum deposit. It must go into a protection scheme.','أقصى مبلغ تأمين، ويجب إيداعه في نظام حماية.')},
     {title:b('1 week','أسبوع واحد'),text:b('The maximum holding deposit to reserve a place.','أقصى عربون لحجز السكن.')},
    ]},
    {title:b('Bills in a private flat','الفواتير في السكن الخاص'),chips:true,items:['Rent','Gas & electricity','Water (Thames Water)','Broadband','Council tax: free for students','TV licence if needed'].map(n=>({title:b(n,n)}))},
   ],note:b('Never pay for a place nobody has seen in person: a cheap flat and pressure to pay today means a scam. Rules above follow the Renters’ Rights Act, in force since 1 May 2026; student halls follow different rules.','لا تدفع مقابل سكن لم يره أحد شخصياً، فالسعر الرخيص مع الضغط للدفع فوراً علامة احتيال. القواعد أعلاه وفق قانون حقوق المستأجرين الساري منذ 1 مايو 2026، وللسكن الجامعي قواعد مختلفة.')},
   {id:'money',label:b('Bank','البنك'),heading:b('Opening a bank account','فتح حساب بنكي'),intro:b('Three good choices. Most students end up with two of them.','ثلاثة خيارات جيدة، ويستخدم معظم الطلبة اثنين منها.'),groups:[
    {title:b('Which bank','أي بنك'),items:[
     {title:b('Monzo','Monzo'),meta:b('Fastest','الأسرع'),text:b('Opens from your phone, usually within days. No branch visit.','يُفتح من الهاتف خلال أيام عادة، دون زيارة فرع.')},
     {title:b('Wise','Wise'),meta:b('Money from Oman','التحويل من عُمان'),text:b('A cheap way to turn rials into pounds. Use it alongside a bank.','طريقة اقتصادية لتحويل الريال إلى جنيه، وتُستخدم مع بنك.')},
     {title:b('HSBC or Barclays','HSBC أو Barclays'),meta:b('With branches','بفروع'),text:b('Accepted everywhere and you can speak to someone. Slower to open.','مقبولة في كل مكان ويمكنك التحدث مع موظف، لكن الفتح أبطأ.')},
    ]},
    {title:b('What to take','ما تحتاجه'),chips:true,items:['Passport','eVisa share code','University bank letter','Proof of UK address','UK phone number'].map(n=>({title:b(n,n)}))},
    {title:b('Getting money from Oman','استلام المال من عُمان'),items:[
     {title:b('Scholarship allowance','مخصصات الابتعاث'),text:b('Send your UK account details to the Cultural Attaché as soon as the account opens.','أرسل بيانات حسابك البريطاني للملحقية فور فتحه.')},
     {title:b('Money from family','تحويلات العائلة'),text:b('Compare Wise with your Omani bank’s transfer fee before sending.','قارن Wise برسوم تحويل بنكك العُماني قبل الإرسال.')},
    ]},
   ],note:b('Branches are packed in September and October, so book early. Never let anyone move money through your account, even a friend: it is money laundering and can cost you your visa.','الفروع مزدحمة في سبتمبر وأكتوبر فاحجز مبكراً. ولا تسمح لأي أحد بتحويل أموال عبر حسابك ولو كان صديقاً، فهذا غسيل أموال وقد يكلفك تأشيرتك.')},
   {id:'move',label:b('Get around','التنقل'),heading:b('Getting around London','التنقل في لندن'),intro:b('You won’t need a car. London has no cheap taxis like home, so learn the Tube early.','لن تحتاج سيارة، فلا توجد سيارات أجرة رخيصة كما في عُمان، فتعلّم المترو مبكراً.'),groups:[
    {title:b('Save on fares','وفّر في المواصلات'),items:[
     {title:b('Use contactless from day one','ادفع بالبطاقة اللاتلامسية'),text:b('Daily and weekly caps mean you never overpay.','الحد اليومي والأسبوعي يضمن ألا تدفع أكثر.')},
     {title:b('16–25 Railcard','بطاقة Railcard 16–25'),meta:'≈ £35/yr',text:b('A third off trains across Britain. Link it to an Oyster for a third off off-peak Tube fares.','خصم الثلث على القطارات، واربطها ببطاقة Oyster لخصم الثلث على المترو خارج الذروة.')},
     {title:b('18+ Student Oyster','Oyster للطلبة'),text:b('30% off weekly and monthly Travelcards if you commute every day. Apply at tfl.gov.uk.','خصم 30% على البطاقات الأسبوعية والشهرية لمن يتنقل يومياً، والتقديم عبر tfl.gov.uk.')},
    ]},
    {title:b('Which to take','أي وسيلة'),items:[
     {title:b('Tube','المترو'),meta:b('Fastest','الأسرع'),text:b('Avoid 8–9 am and 5–6:30 pm if you can.','تجنب 8–9 صباحاً و5–6:30 مساءً إن أمكن.')},
     {title:b('Bus','الحافلة'),meta:b('Cheapest','الأرخص'),text:b('One flat fare, and you can change buses within an hour. No cash.','أجرة ثابتة مع إمكانية التبديل خلال ساعة، ولا يُقبل النقد.')},
     {title:b('Uber or Bolt','Uber أو Bolt'),meta:b('Late at night','ليلاً'),text:b('Or a black cab. Never get into a car you didn’t book.','أو التاكسي الأسود، ولا تركب سيارة لم تحجزها.')},
    ]},
    {title:b('Apps to download','تطبيقات مفيدة'),chips:true,items:['Google Maps','Citymapper','TfL Go','Uber','Bolt','Trainline','Deliveroo','Uber Eats'].map(n=>({title:b(n,n)}))},
   ],note:b('Cars drive on the left here, the opposite of Oman. Look right first when you cross the road.','السيارات تسير على اليسار عكس عُمان، فانظر يميناً أولاً عند عبور الشارع.')},
   {id:'city',label:b('Explore','استكشف'),heading:b('Faith, food and the city','الدين والطعام والمدينة'),groups:[
    {title:b('Feel at home','كأنك في بيتك'),items:[
     {title:b('Edgware Road','Edgware Road'),meta:b('Arabic London','لندن العربية'),text:b('Gulf, Yemeni, Lebanese and Iraqi restaurants and Arabic grocers, near Oxford Street.','مطاعم خليجية ويمنية ولبنانية وعراقية وبقالات عربية قرب Oxford Street.')},
     {title:b('London Central Mosque','المسجد المركزي في لندن'),meta:"Regent’s Park",text:b('The best known in the city.','الأشهر في المدينة.')},
     {title:b('East London Mosque','مسجد شرق لندن'),meta:'Whitechapel',text:b('One of the largest in Europe.','من أكبر المساجد في أوروبا.')},
    ]},
    {title:b('What feels different from Oman','ما يختلف عن عُمان'),items:[
     {title:b('The weekend is Saturday and Sunday','العطلة السبت والأحد'),text:b('Friday is a normal study day.','الجمعة يوم دراسي عادي.')},
     {title:b('Prayer times move a lot','مواقيت الصلاة تتغير كثيراً'),text:b('Dark by 4 pm in winter; Isha is very late in summer. Use a prayer app set to London.','يحل الظلام في الرابعة شتاءً، والعشاء متأخر جداً صيفاً، فاستخدم تطبيق صلاة مضبوطاً على لندن.')},
     {title:b('Home is 4 hours ahead in winter, 3 in summer','عُمان تسبق بأربع ساعات شتاءً وثلاث صيفاً')},
    ]},
    {title:b('Places to go','أماكن تستحق الزيارة'),chips:true,items:['Westminster & Big Ben','Oxford Street','Regent Street','Mayfair','Piccadilly Circus','Chinatown & Soho','Knightsbridge & Harrods','Sloane Square','Battersea Power Station','Westfield','Covent Garden'].map(n=>({title:b(n,n)}))},
    {title:b('Free museums','متاحف مجانية'),chips:true,items:['British Museum','V&A','Natural History Museum','Science Museum','British Library','National Gallery','Tate Modern'].map(n=>({title:b(n,n)}))},
    {title:b('Day trips by train','رحلات يومية بالقطار'),chips:true,items:['Oxford · 1 h','Brighton · 1 h','Cambridge · 1 h','Bath · 1.5 h'].map(n=>({title:b(n,n)}))},
   ],note:b('Cheapest food shopping: Aldi, Lidl, Tesco with a Clubcard, halal butchers for meat, and the Arabic grocers on Edgware Road.','للتسوق الاقتصادي: Aldi وLidl وTesco مع بطاقة Clubcard، والجزارون الحلال للحوم، والبقالات العربية في Edgware Road.')},
  ],
 },
 timeline:[
  {when:b('December 2024','ديسمبر 2024'),title:b('National Day family gathering','لقاء عائلي باليوم الوطني'),text:b('Omani students, PhD researchers and their families celebrated at the British Omani Society’s London offices.','احتفل الطلبة العُمانيون وباحثو الدكتوراه وعائلاتهم في مقر الجمعية البريطانية العُمانية بلندن.'),source:'British Omani Society'},
  {when:b('February 2026','فبراير 2026'),title:b('Ramadan iftar at Sackville Street','إفطار رمضاني في Sackville Street'),text:b('Students from across the UK, with the British Omani Society and the Cultural Attaché.','طلبة من أنحاء المملكة المتحدة مع الجمعية البريطانية العُمانية والملحقية الثقافية.'),source:'British Omani Society'},
  {when:b('October 2026','أكتوبر 2026'),title:b('“London, sorted.” is published','إصدار دليل «⁦London, sorted.⁩»'),text:b('A 17-page guide for students coming from Oman.','دليل من 17 صفحة للطلبة القادمين من عُمان.'),source:'Instagram'},
  {when:b('November 2026','نوفمبر 2026'),title:b('National Day 282','اليوم الوطني 282'),text:b('London joined the UK’s central celebration with five other Omani student associations.','شاركت لندن في الحفل المركزي مع خمس جمعيات طلابية عُمانية أخرى.'),source:'Instagram'},
 ],
 contacts:[
  {kind:'instagram',value:'@osal_london',href:'https://www.instagram.com/osal_london/'},
 ],
};
