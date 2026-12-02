import summary from './ministry-summary.json';

export const ministrySource = 'https://eservices.moheri.gov.om/student/findextuniversity.aspx?culture=ar';
export const ministrySnapshot = '2026-09-28';
export const ministryDocuments = summary.documents;
export const ministryCountries = ministryDocuments.filter(d => d.slug !== 'distance-learning');
export const ministryEntryCount = summary.entryCount;
export type MinistryDocument = typeof ministryDocuments[number];
export type MinistryEntry = {id:string;name:string;number:string;page:number;website:string;country:string;aliases?:string;note?:[string,string];cms?:import('./cms-types').CmsUniversity};
export const regions:Record<string,[string,string]> = {
 africa:['Africa','أفريقيا'],arab:['Arab countries','الدول العربية'],asia:['Asia','آسيا'],europe:['Europe','أوروبا'],gulf:['Gulf countries','دول الخليج'],oceania:['Oceania','أوقيانوسيا'],americas:['North America','أمريكا الشمالية'],
};
export const importantNotes:Record<string,[string,string]> = {
 usa:['The US guide records a suspension of enrolment in MLS and LLM programmes under the decision dated 7 April 2021. Read page 1 before considering a law programme.','يسجل دليل الولايات المتحدة وقف الالتحاق ببرنامجي MLS وLLM بموجب القرار المؤرخ ٧ أبريل ٢٠٢١. راجع الصفحة الأولى قبل اختيار برنامج في القانون.'],
 russia:['The Russian guide records suspension of recognition of medical institutions and enrolment in human medicine; the decision extends to all medical and health specialities. Read page 1.','يسجل دليل روسيا وقف الاعتراف بالمؤسسات الطبية ووقف الالتحاق بالطب البشري، مع سريان القرار على جميع التخصصات الطبية والصحية. راجع الصفحة الأولى.'],
 jordan:['The guide has an application process and education-speciality conditions on page 1. Several universities are limited to the programmes named in their individual rows.','يتضمن الدليل إجراءات التقديم وشروط التخصصات التربوية في الصفحة الأولى. ويقتصر الاعتراف بعدة جامعات على البرامج المحددة في صفوفها.'],
 malaysia:['Check the MQA accreditation and programme conditions in each row. The Asia Pacific University entry is limited to doctoral programmes, and UniSZA has a medicine exception.','راجع اعتماد MQA وشروط البرامج في كل صف. يقتصر إدراج جامعة آسيا باسيفيك على برامج الدكتوراه، مع استثناء للطب في جامعة السلطان زين العابدين.'],
 lithuania:['The five entries in this guide are limited to master’s and doctoral study. Read the study-level column before choosing a programme.','تقتصر المؤسسات الخمس في هذا الدليل على الماجستير والدكتوراه. راجع عمود المراحل الدراسية قبل اختيار البرنامج.'],
 kenya:['The guide requires programmes accredited by Kenya’s Commission for University Education, in addition to prior Ministry approval.','يشترط الدليل اعتماد البرامج من هيئة التعليم الجامعي الكينية، إلى جانب موافقة الوزارة المسبقة.'],
 egypt:['The guide does not recognise correspondence or open-education study, and records a suspension of enrolment in education doctorates from January 2023. Institution-specific subjects, levels and exceptions also apply. Read page 1 and the complete institution row.','لا يعترف الدليل بالدراسة بالمراسلة أو بنظام التعليم المفتوح، ويسجل وقف الالتحاق بالدكتوراه في التخصصات التربوية من يناير ٢٠٢٣. وتطبق شروط التخصصات والمراحل والاستثناءات الخاصة بكل مؤسسة. اقرأ الصفحة الأولى وصف المؤسسة كاملاً.'],
 bahrain:['The guide does not permit dual programmes. Private-institution programmes must have approval from Bahrain’s Higher Education Council. Check the permitted programmes, study levels and attendance conditions in each row.','لا يسمح الدليل بالبرامج المزدوجة. ويشترط اعتماد برامج المؤسسات الخاصة من مجلس التعليم العالي البحريني. راجع البرامج والمراحل وشروط الحضور المحددة في كل صف.'],
 kuwait:['The guide lists specific programme and study-level conditions. An institution’s name alone does not establish approval for every course.','يحدد الدليل شروطاً للبرامج والمراحل الدراسية. إدراج اسم المؤسسة وحده لا يعني الموافقة على جميع برامجها.'],
 qatar:['Review the subject and study-level columns, including campus-specific entries, before selecting a programme.','راجع أعمدة التخصصات والمراحل الدراسية والمؤسسات ذات الفروع المحددة قبل اختيار البرنامج.'],
 uae:['The guide separates public and private institutions and includes programme, degree-level and campus conditions.','يفصل الدليل بين المؤسسات الحكومية والخاصة ويتضمن شروطاً للبرامج والمراحل والفروع.'],
 india:['The original tables include constituent and affiliated colleges, cities and accrediting bodies. Search identifies the main entries; open their pages for the full college breakdown.','تتضمن الجداول الأصلية الكليات التابعة والمنتسبة والمدن وجهات الاعتماد. يعرض البحث المؤسسات الرئيسية؛ افتح صفحاتها للاطلاع على تفاصيل الكليات كاملةً.'],
};
export const onlineRules:[string,string][] = [
 ['Obtain written Ministry approval before starting the programme.','احصل على موافقة الوزارة الخطية قبل بدء الدراسة.'],
 ['The institution must be recommended for on-campus study, provide face-to-face programmes and also offer distance-learning programmes.','يجب أن تكون المؤسسة موصى بالدراسة بها، وتقدم برامج حضورية وأخرى بنظام التعليم الإلكتروني عن بُعد.'],
 ['The institution must meet the top-500 requirement stated for QS and Times Higher Education in the year of enrolment. Confirm its application with the Ministry.','يجب استيفاء شرط أفضل ٥٠٠ مؤسسة حسب QS وTimes Higher Education في سنة الالتحاق. تحقّق من تطبيق الشرط مع الوزارة.'],
 ['Postgraduate study only: postgraduate diploma, master’s and doctorate. Experienced-professional master’s routes are limited to the UK, Australia, New Zealand and Ireland.','للدراسات العليا فقط: دبلوم الدراسات العليا والماجستير والدكتوراه. يقتصر الماجستير بنظام ذوي الخبرة على المملكة المتحدة وأستراليا ونيوزيلندا وإيرلندا.'],
 ['The document permits subjects such as management, humanities and computer science when they do not require practical or field skills. Subjects requiring those skills are excluded.','يسمح بالتخصصات الإدارية والإنسانية وعلوم الحاسب وغيرها التي لا تتطلب مهارات عملية أو ميدانية. لا يسمح بالتخصصات التي تتطلب هذه المهارات.'],
 ['If in-person examinations are required, take them at the university’s main campus or a body approved by the Ministry.','إذا تطلب البرنامج امتحانات حضورية، فتُؤدى في المقر الرئيسي للجامعة أو لدى جهة تقرّها الوزارة.'],
 ['An intermediary may only provide the virtual environment; it must not intervene in the academic component.','يقتصر دور الجهة الوسيطة على توفير البيئة الافتراضية دون التدخل في الجانب الأكاديمي.'],
];
export function normaliseGuide(value:string){return value.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
