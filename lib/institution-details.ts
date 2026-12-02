import { type Institution } from './destinations';

export const subjectLabels: Record<string, [string, string]> = {
 engineering:['Engineering','الهندسة'], business:['Business','إدارة الأعمال'], health:['Medicine & health','الطب والصحة'], law:['Law','القانون'], computing:['Computing','الحوسبة'], sciences:['Sciences','العلوم'], arts:['Arts & humanities','الفنون والعلوم الإنسانية'], design:['Architecture & design','العمارة والتصميم'], environment:['Environment & agriculture','البيئة والزراعة'], school:['School education','التعليم المدرسي'], research:['Research','البحث العلمي']
};
// Discovery tags drawn from the Arjaa guide; UK additions use the linked official course catalogues.
const areas:Record<string,string[]>={
 'usa-0':['business','health','law'],'usa-1':['engineering','health','business'],'usa-2':['law','business','health'],'usa-3':['sciences','engineering','business'],'usa-4':['engineering','computing','environment'],'usa-5':['research'],'usa-6':['engineering','sciences','business'],'usa-7':['engineering','design','environment'],'usa-8':['engineering','business','health'],'usa-9':['school'],'usa-10':['school'],'usa-11':['school','sciences','arts'],
 'uk-0':['engineering','business','arts'],'uk-1':['engineering','computing','sciences'],'uk-2':['engineering','health','business','computing'],'uk-3':['research'],'uk-4':['business','arts'],'uk-5':['engineering','sciences'],'uk-6':['engineering','business','design'],'uk-7':['design','business','computing'],'uk-8':['engineering','business'],'uk-9':['business','computing'],
 'canada-0':['health','engineering','law','computing'],'canada-1':['engineering','sciences','business','health'],'canada-2':['school','sciences','arts'],'canada-3':['school'],
 'ireland-0':['health'],'germany-0':['engineering','business','design'],'germany-1':['engineering','computing','sciences','business'],'germany-2':['engineering','health','environment'],'netherlands-0':['school'],
 'australia-0':['health','law','engineering','business'],'australia-1':['engineering','computing','design','law','business'],'australia-2':['health','engineering','law'],'france-0':['health','sciences','law'],'new-zealand-0':['engineering','health','law','business'],'new-zealand-1':['health','sciences']
};
export const courseLinks:Record<string,string>={
 'uk-0':'https://www.ucl.ac.uk/prospective-students/undergraduate/degrees',
 'uk-1':'https://study.ed.ac.uk/undergraduate',
 'uk-2':'https://www.sheffield.ac.uk/undergraduate/courses',
 'uk-3':'https://www.liverpool.ac.uk/international/find-a-course/',
 'uk-4':'https://www.manchester.ac.uk/study/undergraduate/courses/',
 'uk-5':'https://www.gla.ac.uk/undergraduate/degrees/index.html',
 'uk-6':'https://www.strath.ac.uk/courses/',
 'uk-7':'https://www.ntu.ac.uk/study-and-courses/undergraduate/subject-areas',
 'uk-8':'https://www.port.ac.uk/study/subject-area',
 'uk-9':'https://www.glos.ac.uk/study/subjects/',
 'usa-5':'https://undergrad.osu.edu/majors-and-academics/majors',
 'new-zealand-0':'https://www.auckland.ac.nz/en/study/international-students/study-options-for-international-students.html',
 'canada-2':'https://www.smus.ca/senior-school/subject-areas/advanced-placement'
};
export const subjectIds=(u:Institution)=>areas[u.id]||['research'];
export const subjectText=(u:Institution,lang:'en'|'ar')=>subjectIds(u).map(id=>subjectLabels[id][lang==='ar'?1:0]);
export const schoolCurricula:Record<string,[string,string]>={
 'usa-9':['IB Diploma','دبلوم البكالوريا الدولية'],
 'usa-10':['College preparation','الإعداد الجامعي'],
 'usa-11':['College preparation','الإعداد الجامعي'],
 'canada-2':['Advanced Placement (AP)','التنسيب المتقدم (AP)'],
 'canada-3':['College preparation','الإعداد الجامعي'],
 'netherlands-0':['IB Diploma & Career-related Programme','دبلوم البكالوريا الدولية والبرنامج المهني']
};
export const countryPlanning:Record<string,[string,string]>={
 uk:['Compare the exact degree, its modules, any placement year, and the entry requirements for your qualification. In Scotland, check the structure and duration of your chosen degree.','قارن التخصص ومقرراته وخيارات التدريب ومتطلبات القبول لشهادتك. وفي اسكتلندا، تحقّق من هيكل البرنامج ومدته.'],
 usa:['Look beyond the major: compare the campus, academic flexibility and practical learning opportunities. Check each institution’s international application instructions.','انظر إلى ما وراء التخصص: قارن الحرم ومرونة الخطة وفرص التعلم العملي. راجع تعليمات التقديم للطلاب الدوليين لدى كل مؤسسة.'],
 canada:['Start by choosing between school and university. For universities with several campuses, check where your programme is taught; for schools, review boarding and student care.','ابدأ بتحديد المرحلة المدرسية أو الجامعية. للجامعات متعددة الأحرام، تحقّق من مقر تدريس البرنامج؛ وللمدارس، راجع السكن والرعاية الطلابية.'],
 ireland:['For a health-science degree, check the entry route, clinical training and recognition requirements relevant to where you intend to practise.','لبرامج العلوم الصحية، تحقّق من مسار الالتحاق والتدريب السريري ومتطلبات الاعتراف في البلد الذي تنوي ممارسة المهنة فيه.'],
 germany:['Check the language of instruction for the exact programme, the required qualification and any preparatory route. Distinguish the institution from a specific campus or department.','تحقّق من لغة تدريس البرنامج والشهادة المطلوبة والمسار التحضيري إن وجد. ميّز بين الجامعة والحرم أو القسم المحدد.'],
 netherlands:['For a school programme, review the curriculum, age group, boarding arrangements and how the application route works for your circumstances.','للبرامج المدرسية، راجع المنهج والفئة العمرية وترتيبات السكن ومسار التقديم المناسب لظروفك.'],
 australia:['Compare the degree structure and campus carefully. Check whether a professional qualification requires a further stage of study after your first degree.','قارن هيكل الدرجة والحرم بعناية. تحقّق مما إذا كان التأهيل المهني يتطلب مرحلة دراسية إضافية بعد الدرجة الأولى.'],
 france:['Confirm the teaching language and application route for your chosen course. Ask about language preparation and the support available to international students.','تحقّق من لغة التدريس ومسار التقديم لتخصصك. اسأل عن الإعداد اللغوي والدعم المتاح للطلاب الدوليين.'],
 'new-zealand':['Compare your programme’s structure, teaching location and practical components. For professional degrees, review progression and recognition requirements.','قارن هيكل البرنامج ومقر التدريس والجوانب العملية. للتخصصات المهنية، راجع شروط الانتقال بين المراحل ومتطلبات الاعتراف.']
};
export const planSteps=[
 {id:'course',title:['Find the right course','حدّد البرنامج المناسب'],body:['Read the modules, degree structure, duration and teaching location. Save the exact course link for your discussion with Arjaa.','اقرأ المقررات وهيكل الدرجة ومدتها ومقر التدريس. احتفظ برابط البرنامج لمناقشته مع أرجاء.']},
 {id:'entry',title:['Check your entry route','راجع مسار القبول'],body:['Check academic and language requirements for your qualification. Note any portfolio, interview, foundation year or subject prerequisites.','تحقّق من المتطلبات الأكاديمية واللغوية لشهادتك. دوّن متطلبات ملف الأعمال أو المقابلة أو السنة التأسيسية أو المواد المطلوبة.']},
 {id:'budget',title:['Build a complete budget','ضع ميزانية متكاملة'],body:['Review current tuition, accommodation and living costs. Check scholarship conditions and funding eligibility with the relevant provider.','راجع الرسوم الحالية والسكن وتكاليف المعيشة. تحقّق من شروط المنح وأهلية التمويل لدى الجهة المعنية.']},
 {id:'documents',title:['Prepare your application','جهّز طلبك'],body:['Confirm the intake and deadline. List the transcripts, references, personal statement and any other documents requested by the institution.','تأكّد من موعد بدء الدراسة وآخر موعد للتقديم. جهّز قائمة بالكشوف والتوصيات والبيان الشخصي وأي مستندات تطلبها المؤسسة.']}
] as const;
