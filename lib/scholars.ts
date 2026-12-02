import content from './content.json';

const pair = (en:string, ar:string) => ({en,ar});
export const scholars = [
  {
    id:'fajer-al-balushi', name:pair('Fajer Al Balushi','فجر البلوشية'),
    image:'/assets/5e2c0b690515.jpg', region:'uk', country:pair('Scotland, UK','اسكتلندا، المملكة المتحدة'),
    focus:pair('Community leadership','قيادة المجتمع'), institution:pair('Scotland Lead Ambassador','سفيرة أرجاء الرئيسية في اسكتلندا'),
    description:pair('Fajer leads ARJAA’s Scottish chapter, helping Omani students find guidance, mentorship and a sense of belonging across Scotland.','تقود فجر فرع أرجاء في اسكتلندا، وتساند الطلاب العُمانيين بالإرشاد والتوجيه وبناء مجتمع يشعرون فيه بالانتماء.'),
    topics:[pair('Settling into Scotland','الاستقرار في اسكتلندا'),pair('Student community','المجتمع الطلابي'),pair('Peer mentorship','إرشاد الأقران')],
    source:'https://www.arjaaom.com/meet-the-team',
  },
  ...content.scholars.map((person,index)=>({
    id:['shihab-al-kindi','rawan-al-sidairi','tariq-al-quri'][index], name:person.name, image:person.image,
    region:['usa','nz','uk'][index], country:person.country,
    focus:[pair('Engineering ambitions','طموح هندسي'),pair('Mathematics education','تعليم الرياضيات'),pair('Medicine','الطب')][index],
    institution:[pair('UWC-USA','UWC-USA'),pair('University of Auckland','جامعة أوكلاند'),pair('University of Glasgow','جامعة غلاسكو')][index],
    description:[
      pair('An Omani scholar at UWC-USA with an ambition to pursue hydrogen engineering. Shihab shares his study-abroad experience through leadership and social media.','طالب عُماني في UWC-USA يطمح إلى دراسة هندسة الهيدروجين. يشارك شهاب تجربته الدراسية عبر القيادة الطلابية ومنصات التواصل.'),
      pair('Rawan studies Mathematics Education at the University of Auckland. She shares her scholarship journey to help other students approach studying abroad with confidence.','تدرس روان تعليم الرياضيات في جامعة أوكلاند. تشارك رحلتها مع الابتعاث لتساعد الطلاب على الإقدام على الدراسة في الخارج بثقة.'),
      pair('A medical student at the University of Glasgow, Tariq shares insights into life abroad and the experience of studying medicine in Scotland.','يدرس طارق الطب في جامعة غلاسكو، ويشارك رؤى عن الحياة في الخارج وتجربة دراسة الطب في اسكتلندا.'),
    ][index],
    topics:[
      [pair('UWC experience','تجربة UWC'),pair('Life in the USA','الحياة في أمريكا'),pair('Study aspirations','الطموحات الدراسية')],
      [pair('Scholarship journeys','رحلات الابتعاث'),pair('Life in New Zealand','الحياة في نيوزيلندا'),pair('Education','التعليم')],
      [pair('Studying medicine','دراسة الطب'),pair('Life in Glasgow','الحياة في غلاسكو'),pair('Preparing to travel','الاستعداد للسفر')],
    ][index], source:'https://www.arjaaom.com/meet-our-ambassadors',
  })),
];
export type Scholar = typeof scholars[number];
// Editorial selection supplied by ARJAA. Keep the edition explicit, not rolling.
export const ambassadorOfTheMonth = {id:'fajer-al-balushi', edition:pair('October 2026','أكتوبر ٢٠٢٦')};
