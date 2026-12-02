export type ConsultationDraft = {name:string;stage:string;destination:string;subject:string;message:string};

export function consultationMessage(draft:ConsultationDraft,arabic:boolean){
 const labels=arabic?['الاسم','المرحلة الدراسية','الوجهة المفضلة','التخصص','ما أحتاج المساعدة فيه']:['Name','Study stage','Preferred destination','Subject','What I would like help with'];
 const values=[draft.name,draft.stage,draft.destination,draft.subject,draft.message];
 return [arabic?'مرحباً أرجاء، أود حجز استشارة أولى مجانية.':'Hello Arjaa, I would like to arrange a complimentary first consultation.',...values.flatMap((value,i)=>value.trim()?[`${labels[i]}: ${value.trim()}`]:[])].join('\n\n');
}

export function consultationLinks(message:string,arabic:boolean){
 return {
  whatsapp:`https://wa.me/96872665405?text=${encodeURIComponent(message)}`,
  email:`mailto:arjaaom@gmail.com?subject=${encodeURIComponent(arabic?'طلب استشارة مع أرجاء':'A consultation with Arjaa')}&body=${encodeURIComponent(message)}`,
 };
}
