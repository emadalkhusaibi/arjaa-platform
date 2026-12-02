import type {SocietyProfile} from './types';

// Sources (checked 28 Nov 2026):
// - OSSM “Omani student guide in Manchester 2026–2027” (21 pages, linked from @ossm_uk's bio),
//   prepared by Alawi Al Ibrahim, Reem Al Mujaihli and Talal Al Hajri
// - instagram.com/ossm_uk (bio, highlights, posts of 11–28 Nov 2026)
// - sites.google.com/view/ossm-uk (the society's website, last updated 2022; used for founding facts only)
// - British Omani Society: 23 Mar 2026 (Ramadan iftar) and 13 Mar 2018 (Oman Open Day)
// Facts only. Committee names are transliterated from the Arabic in the society's own guide.

const GUIDE='https://drive.google.com/file/d/1naVJSm_B4BEiuLhMvCrcHVJ7Kr1WdoWP/view';
const b=(en:string,ar:string)=>({en,ar});

export const manchesterProfile:SocietyProfile={
 tagline:b('Oman unites us, and success is our goal.','عُمان تجمعنا، والنجاح غايتنا.'),
 facts:[
  {value:'2001',label:b('Founded','سنة التأسيس')},
  {value:'300+',label:b('Omani students represented each year','طالب عُماني تمثلهم الجمعية سنوياً')},
  {value:'7,600+',label:b('Followers on Instagram','متابع على إنستغرام')},
  {value:'3',label:b('Universities in the guide','جامعات في الدليل')},
 ],
 about:[
  b('The Omani Students Society in Manchester is an official student society accredited by the Omani Cultural Attaché in London. It represents Omani students in Manchester and nearby areas, more than 300 students every year.',
    'جمعية الطلبة العُمانيين في مانشستر جمعية طلابية رسمية معتمدة من الملحقية الثقافية العُمانية بلندن، تمثل الطلبة العُمانيين في مانشستر والمناطق القريبة، ويفوق عددهم 300 طالب سنوياً.'),
  b('Founded in 2001, the society supports students academically and socially, helps them settle into the city, and organises events that present Oman’s identity with pride in the United Kingdom.',
    'تأسست الجمعية عام 2001م، وتعمل على دعم الطلبة أكاديمياً واجتماعياً، وتسهيل اندماجهم وتأقلمهم في المدينة، وتنظيم فعاليات تعكس هوية سلطنة عُمان بصورة مشرّفة في المملكة المتحدة.'),
 ],
 pillars:[
  {title:b('Support','الدعم'),text:b('Guiding students and connecting them with the right resources.','إرشاد الطلبة وربطهم بالمصادر والجهات المناسبة.')},
  {title:b('Community','المجتمع'),text:b('A cooperative student network and initiatives that serve everyone.','بناء شبكة طلابية متعاونة ومبادرات تخدم الجميع.')},
  {title:b('Identity','الهوية'),text:b('Showcasing Omani culture and strengthening ties with British society.','إبراز الثقافة العُمانية وتوثيق العلاقة مع المجتمع البريطاني.')},
 ],
 vision:b('A connected, academically successful student community that keeps its identity, values and faith, and leaves a positive mark in the United Kingdom.','مجتمع طلابي مترابط ناجح أكاديمياً، محافظ على هويته وأخلاقه ودينه، تاركاً أثراً إيجابياً في المملكة المتحدة.'),
 quote:{
  text:b('Being abroad brings us together, brotherhood supports us, knowledge raises us, and Oman’s elevation is our goal.','فالغربة تجمعنا، والأخوّة تسندنا، والعلم يرفعنا، ورفعة عُمان غايتنا.'),
  by:b('From the closing letter of the society’s 2026/27 student guide','من خاتمة دليل الطالب 2026/2027'),
 },
 committee:{
  title:b('The 2026/27 committee','أعضاء الجمعية 2026/2027'),
  roles:[
   {role:b('President','رئيس الجمعية'),names:[b('Alawi Mohammed Aqeel Al Ibrahim','علوي محمد عقيل آل إبراهيم')]},
   {role:b('Vice presidents','نائبا رئيس الجمعية'),names:[b('Ali Mustahail Al Mahri','علي مستهيل المهري'),b('Shaima Rashid Al Jabri','شيماء راشد الجابري')]},
   {role:b('Partnerships','لجنة الشراكات'),names:[b('Mohammed Awadh Al Shanfari','محمد عوض الشنفري')]},
   {role:b('Culture','اللجنة الثقافية'),names:[b('Talal Majid Al Hajri','طلال ماجد الحجري')]},
   {role:b('Finance','اللجنة المالية'),names:[b('Abdullah Saeed Al Ismaili','عبدالله سعيد الإسماعيلي')]},
   {role:b('Sport','اللجنة الرياضية'),names:[b('Almohammed Khalifa Al Ismaili','المحمد خليفة الإسماعيلي')]},
   {role:b('Logistics','اللجنة اللوجستية'),names:[b('Ahmed Saeed Al Maashani','أحمد سعيد المعشني'),b('Fajr Waleed Al Balushi','فجر وليد البلوشي')]},
   {role:b('Media','اللجنة الإعلامية'),names:[b('Reem Abdullah Al Mujaihli','ريم عبدالله المجيهلي'),b('Yousef Saeed Al Harmali','يوسف سعيد الحرملي'),b('Aisha Abdullah Al Farqani','عائشة عبدالله الفرقاني')]},
   {role:b('Activities','لجنة الأنشطة'),names:[b('Al Rabee Habib Al Dhafri','الربيع حبيب الظفري'),b('Alaa Khalid Al Maawali','آلاء خالد المعولي')]},
  ],
 },
 join:{steps:[
  {title:b('Follow the announcements','تابع الإعلانات'),text:b('Events, registration links and news are posted first on @ossm_uk.','تُنشر الفعاليات وروابط التسجيل والأخبار أولاً عبر ‎@ossm_uk.'),href:'https://www.instagram.com/ossm_uk/',cta:b('Follow on Instagram','تابع على إنستغرام')},
  {title:b('Read the student guide','اقرأ دليل الطالب'),text:b('Everything from arrival and transport to housing, health and universities.','كل ما تحتاجه من الوصول والمواصلات إلى السكن والصحة والجامعات.'),href:GUIDE,cta:b('Open the guide','افتح الدليل')},
  {title:b('Say hello','تواصل معنا'),text:b('Message the society through the form below, or through its official channels.','راسل الجمعية عبر النموذج أدناه أو عبر قنواتها الرسمية.'),href:'#contact',cta:b('Get in touch','تواصل الآن')},
 ]},
 events:[
  {id:'national-day-2026',title:b('Oman National Day central celebration','الحفل المركزي لليوم الوطني'),date:'2026-11-21',time:'12:00',venue:b('The Sheridan, Manchester','The Sheridan، مانشستر'),
   summary:b('An exhibition of Omani brands (coffee, perfume and identity), stage programmes and an evening of Omani music with Fan min Oman, joined by content creator Baku.','معرض لمشاريع عُمانية (القهوة والعطور والهوية)، وفقرات مسرحية، وأمسية فنية عُمانية بمشاركة مجموعة «فن من عُمان»، وحضور صانع المحتوى باكو.'),
   href:'https://www.instagram.com/ossm_uk/',cta:b('See the photos','شاهد الصور'),source:b('Instagram, 11–28 Nov 2026','إنستغرام، 11–28 نوفمبر 2026')},
  {id:'iftar-2026',title:b('Ramadan iftar for Omani students','إفطار رمضاني للطلبة العُمانيين'),date:'2026-03-13',venue:b('University of Manchester','جامعة مانشستر'),
   summary:b('Around 200 Omani students from Manchester, Liverpool, Leeds and Sheffield, with games and the final round of the Seen Jeem quiz.','نحو 200 طالب عُماني من مانشستر وليفربول وليدز وشيفيلد، مع ألعاب والجولة النهائية من مسابقة «سين جيم».'),
   href:'https://www.britishomani.org/news/bos/ramadan-connections-strengthening-ukoman-student-ties-in-liverpool-and-manchester',cta:b('Read the report','اقرأ التقرير'),source:b('British Omani Society, 23 Mar 2026','الجمعية البريطانية العُمانية، 23 مارس 2026')},
 ],
 guide:{
  title:b('Omani student guide in Manchester','دليل الطالب العُماني في مانشستر'),href:GUIDE,pages:21,year:'2026/2027',
  emergency:[
   {number:'999',label:b('Ambulance, police, fire','الإسعاف، الشرطة، الإطفاء')},
   {number:'111',label:b('Urgent health advice (NHS)','استشارة صحية عاجلة (NHS)')},
   {number:'101',label:b('Police, non-emergency','الشرطة (حالات غير طارئة)')},
   {number:'116 123',label:b('Samaritans, free and confidential, 24/7','Samaritans: دعم نفسي مجاني وسري على مدار الساعة')},
  ],
  checklist:{title:b('Before you travel','تجهيزات ما قبل السفر'),items:[
   b('Passport (must be valid)','جواز السفر (يجب أن يكون مجدداً)'),
   b('Visa','التأشيرة (الفيزا)'),
   b('Personal photo','صورة شخصية'),
   b('Bank card (a guardian’s card for under-18s)','بطاقة بنكية (يستطيع من هم دون 18 عاماً استخدام بطاقة ولي الأمر)'),
   b('University or institute offer','قبول المعهد أو الجامعة'),
   b('Scholarship letter and financial guarantee','خطاب الابتعاث والضمان المالي'),
   b('Visa and health-insurance receipts (needed for compensation claims)','إيصال التأشيرة والتأمين الصحي، فقد تحتاجهما عند طلب التعويض'),
   b('Accommodation contract, with address and postcode','عقد السكن أو تأكيد الحجز متضمناً العنوان والرمز البريدي'),
   b('Flight booking details','حجز وتفاصيل رحلة الطيران'),
   b('Academic certificates (and IELTS, if you have it)','الشهادات الأكاديمية وشهادة IELTS إن وجدت'),
   b('Key contacts: university, accommodation, your supervisor at the Attaché','أرقام التواصل المهمة: الجامعة، السكن، المشرف في الملحقية'),
  ]},
  topics:[
   {id:'arrive',label:b('Arrive','الوصول'),heading:b('Getting to Manchester','الوصول إلى مانشستر'),intro:b('Fly from Muscat (MCT) or Salalah (SLL) to Manchester Airport (MAN) with one stop, or to London Heathrow (LHR) and continue by train. Some airlines give students a discount and extra baggage if you register on their website.','يمكن الوصول من مطاري مسقط (MCT) وصلالة (SLL) إما بالطيران إلى مطار مانشستر (MAN) مع محطة توقف واحدة، أو بالسفر إلى مطار هيثرو (LHR) ثم إكمال الرحلة بالقطار. وتتيح بعض شركات الطيران خصماً ووزناً إضافياً للأمتعة للطلاب عند التسجيل في مواقعها.'),
    groups:[
     {title:b('Muscat → Manchester (MAN)','من مسقط إلى مانشستر'),chips:true,items:['Turkish Airlines','Emirates','Etihad','Qatar Airways','flydubai','Saudia','Pegasus','Riyadh Air'].map(n=>({title:b(n,n)}))},
     {title:b('Salalah → Manchester (MAN)','من صلالة إلى مانشستر'),chips:true,items:['Turkish Airlines','Emirates','Etihad','Qatar Airways'].map(n=>({title:b(n,n)}))},
     {title:b('Via London Heathrow','عبر مطار هيثرو'),items:[
      {title:b('Muscat → Heathrow','من مسقط إلى هيثرو'),meta:'Oman Air',text:b('There is no direct train from Heathrow to Manchester; the journey has two legs.','لا يوجد قطار مباشر من هيثرو إلى مانشستر، ويكون المسار على مرحلتين.')},
      {title:b('1 · Heathrow → London Euston','١ · من هيثرو إلى يوستن'),text:b('Heathrow Express to Paddington (about 15 min), then the Tube or a taxi to Euston; or the Elizabeth line to Tottenham Court Road, then the Northern line to Euston.','Heathrow Express إلى محطة Paddington خلال نحو 15 دقيقة، ثم المترو أو سيارة أجرة إلى Euston، أو خط Elizabeth إلى Tottenham Court Road ثم خط Northern إلى Euston.')},
      {title:b('2 · Euston → Manchester Piccadilly','٢ · من يوستن إلى مانشستر بيكاديلي'),meta:'Avanti West Coast',text:b('Book a train at least three hours after you land, to allow for passport control and baggage.','يُنصح بحجز قطار بعد ثلاث ساعات على الأقل من موعد هبوط الطائرة لإتاحة الوقت للجوازات واستلام الأمتعة.')},
     ]},
     {title:b('From Manchester Airport to the city','من مطار مانشستر إلى وسط المدينة'),items:[
      {title:b('Train','القطار'),meta:b('≈ 20 min','نحو 20 دقيقة'),text:b('The fastest option: frequent trains to Manchester Piccadilly, every 5–10 minutes.','الخيار الأسرع، ويصل إلى Manchester Piccadilly، وتعمل القطارات بانتظام وبمعدل قطار كل 5–10 دقائق.')},
      {title:b('Tram','الترام'),meta:'Navy line',text:b('Leaves from the airport stop on the Metrolink network.','ينطلق من محطة المطار ويتصل بشبكة Metrolink عبر Navy line.')},
      {title:b('Taxi or ride apps','سيارة أجرة أو تطبيقات النقل'),text:b('Easiest with a lot of luggage.','مناسبة عند حمل أمتعة كثيرة.')},
     ]},
    ]},
   {id:'move',label:b('Get around','التنقل'),heading:b('Getting around Manchester','المواصلات'),groups:[
    {title:b('Buses','الحافلات'),items:[{title:b('Bee Network','شبكة Bee Network'),meta:b('£2 single · £5 day','2 جنيه للرحلة · 5 لليوم'),text:b('Most buses run on the Bee Network. Monthly and term passes for students are in the app.','تعمل معظم الحافلات تحت شبكة Bee Network، وتتوفر للطلبة باقات شهرية أو فصلية عبر التطبيق.')}]},
    {title:b('Tram','الترام'),items:[{title:b('Metrolink','Metrolink'),text:b('Links the city centre with the airport, MediaCityUK, the Trafford Centre and many areas. Fares depend on zones; tap your card at the start and end of the trip. Monthly passes in the app.','يربط وسط المدينة بالمطار وMediaCityUK وTrafford Centre وعدد من المناطق الرئيسية. تختلف الأسعار حسب المناطق، ويجب تمرير البطاقة عند بداية الرحلة ونهايتها، وتتوفر باقات شهرية في التطبيق.')}]},
    {title:b('Trains','القطارات'),items:[
     {title:b('Trainline','Trainline'),text:b('Book trains and coaches across the UK. A 16–25 Railcard gives 30% off most fares: £35 for one year or £80 for three.','لحجز رحلات القطارات والحافلات بين المدن البريطانية. ويمكن للطلبة شراء بطاقة Railcard 16–25 والحصول على خصم 30% على معظم التذاكر: 35 جنيهاً لسنة واحدة أو 80 جنيهاً لثلاث سنوات.')},
     {title:b('Five city-centre stations','خمس محطات رئيسية في وسط المدينة'),text:b('Piccadilly is the main gateway (London, Scotland and more). Victoria is the best option for Liverpool. Also Deansgate, Salford Crescent and Oxford Road.','محطة Piccadilly هي البوابة الرئيسية للسفر إلى لندن واسكتلندا وغيرها، وVictoria من أفضل الخيارات للسفر إلى ليفربول، إضافة إلى Deansgate وSalford Crescent وOxford Road.')},
    ]},
    {title:b('Bikes, scooters and taxis','الدراجات وسيارات الأجرة'),chips:true,items:['Bee Network app','Lime','Starling Bikes','Uber','Bolt','StreetCars'].map(n=>({title:b(n,n)}))},
   ]},
   {id:'health',label:b('Health','الصحة'),heading:b('Health services','الخدمات الصحية'),groups:[
    {title:b('Register with a GP','التسجيل لدى طبيب عام (GP)'),items:[{title:b('Your first point of contact','نقطة التواصل الأولى'),text:b('Find the nearest practice to your home on NHS “Find a GP” using your postcode. Registration is free, and you don’t need to show ID, an address or immigration status. Afterwards, use the NHS App to book, order prescriptions and see results.','ابحث عن أقرب عيادة لسكنك عبر موقع NHS – Find a GP باستخدام الرمز البريدي. التسجيل مجاني، ولا يشترط تقديم إثبات هوية أو عنوان أو حالة إقامة. وبعد التسجيل يمكنك استخدام تطبيق NHS App لحجز المواعيد وطلب الوصفات ومتابعة النتائج.'),href:'https://www.nhs.uk/service-search/find-a-gp'}]},
    {title:b('Pharmacies and dentists','الصيدليات وطبيب الأسنان'),items:[{title:b('For minor illnesses','للحالات البسيطة'),text:b('Pharmacists can advise on colds, sore throats and minor pains. Dental care is registered separately: look for a dentist taking NHS patients. Dental treatment, prescriptions and eye tests have charges. For urgent dental pain, call NHS 111.','يمكن للصيدلي تقديم النصيحة والعلاج للحالات البسيطة مثل نزلات البرد والتهاب الحلق والآلام البسيطة. وخدمات الأسنان منفصلة عن التسجيل مع الطبيب العام، لذلك ابحث عن عيادة أسنان تقبل مرضى NHS. وقد تُفرض رسوم على علاج الأسنان والوصفات الطبية وفحوصات النظر. ولآلام الأسنان العاجلة تواصل مع NHS 111.')}]},
   ]},
   {id:'study',label:b('Study','الدراسة'),heading:b('Universities and foundation year','الجامعات والسنة التأسيسية'),groups:[
    {title:b('Universities','الجامعات'),items:[
     {title:b('The University of Manchester','جامعة مانشستر'),meta:'QS 2027 · #40',text:b('A Russell Group member, strong in research across engineering, computer science, medicine, business and the humanities, and linked to many Nobel laureates.','عضو في مجموعة Russell Group، تتميز بقوتها في البحث العلمي في الهندسة وعلوم الحاسب والطب وإدارة الأعمال والعلوم الإنسانية، وارتبط بها عدد كبير من الحاصلين على جائزة نوبل.'),href:'https://www.manchester.ac.uk/'},
     {title:b('Manchester Metropolitan University','جامعة مانشستر متروبوليتان'),meta:'QS 2027 · #600 · TEF Gold',text:b('Known for practical teaching and industry links. Its main campus is next to the University of Manchester and the city centre.','تتميز بأسلوبها العملي وارتباط برامجها بسوق العمل، ويقع حرمها الرئيسي بالقرب من جامعة مانشستر ووسط المدينة.'),href:'https://www.mmu.ac.uk/'},
     {title:b('The University of Salford','جامعة سالفورد'),meta:'QS 2027 · 1001–1200',text:b('Applied, career-focused learning with a campus at MediaCity, a strong choice for media, TV production, sound and digital technology, as well as engineering, health and business.','تركز على التعليم التطبيقي والخبرة المهنية، وتمتلك حرماً داخل MediaCity مما يجعلها خياراً مميزاً لتخصصات الإعلام والإنتاج التلفزيوني والصوت والتقنيات الرقمية، إلى جانب الهندسة والصحة وإدارة الأعمال.'),href:'https://www.salford.ac.uk/'},
    ]},
    {title:b('Foundation year','السنة التأسيسية'),items:[
     {title:b('Within a university','الفاونديشن داخل الجامعة'),text:b('Often listed as a degree “With Foundation Year”, adding a year (four instead of three). Manchester offers it on some science and engineering routes; MMU and Salford offer a wider range.','يظهر غالباً في اسم التخصص بعبارة With Foundation Year، فتصبح الدراسة أربع سنوات بدلاً من ثلاث. تقدم جامعة مانشستر بعض المسارات في العلوم والهندسة، بينما تقدم متروبوليتان وسالفورد مجموعة أوسع.')},
     {title:b('INTO Manchester','INTO Manchester'),text:b('An international study centre, not a university, with Business & Humanities and Science & Engineering foundations. Completing it doesn’t guarantee a place at the University of Manchester; progression depends on grades and the programme.','معهد دولي متخصص في الإعداد للمرحلة الجامعية وليس جامعة مستقلة، يقدم فاونديشن للأعمال والعلوم الإنسانية وفاونديشن للعلوم والهندسة. ولا يعني القبول في INTO قبولاً تلقائياً في جامعة مانشستر، إذ يعتمد الانتقال على الدرجات والبرنامج.')},
    ]},
    {title:b('English language schools','معاهد اللغة'),chips:true,items:['EF','Kaplan','Berlitz','BSC Education'].map(n=>({title:b(n,n)}))},
   ]},
   {id:'home',label:b('Housing','السكن'),heading:b('Finding a home','السكن في مانشستر'),intro:b('Most options cost roughly £150–£350 a week. Shared flats are usually cheapest; studios are the most expensive.','تتراوح أغلب خيارات السكن بين 150 و350 جنيهاً أسبوعياً تقريباً، وتكون الشقق المشتركة عادة أقل تكلفة بينما تعد الاستوديوهات الأعلى سعراً.'),groups:[
    {title:b('Types of housing','أنواع السكن'),items:[
     {title:b('Homestay','السكن مع عائلة'),text:b('Good for language students: practise English and learn the culture. Meals may be included; halal meals can cost extra.','خيار مناسب لطلبة اللغة لممارسة الإنجليزية والتعرف على الثقافة البريطانية، وقد تشمل بعض الوجبات، وقد تُفرض رسوم إضافية للأكل الحلال.')},
     {title:b('University or institute halls','السكن التابع للجامعة أو المعهد'),text:b('Easy to book and close to campus; rooms in shared flats, with most bills included.','سهل الحجز وقريب من البيئة الجامعية، وتكون الغرف داخل شقق مشتركة وتشمل معظم العقود الفواتير.')},
     {title:b('Private student halls','السكن الطلابي الخاص'),text:b('En-suite rooms or studios with study rooms, gyms and laundry; bills often included, but pricier.','غرف بحمام خاص أو استوديوهات مع مرافق مثل قاعات الدراسة والجيم وغرف الغسيل، وغالباً تشمل الفواتير لكن بتكلفة أعلى.')},
     {title:b('Private flats and houses','الشقق والمنازل الخاصة'),text:b('Rent alone or share with other students for more privacy and flexibility; check what bills are included.','يمكن استئجار شقة منفردة أو مشاركة منزل مع طلبة آخرين، ويمنح ذلك خصوصية ومرونة أكبر، مع التأكد من الفواتير المشمولة.')},
    ]},
    {title:b('Popular student areas','المناطق المناسبة للطلبة'),items:[
     {title:b('Oxford Road & Hulme','Oxford Road وHulme'),text:b('Close to the universities and the city centre.','قريبتان من الجامعات ووسط المدينة.')},
     {title:b('Rusholme & Victoria Park','Rusholme وVictoria Park'),text:b('Near the universities, with plenty of shops and restaurants.','تجمعان بين القرب من الجامعات وتنوع المتاجر والمطاعم.')},
     {title:b('Fallowfield','Fallowfield'),text:b('A lively student area with frequent buses to campus.','منطقة طلابية حيوية مع حافلات منتظمة إلى الجامعات.')},
     {title:b('City Centre','City Centre'),text:b('Central and close to everything, but usually pricier.','موقع مركزي وقريب من الخدمات، لكن تكلفته عادة أعلى.')},
     {title:b('Salford & MediaCity','Salford وMediaCity'),text:b('Suits Salford students, with easy tram access.','مناسبتان لطلبة جامعة سالفورد مع سهولة الوصول بالترام.')},
    ]},
    {title:b('Search apps','تطبيقات ومواقع البحث'),chips:true,items:['amber','Zoopla','OnTheMarket','Rightmove','OpenRent'].map(n=>({title:b(n,n)}))},
   ],note:b('The Omani Cultural Attaché works with Housing Hand on guarantor services, with discounts for Omani scholarship students. Before you pay anything, check the distance, contract length, total rent and bills, view the property (or take a virtual tour), and read the full contract.','تتعاون الملحقية الثقافية العُمانية مع شركة Housing Hand لخدمات الضمان المالي مع خصومات خاصة للطلبة المبتعثين. وقبل دفع أي مبلغ تحقق من المسافة ومدة العقد والقيمة الإجمالية والفواتير، وشاهد السكن أو اطلب جولة افتراضية، واقرأ العقد كاملاً.')},
   {id:'money',label:b('Banks & phones','البنوك والاتصالات'),heading:b('Banks and phone networks','البنوك والاتصالات'),groups:[
    {title:b('Banks','البنوك'),chips:true,items:['Monzo','Revolut','Starling','Lloyds','HSBC','Barclays'].map(n=>({title:b(n,n)}))},
    {title:b('Why Monzo or Revolut?','لماذا Monzo وRevolut؟'),items:[{title:b('Popular with students','شائعة بين الطلبة'),text:b('Quick to register in the app, usually without a branch visit, with easy spending tracking.','لسهولة وسرعة التسجيل وفتح الحساب عبر التطبيق دون الحاجة لزيارة فرع في معظم الحالات، مع سهولة إدارة المصروفات.')}]},
    {title:b('Phone networks','شركات الاتصالات'),chips:true,items:['EE','Vodafone','O2','Three','VOXI','giffgaff'].map(n=>({title:b(n,n)}))},
    {title:b('Getting a SIM','شراء شريحة SIM'),items:[{title:b('Compare before you choose','قارن قبل الاختيار'),text:b('SIMs are sold in network shops, online and in supermarkets such as Tesco and Sainsbury’s. EE is known for strong coverage and speed. You can usually keep your number if you switch later.','تتوفر الشرائح في متاجر الشركات وعبر مواقعها وفي السوبرماركت مثل Tesco وSainsbury’s، وتُعد EE من الخيارات المعروفة بقوة التغطية والسرعة. ويمكنك عادة الاحتفاظ برقمك عند الانتقال إلى شركة أخرى.')}]},
   ]},
   {id:'city',label:b('Everyday life','الحياة اليومية'),heading:b('Shopping, halal food and discounts','التسوق والطعام الحلال والخصومات'),groups:[
    {title:b('Halal food','المنتجات الحلال'),items:[{title:b('Check the label','تحقق من العلامة'),text:b('Halal chicken is sold in many shops; Shazans products are in some ASDA branches and Deansgate Square General Store. Arabic and Asian grocers include Worldwide Foods (Old Trafford), Manchester Superstore and Al Araby Market. Always check the Halal mark, as stock varies by branch.','يتوفر الدجاج الحلال في عدد من المتاجر، ويمكن العثور على منتجات Shazans في بعض فروع ASDA وفي Deansgate Square General Store، كما تتوفر المنتجات العربية والآسيوية في متاجر مثل Worldwide Foods Old Trafford وManchester Superstore وAl Araby Market. ويُنصح دائماً بالتأكد من علامة Halal لأن التوفر يختلف من فرع لآخر.')}]},
    {title:b('Supermarkets','البقالات'),chips:true,items:['Tesco','Sainsbury’s','ASDA','Morrisons','Aldi','Lidl','SPAR','B&M'].map(n=>({title:b(n,n)}))},
    {title:b('Malls','المولات'),items:[
     {title:b('Trafford Centre','Trafford Centre'),meta:b('200+ shops','أكثر من 200 متجر'),text:b('One of the UK’s biggest shopping centres, with restaurants and entertainment.','من أكبر مراكز التسوق في المملكة المتحدة، إلى جانب المطاعم ومرافق الترفيه.')},
     {title:b('Manchester Arndale','Manchester Arndale'),text:b('In the heart of the city centre, ideal for everyday shopping.','في قلب وسط المدينة، ومناسب للتسوق اليومي.')},
     {title:b('Selfridges','Selfridges'),text:b('International brands, beauty and fragrance.','مجموعة واسعة من العلامات التجارية العالمية ومنتجات الأزياء والجمال.')},
    ]},
    {title:b('Delivery, discounts and storage','التوصيل والخصومات والتخزين'),chips:true,items:['Deliveroo','Uber Eats','Just Eat','UNiDAYS','Student Beans','Big Yellow','Safestore','Ready Steady Store','LOVESPACE'].map(n=>({title:b(n,n)}))},
   ],note:b('Register on UNiDAYS and Student Beans with your university email: UNiDAYS alone covers 800+ brands. Storage firms are handy over the summer or when moving between homes.','يُنصح بالتسجيل في UNiDAYS وStudent Beans باستخدام البريد الجامعي، ويوفر UNiDAYS وحده خصومات لدى أكثر من 800 علامة تجارية. وتفيد شركات التخزين خلال الإجازات أو عند الانتقال بين السكنات.')},
  ],
 },
 timeline:[
  {when:b('2001','2001'),title:b('The society is founded','تأسيس الجمعية'),text:b('Started by Omani students in Manchester and its suburbs, and registered at both the University of Manchester and Manchester Metropolitan University.','بمبادرة من الطلبة العُمانيين في مانشستر وضواحيها، وهي مسجلة في جامعتي مانشستر ومانشستر متروبوليتان.'),source:'OSSM'},
  {when:b('2013','2013'),title:b('Ali Al Habsi chairs the society','علي الحبسي يترأس الجمعية'),text:b('The Omani footballer led the society in 2013.','ترأس اللاعب العُماني علي الحبسي الجمعية في عام 2013م.'),source:'OSSM student guide'},
  {when:b('March 2018','مارس 2018'),title:b('Oman Open Day','اليوم العُماني المفتوح'),text:b('Co-hosted with the Leeds Omani student society at the University of Leeds.','استضافته الجمعية بالتعاون مع طلبة عُمان في ليدز في جامعة ليدز.'),source:'British Omani Society'},
  {when:b('March 2026','مارس 2026'),title:b('A 200-student Ramadan iftar','إفطار رمضاني بحضور 200 طالب'),text:b('Omani students from four cities gathered at the University of Manchester.','اجتمع طلبة عُمانيون من أربع مدن في جامعة مانشستر.'),source:'British Omani Society'},
  {when:b('November 2026','نوفمبر 2026'),title:b('National Day at The Sheridan','العيد الوطني في The Sheridan'),text:b('The central celebration of Oman’s National Day in Manchester.','الحفل المركزي لليوم الوطني العُماني في مانشستر.'),source:'Instagram'},
 ],
 contacts:[
  {kind:'instagram',value:'@ossm_uk',href:'https://www.instagram.com/ossm_uk/'},
  {kind:'tiktok',value:'@ossm_uk',href:'https://www.tiktok.com/@ossm_uk'},
 ],
};
