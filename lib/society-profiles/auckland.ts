import type {SocietyProfile} from './types';

// Sources (checked 29 Nov 2026):
// - instagram.com/osaauckland: bio, highlights (Ramadan 2025 and 2026, Eid al-Fitr 2026, National Day,
//   Picnic, the association hoodie, Winter 2026, Razzle Dazzle) and the posters of
//   11 Jul, 16 Aug and 17 Oct 2026
// - Oman Consulate General in Australia, Cultural Attaché, “Student associations” (contact email; the
//   associations in Auckland, Hamilton, Wellington and Otago-Dunedin)
// - Same site, Events, 13 Mar 2024: opening evening of the Omani student association in Auckland
// The association has not published a student guide, so this page has no guide section.

const IG='https://www.instagram.com/osaauckland/';
const b=(en:string,ar:string)=>({en,ar});

export const aucklandProfile:SocietyProfile={
 tagline:b('A home for Omanis in Auckland, Aotearoa New Zealand.','بيت العُمانيين في أوكلاند، نيوزيلندا.'),
 facts:[
  {value:'750+',label:b('Followers on Instagram','متابع على إنستغرام')},
  {value:'2',label:b('Universities: Auckland and AUT','جامعتان: أوكلاند وAUT')},
  {value:'4',label:b('Omani student associations in New Zealand','جمعيات طلابية عُمانية في نيوزيلندا')},
  {value:'9 h',label:b('Ahead of Muscat in the NZ summer (8 in winter)','فارق التوقيت عن مسقط صيفاً (8 شتاءً)')},
 ],
 about:[
  b('The Omani Students Association in Auckland (OSAA) brings together Omani students in New Zealand’s largest city, at the University of Auckland and Auckland University of Technology, along with Omani graduates working in New Zealand.',
    'تجمع جمعية الطلبة العُمانيين بأوكلاند الطلبة العُمانيين في كبرى مدن نيوزيلندا، في جامعة أوكلاند وجامعة أوكلاند للتكنولوجيا، إلى جانب الخريجين العُمانيين العاملين في نيوزيلندا.'),
  b('Through the year it gathers students for Ramadan, Eid and Oman’s National Day, and for picnics and seasonal get-togethers, from a winter gathering on One Tree Hill to a farewell shared with OSA Hamilton.',
    'وعلى مدار العام تجمع الطلبة في رمضان والعيد واليوم الوطني، وفي النزهات واللقاءات الموسمية، من لقاء الشتاء في One Tree Hill إلى الفعالية الختامية المشتركة مع جمعية هاملتون.'),
  b('It is one of four Omani student associations in New Zealand, with Hamilton, Wellington and Otago-Dunedin, listed by Oman’s Cultural Attaché office in Australia.',
    'وهي واحدة من أربع جمعيات طلابية عُمانية في نيوزيلندا إلى جانب هاملتون وويلينغتون وأوتاغو-دنيدن، وفق الملحقية الثقافية العُمانية في أستراليا.'),
 ],
 pillars:[
  {title:b('Welcome new students','استقبال الطلبة الجدد'),text:b('The year opens with a welcome evening that introduces new scholars to the community.','يبدأ العام بأمسية افتتاحية تعرّف الطلبة الجدد بمجتمعهم.')},
  {title:b('Celebrate Oman','الاحتفاء بعُمان'),text:b('Ramadan, Eid, National Day and Omani Women’s Day, far from home.','رمضان والعيد واليوم الوطني ويوم المرأة العُمانية، بعيداً عن الوطن.')},
  {title:b('Explore together','نستكشف معاً'),text:b('Picnics, a winter gathering and afternoons out across the city.','نزهات ولقاء شتوي وفعاليات في أنحاء المدينة.')},
 ],
 quote:{
  text:b('We’d be so glad to have you. Our moments are better with you in them.','يسعدنا جداً حضوركم، ولحظاتنا أجمل بوجودكم معنا.'),
  by:b('From the invitation to the association’s 2026 farewell','من دعوة الجمعية للفعالية الختامية 2026'),
 },
 join:{steps:[
  {title:b('Follow @osaauckland','تابع ‎@osaauckland'),text:b('Gatherings, Ramadan and Eid plans and new events are posted on Instagram first.','تُنشر اللقاءات وبرامج رمضان والعيد والفعاليات الجديدة أولاً على إنستغرام.'),href:IG,cta:b('Follow on Instagram','تابع على إنستغرام')},
  {title:b('Introduce yourself','عرّف بنفسك'),text:b('Arriving in Auckland? Email the association so it can welcome you and add you to its groups.','قادم إلى أوكلاند؟ راسل الجمعية لتستقبلك وتضيفك إلى مجموعاتها.'),href:'mailto:admin.osaa@gmail.com',cta:b('Email the association','راسل الجمعية')},
  {title:b('Come to the welcome evening','احضر الأمسية الافتتاحية'),text:b('New Zealand’s academic year starts in late February or early March, when the association welcomes new students.','يبدأ العام الدراسي في نيوزيلندا أواخر فبراير أو أوائل مارس، وفيه تستقبل الجمعية الطلبة الجدد.'),href:'#contact',cta:b('Ask about the next one','اسأل عن موعدها')},
 ]},
 events:[
  {id:'farewell-2026',title:b('2026 farewell with OSA Hamilton','الفعالية الختامية 2026 مع جمعية هاملتون'),date:'2026-10-17',time:'16:30',venue:b('Shared with guests by invitation','يُعلن المكان للمدعوين'),
   summary:b('The Auckland and Hamilton associations’ closing event of the year, celebrating Omani Women’s Day and the 2026 graduates.','الفعالية الختامية لجمعيتي أوكلاند وهاملتون لعام 2026، احتفالاً بيوم المرأة العُمانية وبالخريجين.'),
   href:'https://www.instagram.com/osaauckland/p/DenPmfHAUxr/',source:b('Instagram @osaauckland, 17 Oct 2026','إنستغرام ‎@osaauckland، 17 أكتوبر 2026')},
  {id:'razzle-dazzle',title:b('Razzle Dazzle','Razzle Dazzle'),date:'2026-08-15',time:'13:30',venue:b('Shared with guests by invitation','يُعلن المكان للمدعوين'),
   summary:b('An afternoon of bedazzling, drinks and games hosted by OSAA. Dress code: pastel colours or floral.','فعالية من تنظيم الجمعية تشمل تزيين الإكسسوارات والمشروبات والألعاب. اللباس: ألوان هادئة أو نقشات زهور.'),
   href:'https://www.instagram.com/osaauckland/p/DcF99LGCTil/',source:b('Instagram @osaauckland, 16 Aug 2026','إنستغرام ‎@osaauckland، 16 أغسطس 2026')},
  {id:'winter-2026',title:b('Winter gathering','لقاء الشتاء'),date:'2026-07-11',time:'12:00',venue:b('One Tree Hill (Maungakiekie), Auckland','One Tree Hill ‏(Maungakiekie)، أوكلاند'),
   summary:b('A midwinter picnic and barbecue on one of Auckland’s volcanic cones.','نزهة وشواء في منتصف الشتاء على أحد المخاريط البركانية في أوكلاند.'),
   href:'https://www.instagram.com/osaauckland/p/DapaYzfiZ6L/',source:b('Instagram @osaauckland, 11 Jul 2026','إنستغرام ‎@osaauckland، 11 يوليو 2026')},
 ],
 timeline:[
  {when:b('March 2024','مارس 2024'),title:b('Opening evening','الأمسية الافتتاحية'),text:b('Students from the University of Auckland and AUT, with Omani graduates and the Cultural Attaché’s academic adviser, opened the academic year and welcomed new medical scholars.','افتتح طلبة جامعة أوكلاند وجامعة أوكلاند للتكنولوجيا العام الدراسي بحضور خريجين عُمانيين والمشرفة الأكاديمية في الملحقية، ورحّبوا بالطلبة الجدد المبتعثين لدراسة الطب.'),source:'Omani Cultural Attaché'},
  {when:b('2025','2025'),title:b('Ramadan in Auckland','رمضان في أوكلاند'),text:b('Ramadan gatherings for students spending the month away from home.','لقاءات رمضانية للطلبة الذين يقضون الشهر بعيداً عن أهاليهم.'),source:'Instagram'},
  {when:b('Early 2026','مطلع 2026'),title:b('Ramadan, Eid and the association hoodie','رمضان والعيد وهودي الجمعية'),text:b('Ramadan and Eid al-Fitr 2026 celebrations, and the association’s own hoodie.','احتفالات رمضان وعيد الفطر 2026، وإطلاق هودي الجمعية.'),source:'Instagram'},
  {when:b('July–August 2026','يوليو–أغسطس 2026'),title:b('Winter on One Tree Hill, then Razzle Dazzle','لقاء الشتاء ثم Razzle Dazzle'),text:b('A midwinter picnic and an afternoon of bedazzling and games.','نزهة في منتصف الشتاء، ثم فعالية للتزيين والألعاب.'),source:'Instagram'},
  {when:b('October 2026','أكتوبر 2026'),title:b('Farewell 2026','الفعالية الختامية 2026'),text:b('A shared closing event with OSA Hamilton for Omani Women’s Day and the year’s graduates.','فعالية ختامية مشتركة مع جمعية هاملتون احتفاءً بيوم المرأة العُمانية والخريجين.'),source:'Instagram'},
 ],
 contacts:[
  {kind:'email',value:'admin.osaa@gmail.com',href:'mailto:admin.osaa@gmail.com'},
  {kind:'instagram',value:'@osaauckland',href:IG},
 ],
};
