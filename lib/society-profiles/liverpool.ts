import type {SocietyProfile} from './types';

// Sources (checked 28 Nov 2026):
// - LOSS “Student guide in Liverpool 2026/2027” (31 pages, linked from the society's Linktree)
// - instagram.com/liverpool_oss (bio, highlights, posts of 18–26 Nov 2026)
// - tickets.wasl-solutions.site/oman-national-day-2026
// - British Omani Society blog, 23 Mar 2026 · Oman Observer (ONA), 12 Apr 2017
// Facts only: nothing here is invented. Update events when the society posts new ones.

const GUIDE='https://drive.google.com/file/d/1angaxu2Zrmi9h3Nj3VQU_JakBkGZnPFX/view';
const JOIN_FORM='https://docs.google.com/forms/d/1D05owv9gpPdU5OJqJ7OFQ1SRhBDh49Y-RvHuymA6tKY/viewform';
const DATA_FORM='https://docs.google.com/forms/d/e/1FAIpQLSftKkXu4H1egUQySISNJSbZq9Nyg8ex_L1eeJFrxu-pc5k98w/viewform';
const b=(en:string,ar:string)=>({en,ar});

export const liverpoolProfile:SocietyProfile={
 tagline:b('With you, for a better experience, an easier path and memories that last.','معكم، من أجل تجربةٍ أجمل، وطريقٍ أسهل، وذكرياتٍ تبقى.'),
 facts:[
  {value:'2014',label:b('Founded','سنة التأسيس')},
  {value:'5,500+',label:b('Followers on Instagram','متابع على إنستغرام')},
  {value:'31',label:b('Pages in the 2026/27 student guide','صفحة في دليل الطالب 2026/2027')},
  {value:'3',label:b('Universities in the city','جامعات في المدينة')},
 ],
 about:[
  b('The Omani Students Society in Liverpool is an official student society founded in 2014. It works under the supervision of the Omani Cultural Attaché in London, as part of the network of Omani student societies across the United Kingdom.',
    'تعد جمعية الطلبة العُمانيين في ليفربول جمعية طلابية رسمية تأسست عام 2014، تعمل تحت إشراف الملحقية الثقافية العُمانية في لندن ضمن منظومة الجمعيات الطلابية العُمانية في المملكة المتحدة.'),
  b('It represents Omani students and supports them academically, socially and culturally, through activities that strengthen the bonds between students, develop their skills and build a supportive, active student community.',
    'تهدف الجمعية إلى تمثيل الطلبة العُمانيين ودعمهم أكاديمياً واجتماعياً وثقافياً، من خلال تنظيم فعاليات متنوعة تعزز الروابط بين الطلبة وتساهم في تطوير مهاراتهم، بما يخلق بيئة طلابية متكاتفة ومبادرة.'),
 ],
 pillars:[
  {title:b('Represent & support','التمثيل والدعم'),text:b('Representing Omani students in Liverpool and standing with them academically, socially and culturally.','تمثيل الطلبة العُمانيين في ليفربول والوقوف معهم أكاديمياً واجتماعياً وثقافياً.')},
  {title:b('Invest in talent','استثمار الطاقات'),text:b('Guiding students’ energy toward creativity and excellence, and raising Oman’s name in international forums.','استثمار طاقات الطلبة المبتعثين وتوجيهها نحو الإبداع والتميز، ورفع اسم سلطنة عُمان في المحافل الدولية.')},
  {title:b('A leading student platform','منصة طلابية رائدة'),text:b('A platform that makes a positive difference to students’ lives and supports their academic and personal goals.','منصة طلابية رائدة تُحدث أثراً إيجابياً في حياة الطلبة وتدعم تطلعاتهم الأكاديمية والشخصية.')},
 ],
 quote:{
  text:b('Places may change one day, but the good we leave behind remains. How beautiful it is to leave a light for those who come after us.',
         'قد نغادر الأماكن يوماً، لكن الأثر الطيب يبقى، وما أجمل أن يكون لنا في حياة بعضنا أثرٌ يُشبه النور: نراه نحن، ويهتدي به من يأتي بعدنا.'),
  by:b('From the closing letter of the society’s 2026/27 student guide','من خاتمة دليل الطالب 2026/2027'),
 },
 join:{steps:[
  {title:b('Add your details','سجّل بياناتك'),text:b('Fill in the society’s form for Omani students studying in Liverpool.','عبّئ استمارة حصر بيانات الطلبة العُمانيين الدارسين في ليفربول.'),href:DATA_FORM,cta:b('Open the form','فتح الاستمارة')},
  {title:b('Join the WhatsApp groups','انضم إلى مجموعات الواتساب'),text:b('Request to join the society’s groups for news, help and event invitations.','قدّم طلب الانضمام إلى مجموعات الجمعية للأخبار والمساعدة ودعوات الفعاليات.'),href:JOIN_FORM,cta:b('Request to join','طلب الانضمام')},
  {title:b('Follow the announcements','تابع الإعلانات'),text:b('Events and registration links are announced first on @liverpool_oss.','تُعلن الفعاليات وروابط التسجيل أولاً عبر ‎@liverpool_oss.'),href:'https://www.instagram.com/liverpool_oss/',cta:b('Follow on Instagram','تابع على إنستغرام')},
 ]},
 events:[
  {id:'treasure-hunt-2026',title:b('“Hasaltu Al Darb?” treasure hunt','فعالية «حصّلتوا الدرب؟»'),date:'2026-11-28',time:'12:00',venue:b('Exchange Flags, Liverpool','Exchange Flags، ليفربول'),price:b('Free','مجاناً'),
   summary:b('A city treasure hunt that mixes fun, challenge and team spirit, presented by the society.','مغامرة بحث عن الكنز في المدينة تجمع بين المتعة والتحدي وروح الفريق، تقدمها الجمعية.'),
   href:'https://docs.google.com/forms/d/e/1FAIpQLSdSxoONvNhGNktwaH7FvW0__2mP4O5deBj5nDaVJ3w3A4i_rA/viewform',cta:b('Register','سجّل الآن'),source:b('Instagram, 26 Nov 2026','إنستغرام، 26 نوفمبر 2026')},
  {id:'national-day-2026',title:b('Oman National Day celebration','حفل العيد الوطني'),date:'2026-11-14',time:'18:00',venue:b('Adelphi Hotel, Liverpool L3 5UL','فندق Adelphi، ليفربول L3 5UL'),price:b('£11','11 جنيهاً'),
   summary:b('An evening of cultural, artistic and heritage performances with artist Mu’ayyad Habras and Maestro Nasser Al-Kindi. Doors opened at 4 pm.','أمسية بفقرات ثقافية وفنية وتراثية بمشاركة الفنان مؤيد حبراس والمايسترو ناصر الكندي. فُتحت الأبواب الساعة 4 مساءً.'),
   href:'https://tickets.wasl-solutions.site/oman-national-day-2026',cta:b('Event page','صفحة الفعالية'),source:b('Official ticket page','صفحة التذاكر الرسمية')},
 ],
 guide:{
  title:b('Student guide in Liverpool','دليل الطالب في مدينة ليفربول'),href:GUIDE,pages:31,year:'2026/2027',
  emergency:[
   {number:'999',label:b('Ambulance, police, fire','الإسعاف، الشرطة، الإطفاء')},
   {number:'111',label:b('Urgent health advice (NHS)','استشارة صحية عاجلة (NHS)')},
   {number:'101',label:b('Police, non-emergency','الشرطة (أمر غير طارئ)')},
  ],
  checklist:{title:b('After you’re accepted','ماذا بعد القبول؟'),items:[
   b('Confirm your seat on the Unified Admission system','تثبيت المقعد في نظام القبول الموحد'),
   b('Complete your registration','استكمال إجراءات التسجيل'),
   b('Get your university or institute offer','الحصول على قبول الجامعة أو المعهد'),
   b('Understand your financial package and allowances','الحزم المالية والمخصصات'),
   b('Apply for your visa','استخراج التأشيرة'),
   b('Install the apps you’ll need','تثبيت أهم البرامج والتطبيقات'),
  ]},
  topics:[
   {id:'arrive',label:b('Arrive','الوصول'),heading:b('Getting to Liverpool','الوصول إلى ليفربول'),intro:b('Prices and journey times vary with the time and the way you travel.','قد تتغير الأسعار والمدة حسب التوقيت وطريقة التنقل.'),
    table:[
     {caption:b('From London Heathrow','من مطار هيثرو في لندن'),head:[b('Mode','الوسيلة'),b('Time','المدة'),b('Cost','التكلفة')],rows:[
      {route:b('Train','القطار'),cells:[b('3–4 h','3–4 ساعات'),b('£45–70','45–70 جنيهاً')]},
      {route:b('Coach','الحافلة'),cells:[b('6–9 h','6–9 ساعات'),b('£10–50','10–50 جنيهاً')]},
      {route:b('Taxi','سيارة أجرة'),cells:[b('3–5 h','3–5 ساعات'),b('£200–300','200–300 جنيه')]},
     ]},
     {caption:b('From Manchester Airport','من مطار مانشستر'),head:[b('Mode','الوسيلة'),b('Time','المدة'),b('Cost','التكلفة')],rows:[
      {route:b('Train','القطار'),cells:[b('1 h','ساعة'),b('£4–10','4–10 جنيهات')]},
      {route:b('Coach','الحافلة'),cells:[b('1 h','ساعة'),b('£4–7','4–7 جنيهات')]},
      {route:b('Taxi','سيارة أجرة'),cells:[b('1 h 30','ساعة ونصف'),b('£45–70','45–70 جنيهاً')]},
     ]},
    ]},
   {id:'move',label:b('Get around','التنقل'),heading:b('Getting around','المواصلات'),groups:[
    {title:b('Trains','القطارات'),items:[{title:b('Trainline app','تطبيق Trainline'),text:b('Book tickets and check times. A student Railcard gives 30% off fares: £35 for one year or £80 for three.','لحجز التذاكر ومعرفة المواعيد. وتمنح بطاقة Railcard خصم 30% على التذاكر بسعر 35 جنيهاً لسنة واحدة، و80 جنيهاً لثلاث سنوات.')}]},
    {title:b('Taxis','سيارات الأجرة'),items:[
     {title:b('Uber','Uber')},
     {title:b('Delta Taxis','Delta Taxis'),meta:'+44 151 922 7373',href:'tel:+441519227373'},
     {title:b('ComCab Liverpool','ComCab Liverpool'),meta:'+44 151 298 2222',href:'tel:+441512982222'},
     {title:b('Alpha Taxis Liverpool','Alpha Taxis Liverpool')},
    ]},
    {title:b('E-scooters','الدراجات الهوائية'),items:[{title:b('Bolt','Bolt'),text:b('Rent an e-scooter through the Bolt app or website.','يمكن استئجار دراجة هوائية (E-Scooter) عبر تطبيق Bolt أو موقع الشركة.')}]},
    {title:b('Banks & phone networks','البنوك والاتصالات'),chips:true,items:['HSBC','Lloyds','Monzo','Revolut','O2','EE','Vodafone','Three'].map(n=>({title:b(n,n)}))},
   ]},
   {id:'health',label:b('Health','الصحة'),heading:b('Healthcare for Omani students','الرعاية الصحية للطالب العُماني'),groups:[
    {title:b('Register with a GP','التسجيل لدى طبيب عام (GP)'),items:[{title:b('Do it as soon as you arrive','فور الوصول'),text:b('Registration is free and gives you access to primary care. Choose a practice near your home; you’ll usually need proof of address and ID.','التسجيل مجاني ويمنحك حق الوصول إلى الخدمات الصحية الأساسية. يُفضّل اختيار مركز قريب من السكن، وعادةً يُطلب إثبات السكن والهوية.')}]},
    {title:b('Pharmacies','الصيدليات'),items:[{title:b('For minor illnesses','للحالات البسيطة'),text:b('Pharmacists can help with colds, headaches and sore throats. NHS Pharmacy First can assess and treat some minor conditions without a GP appointment. Don’t take antibiotics without a prescription.','يمكن للصيدلي المساعدة في الزكام والصداع والتهاب الحلق، وتوفر خدمة NHS Pharmacy First تقييماً وعلاجاً لبعض الحالات البسيطة دون موعد مع الطبيب. ولا تستخدم المضادات الحيوية دون وصفة طبية.')}]},
    {title:b('Dentists','عيادات الأسنان'),items:[{title:b('Register nearby','سجّل لدى طبيب قريب'),text:b('Ask about NHS appointments before treatment; NHS and private costs differ. For severe tooth pain, call NHS 111.','اسأل عن توفر مواعيد NHS قبل بدء العلاج، فالتكلفة تختلف بين NHS والطبيب الخاص. وفي حالة الألم الشديد تواصل مع NHS 111.')}]},
   ],note:b('Keep a list of your medicines, allergies and any important medical information.','احتفظ بقائمة الأدوية المستخدمة والحساسيات وأي معلومات طبية مهمة.')},
   {id:'study',label:b('Study','الدراسة'),heading:b('Universities and language schools','الجامعات ومعاهد اللغة'),groups:[
    {title:b('Universities','الجامعات'),items:[
     {title:b('University of Liverpool','جامعة ليفربول'),meta:'1881',text:b('One of the oldest and largest universities in the city, and a member of the Red Brick universities.','من أعرق وأكبر الجامعات في المدينة، تأسست عام 1881، وتندرج ضمن جامعات الطوب الأحمر الشهيرة.')},
     {title:b('Liverpool John Moores University','جامعة ليفربول جون موريس'),meta:'1992',text:b('The city’s second major university, known for its applied and technical focus.','ثاني أهم جامعة في ليفربول، وتُعرف بتركيزها على الجانب التطبيقي والتقني.')},
     {title:b('Liverpool Hope University','جامعة ليفربول هوب'),meta:'175+',text:b('A public university with more than 175 years of history, known for education and the humanities.','جامعة حكومية بتاريخ أكاديمي يعود لأكثر من 175 عاماً، تُعرف بتركيزها على التخصصات التربوية والإنسانية.')},
    ]},
    {title:b('English language schools','معاهد اللغة الإنجليزية'),items:[
     {title:b('Bayswater College Liverpool','Bayswater College Liverpool'),text:b('General and academic English in an interactive setting.','دورات في اللغة العامة واللغة للأغراض الأكاديمية في بيئة تفاعلية.')},
     {title:b('Kaplan International Languages','Kaplan International Languages'),text:b('Intensive and preparation courses in the city centre.','برامج لغة مكثفة وتحضيرية في قلب مدينة ليفربول.')},
    ]},
   ]},
   {id:'home',label:b('Housing','السكن'),heading:b('Finding a home','السكن'),groups:[
    {title:b('Search apps','برامج البحث عن سكن'),chips:true,items:['Rightmove','Zoopla','OnTheMarket'].map(n=>({title:b(n,n)}))},
    {title:b('No UK guarantor?','لا يوجد لديك ضامن في بريطانيا؟'),items:[{title:b('Paid guarantor services','خدمات الضامن مقابل رسوم'),text:b('Some homes require a guarantor. Services such as UK Guarantor, Housing Hand (with a discount for Omani students) and Your Guarantor can act as one for a fee.','تطلب بعض السكنات وجود ضامن مالي. ويمكن الاستعانة بخدمات مثل UK Guarantor وHousing Hand (مع خصم للطلبة العُمانيين) وYour Guarantor مقابل رسوم.')}]},
    {title:b('Student residences named in the guide','سكنات طلابية من الدليل'),chips:true,items:['Vita Student','The Octagon','The Electra','Queensland Place','Capital Gate','Cathedral Campus','Great Newton House (iQ)','Kaplan Living','Horizon Heights','Amber Student'].map(n=>({title:b(n,n)}))},
   ],note:b('Check each provider’s requirements before you book or pay. Some buildings that aren’t student-only can still suit students; read the tenancy terms first.','يُفضّل التأكد من متطلبات كل جهة سكنية قبل الحجز والدفع، وبعض السكنات غير المخصصة للطلاب قد تناسبهم، لذا راجع شروط التأجير.')},
   {id:'faith',label:b('Faith & food','المساجد والطعام'),heading:b('Mosques and halal food','المساجد والمصليات والطعام الحلال'),groups:[
    {title:b('Mosques','المساجد'),items:[
     {title:b('Al-Rahma Mosque','مسجد الرحمة'),meta:'L8 2TJ'},
     {title:b('Abdullah Quilliam Mosque','مسجد عبدالله كوليام'),meta:'L6 1AE'},
    ]},
    {title:b('Prayer rooms','المصليات'),items:[
     {title:b('Sydney Jones Library','مكتبة Sydney Jones'),meta:b('University of Liverpool','جامعة ليفربول')},
     {title:b('Student Life Building','مبنى Student Life'),meta:'LJMU'},
    ]},
    {title:b('Restaurants known for halal food','مطاعم معروفة بتقديم الطعام الحلال'),chips:true,items:['Sultans Palace','east2east','Akashya','The Palm','K.O Grill','Gulf House','Kimos','Go Falafel','Olive Branch','Fattoush','Duman','Etci Mehmet','Kassap','Elif'].map(n=>({title:b(n,n)}))},
   ],note:b('Always confirm the halal option when ordering, as policies can change. The Tag Halal Food app helps check products when shopping.','يُنصح بالتأكد من توفر الخيار الحلال عند الطلب لأن سياسات المطاعم قد تتغير، ويمكن استخدام تطبيق Tag Halal Food للتحقق من المنتجات عند التسوق.')},
   {id:'city',label:b('City life','المدينة'),heading:b('Around Liverpool','معالم ليفربول'),groups:[
    {title:b('Landmarks','المعالم السياحية'),items:[
     {title:b('Albert Dock','Albert Dock'),text:b('A waterfront of restaurants and cafés, ideal at sunset.','رصيف بحري بإطلالة خلابة يضم مطاعم ومقاهي مميزة، ومثالي لمشاهدة الغروب.')},
     {title:b('Liverpool Wheel','Liverpool Wheel'),meta:'60 m',text:b('Panoramic views over the city.','إطلالة بانورامية رائعة على معالم المدينة.')},
     {title:b('Radio City Tower','Radio City Tower'),meta:'125 m',text:b('A view from above, popular with photographers.','مشهد رائع للمدينة من الأعلى وتجربة مميزة لعشاق التصوير.')},
     {title:b('Anfield Stadium','ملعب أنفيلد'),meta:'£15',text:b('Home of Liverpool FC, with stadium tours.','موطن نادي ليفربول، مع جولات داخل الملعب.')},
    ]},
    {title:b('Museums','المتاحف'),chips:true,items:['World Museum','Museum of Liverpool','Merseyside Maritime Museum','Walker Art Gallery','Victoria Gallery & Museum'].map(n=>({title:b(n,n)}))},
    {title:b('Parks, sport & downtime','الحدائق والرياضة والترفيه'),chips:true,items:['Sefton Park','Everton Park','Knowsley Safari','Central Library','The Gym Group','JD Gym','Lane 7','Hollywood Bowl','ODEON'].map(n=>({title:b(n,n)}))},
   ]},
   {id:'save',label:b('Save money','الخصومات'),heading:b('Student discounts','خصومات الطلبة'),groups:[
    {title:b('Discount apps','تطبيقات خصومات الطلبة'),chips:true,items:['TOTUM','UNiDAYS','Student Beans'].map(n=>({title:b(n,n)}))},
    {title:b('In the city','خصومات محلية في ليفربول'),items:[{title:b('Show your student card','أبرز البطاقة الجامعية'),text:b('Many shops, restaurants and venues offer students 10–20% or more. Register on discount apps with your university email.','تقدم كثير من المتاجر والمطاعم وأماكن الترفيه خصومات تصل إلى 10% أو 15% أو 20% وأكثر. سجّل في تطبيقات الخصومات باستخدام بريدك الجامعي.')}]},
    {title:b('Airline student offers','خصومات ومزايا الطيران للطلاب'),items:[
     {title:b('Etihad Airways','الاتحاد للطيران'),meta:b('Ages 18–32','18–32 عاماً'),text:b('Student fares for international students who join Etihad Guest.','عروض للطلاب الدوليين المسجلين في برنامج Etihad Guest.')},
     {title:b('Emirates','طيران الإمارات'),meta:b('Ages 16–31','16–31 عاماً'),text:b('Student offers with the STUDENT code and Emirates Skywards.','عروض للطلاب باستخدام الرمز STUDENT وبرنامج Emirates Skywards.')},
     {title:b('Qatar Airways','الخطوط القطرية'),text:b('Student Club benefits within Privilege Club.','مزايا Student Club ضمن برنامج Privilege Club.')},
    ]},
   ],note:b('Offers and eligibility change; check the airline’s terms before booking.','تتغير العروض وشروط الأهلية، فتحقق من شروط شركة الطيران قبل الحجز.')},
  ],
 },
 timeline:[
  {when:b('2014','2014'),title:b('The society is founded','تأسيس الجمعية'),text:b('Established as the official society for Omani students in Liverpool.','تأسست بوصفها الجمعية الرسمية للطلبة العُمانيين في ليفربول.')},
  {when:b('April 2017','أبريل 2017'),title:b('Photography & design forum','ملتقى التصوير والتصميم'),text:b('Workshops in photography, design and editing with the Saudi Students Association in Liverpool and the Liverpool Photographers Group.','ورش في التصوير والتصميم والمونتاج بالتعاون مع رابطة الطلبة السعوديين في ليفربول ومجموعة مصوري ليفربول.'),source:'Oman Observer'},
  {when:b('March 2026','مارس 2026'),title:b('British Omani Society visit','زيارة الجمعية البريطانية العُمانية'),text:b('The British Omani Society met society president Reem Al Farsi to discuss membership, events and partnerships.','التقت الجمعية البريطانية العُمانية برئيسة الجمعية ريم الفارسية لبحث العضوية والفعاليات والشراكات.'),source:'British Omani Society'},
  {when:b('2026/27','2026/2027'),title:b('A 31-page student guide','دليل طالب من 31 صفحة'),text:b('From arrival and housing to healthcare, mosques and discounts.','من الوصول والسكن إلى الرعاية الصحية والمساجد والخصومات.')},
  {when:b('November 2026','نوفمبر 2026'),title:b('National Day at the Adelphi','العيد الوطني في فندق Adelphi'),text:b('The society’s central celebration of Oman’s National Day.','الحفل المركزي للجمعية احتفاءً بالعيد الوطني العُماني.')},
 ],
 contacts:[
  {kind:'email',value:'liverpoolomani@gmail.com',href:'mailto:liverpoolomani@gmail.com'},
  {kind:'phone',value:'+968 9809 5537',href:'tel:+96898095537'},
  {kind:'instagram',value:'@liverpool_oss',href:'https://www.instagram.com/liverpool_oss/'},
  {kind:'tiktok',value:'@liverpooloss',href:'https://www.tiktok.com/@liverpooloss'},
 ],
};
