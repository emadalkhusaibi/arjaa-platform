import type {SocietyProfile} from './types';

// Sources (checked 29 Nov 2026):
// - instagram.com/osa_hamilton: bio, the Eid gathering reel (posted 5 Apr 2026; the gathering's date isn't given), and the event-registration
//   form linked in the bio (Ramadan iftar and dinner, 23 Mar 2025, Nawton, Hamilton)
// - Collaboration posts with @ouosa_nz (Dunedin) and @osaauckland: the Ramadan water well (completed
//   30 Apr 2025, with @alkhalijr.om) and the NZ Omani associations' hoodie (orders until 24 Apr 2026)
// - @osaauckland poster of 17 Oct 2026: the joint 2026 farewell
// - Oman Consulate General in Australia, Cultural Attaché, “Student associations” (contact email)
// The association has not published a student guide, so this page has no guide section. The
// WhatsApp number and street address on the 2025 form are left out on purpose.

const IG='https://www.instagram.com/osa_hamilton/';
const b=(en:string,ar:string)=>({en,ar});

export const hamiltonProfile:SocietyProfile={
 tagline:b('Omani students in the heart of the Waikato.','الطلبة العُمانيون في قلب منطقة وايكاتو.'),
 facts:[
  {value:'470+',label:b('Followers on Instagram','متابع على إنستغرام')},
  {value:'500',label:b('People a day get clean water from the 2025 Ramadan well','شخص يومياً يحصلون على مياه نظيفة من بئر رمضان 2025')},
  {value:'3',label:b('NZ Omani associations behind the joint hoodie','جمعيات عُمانية في نيوزيلندا وراء الهودي المشترك')},
  {value:'9 h',label:b('Ahead of Muscat in the NZ summer (8 in winter)','فارق التوقيت عن مسقط صيفاً (8 شتاءً)')},
 ],
 about:[
  b('The Omani Students Association in Hamilton (OSA Hamilton) brings together Omani students and their families in Hamilton, the main city of New Zealand’s Waikato region.',
    'تجمع جمعية الطلبة العُمانيين في هاملتون الطلبة العُمانيين وعائلاتهم في مدينة هاملتون، كبرى مدن منطقة وايكاتو في نيوزيلندا.'),
  b('It hosts iftars and Eid gatherings, and works closely with the Omani associations in Auckland and Dunedin: a Ramadan well that now gives a village clean water, a hoodie that carries Oman’s name across New Zealand, and a shared farewell for each year’s graduates.',
    'تقيم الجمعية الإفطارات ولقاءات العيد، وتعمل عن قرب مع جمعيتي أوكلاند ودنيدن: بئر رمضانية توفر اليوم المياه النظيفة لقرية كاملة، وهودي يحمل اسم عُمان في أنحاء نيوزيلندا، وحفل ختامي مشترك لخريجي كل عام.'),
  b('It is one of four Omani student associations in New Zealand, listed by Oman’s Cultural Attaché office in Australia.',
    'وهي واحدة من أربع جمعيات طلابية عُمانية في نيوزيلندا، وفق الملحقية الثقافية العُمانية في أستراليا.'),
 ],
 pillars:[
  {title:b('Gather like family','نجتمع كالعائلة'),text:b('Iftars where everyone brings a dish, and Eid gatherings in Hamilton.','إفطارات يحضر فيها كل شخص طبقاً، ولقاءات العيد في هاملتون.')},
  {title:b('Give back','العطاء'),text:b('Ramadan charity with the other NZ associations, like the 2025 water well.','العمل الخيري في رمضان مع جمعيات نيوزيلندا الأخرى، مثل بئر الماء عام 2025.')},
  {title:b('One Omani community in NZ','مجتمع عُماني واحد في نيوزيلندا'),text:b('Joint projects and events with Auckland and Dunedin.','مشاريع وفعاليات مشتركة مع أوكلاند ودنيدن.')},
 ],
 quote:{
  text:b('More than just a hoodie: it’s community, memories, and a little piece of home.','أكثر من مجرد هودي: هو مجتمع وذكريات وقطعة صغيرة من الوطن.'),
  by:b('The NZ Omani student associations, on their joint hoodie','جمعيات الطلبة العُمانيين في نيوزيلندا، عن الهودي المشترك'),
 },
 join:{steps:[
  {title:b('Follow @osa_hamilton','تابع ‎@osa_hamilton'),text:b('Iftars, Eid gatherings and registration forms are shared on Instagram.','تُنشر الإفطارات ولقاءات العيد ونماذج التسجيل على إنستغرام.'),href:IG,cta:b('Follow on Instagram','تابع على إنستغرام')},
  {title:b('Introduce yourself','عرّف بنفسك'),text:b('Moving to Hamilton? Email the association so it can welcome you.','قادم إلى هاملتون؟ راسل الجمعية لتستقبلك.'),href:'mailto:osahamilton@gmail.com',cta:b('Email the association','راسل الجمعية')},
  {title:b('Bring a dish','أحضر طبقاً'),text:b('Gatherings are relaxed and shared. Register when a form goes up, and come along.','اللقاءات بسيطة ومشتركة. سجّل عند نشر النموذج، وتعال.'),href:'#contact',cta:b('Ask about the next one','اسأل عن الموعد القادم')},
 ]},
 events:[
  {id:'farewell-2026',title:b('2026 farewell with OSA Auckland','الفعالية الختامية 2026 مع جمعية أوكلاند'),date:'2026-10-17',time:'16:30',venue:b('Shared with guests by invitation','يُعلن المكان للمدعوين'),
   summary:b('The Hamilton and Auckland associations’ closing event of the year, celebrating Omani Women’s Day and the 2026 graduates.','الفعالية الختامية لجمعيتي هاملتون وأوكلاند لعام 2026، احتفالاً بيوم المرأة العُمانية وبالخريجين.'),
   href:'https://www.instagram.com/osaauckland/p/DenPmfHAUxr/',source:b('Instagram @osaauckland, 17 Oct 2026','إنستغرام ‎@osaauckland، 17 أكتوبر 2026')},
  {id:'iftar-2025',title:b('Ramadan iftar and dinner','إفطار وعشاء رمضاني'),date:'2025-03-23',venue:b('Nawton, Hamilton','نوتن، هاملتون'),
   summary:b('An iftar and dinner for the community, with guests invited to bring a dish to share.','إفطار وعشاء للمجتمع، مع دعوة الحضور لإحضار طبق للمشاركة.'),
   source:b('OSA Hamilton registration form','نموذج تسجيل جمعية هاملتون')},
 ],
 timeline:[
  {when:b('March 2025','مارس 2025'),title:b('Ramadan iftar and dinner','إفطار وعشاء رمضاني'),text:b('A shared iftar in Nawton, Hamilton.','إفطار جماعي في نوتن، هاملتون.'),source:'OSA Hamilton'},
  {when:b('April 2025','أبريل 2025'),title:b('A water well for a village','بئر ماء لقرية كاملة'),text:b('With Dunedin, Auckland and @alkhalijr.om, a Ramadan project dug a well in Pakistan that gives about 500 people clean water every day.','بالتعاون مع دنيدن وأوكلاند و‎@alkhalijr.om، حُفرت بئر في باكستان خلال رمضان توفر المياه النظيفة لنحو 500 شخص يومياً.'),source:'Instagram @ouosa_nz'},
  {when:b('Eid al-Fitr 2026','عيد الفطر 2026'),title:b('Eid in Hamilton, and the NZ hoodie','العيد في هاملتون وهودي نيوزيلندا'),text:b('An Eid gathering in Hamilton, then in April a hoodie designed with the Auckland and Dunedin associations, with free pickup in all three cities.','تجمع العيد في هاملتون، ثم في أبريل هودي صُمّم مع جمعيتي أوكلاند ودنيدن مع استلام مجاني في المدن الثلاث.'),source:'Instagram'},
  {when:b('October 2026','أكتوبر 2026'),title:b('Farewell 2026','الفعالية الختامية 2026'),text:b('A shared closing event with OSA Auckland for Omani Women’s Day and the year’s graduates.','فعالية ختامية مشتركة مع جمعية أوكلاند احتفاءً بيوم المرأة العُمانية والخريجين.'),source:'Instagram @osaauckland'},
 ],
 contacts:[
  {kind:'email',value:'osahamilton@gmail.com',href:'mailto:osahamilton@gmail.com'},
  {kind:'instagram',value:'@osa_hamilton',href:IG},
 ],
};
