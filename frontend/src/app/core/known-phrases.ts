/** English text for fixed Bangla content that ships with the app or is stored as a standard value. */
const PHRASES: Record<string, string> = {
  'আপনার সমস্যাটি নিজের ভাষায় বলুন।': 'Please describe your problem in your own words.',
  'আবেদনকারী নাগরিক': 'Citizen applicant',
  'তথ্য পাওয়া যায়নি': 'Not provided',
  'জানা নেই': 'Not known',
  'ঢাকা': 'Dhaka',

  // Courts
  'ঢাকা জেলা ও দায়রা জজ আদালত': 'Dhaka District & Sessions Judge Court',
  'পারিবারিক আদালত ও মহানগর হাকিম আদালত, ঢাকা': 'Family Court & Metropolitan Magistrate Court, Dhaka',
  'নারী ও শিশু নির্যাতন দমন ট্রাইব্যুনাল, ঢাকা': 'Women & Children Repression Prevention Tribunal, Dhaka',
  'জাতীয় আইনগত সহায়তা প্রদান সংস্থা (NLASO) কেন্দ্রীয় ডেস্ক': 'National Legal Aid Services Organization (NLASO) Central Desk',

  // Demo profiles
  'এফসি': 'FC',
  'তাআ': 'TA',
  'ঢাকা আইনজীবী সমিতি (Dhaka Bar Association)': 'Dhaka Bar Association',
  'ঢাকা জেলা ও দায়রা জজ আদালত, নারী ও শিশু নির্যাতন দমন ট্রাইব্যুনাল': 'Dhaka District & Sessions Judge Court; Women & Children Repression Prevention Tribunal',
  '২০১৮ (তালিকাভুক্ত অ্যাডভোকেট)': '2018 (Enrolled advocate)',
  'অ্যানেক্স ভবন-৩, ঢাকা বার কাউন্সিল সংলগ্ন, ঢাকা জজ কোর্ট প্রাঙ্গণ': 'Annex Building 3, beside Dhaka Bar Council, Dhaka Judge Court premises',
  'বাংলাদেশ বার কাউন্সিল ভেরিফাইড (Demo)': 'Bar Council verified (Demo)',
  'জাতীয় আইনগত সহায়তা প্রদান সংস্থা (NLASO)': 'National Legal Aid Services Organization (NLASO)',
  'পারিবারিক ও মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত, ঢাকা': 'Family and Metropolitan Magistrate Courts, Dhaka',
  '২০২২ (NLASO সার্টিফাইড প্যারালেগাল)': '2022 (NLASO certified paralegal)',
  'জেলা লিগ্যাল এইড অফিস, ঢাকা জেলা আদালত ভবন': 'District Legal Aid Office, Dhaka District Court Building',
  'NLASO সার্টিফাইড প্যারালেগাল (Demo)': 'NLASO certified paralegal (Demo)',

  // Audit checklist
  'আঞ্চলিক ও বিষয়ভিত্তিক এখতিয়ার যাচাই': 'Territorial and subject-matter jurisdiction',
  'ঘটনার স্থান বা বিবাদীর স্থায়ী/বর্তমান বাসস্থান অনুযায়ী সংশ্লিষ্ট পারিবারিক আদালত বা ম্যাজিস্ট্রেট আদালত এখতিয়ারভুক্ত।': 'The family or magistrate court has jurisdiction based on where the incident occurred or where the respondent lives.',
  'পারিবারিক আদালত আইন ২০২৩, ধারা ৪ ও ৫': 'Family Courts Act 2023, sections 4 and 5',
  'তামাদি মেয়াদ ও কার্যকারণ নিরীক্ষা': 'Limitation period and cause of action',
  'ঘটনার সংঘটন তারিখ হতে তামাদি আইন ১৯০৮ অনুযায়ী নির্ধারিত মেয়াদের মধ্যে প্রতিকার প্রার্থনা করা হয়েছে কি না।': 'Whether relief was sought within the period set by the Limitation Act 1908, counted from the date of the incident.',
  'সুনির্দিষ্ট আইনি ধারা ও মামলার সারবত্তা': 'Applicable law and prima facie merit',
  'দাবিকৃত দেনমোহর, ভরণপোষণ, যৌতুক নিরোধ বা পারিবারিক সহিংসতার প্রযোজ্য ধারাসমূহ সঠিকভাবে চিহ্নিত।': 'The sections that apply to the dower, maintenance, dowry or domestic violence claim are correctly identified.',
  'যৌতুক নিরোধ ২০১৮ / দণ্ডবিধি ১৮৬০': 'Dowry Prohibition Act 2018 / Penal Code 1860',
  'বিবাহের মূল কাবিননামা / রেজিস্ট্রি দলিল যাচাই': 'Original marriage deed (Nikahnama) / registration',
  'দেনমোহর ও ভরণপোষণের দাবির সমর্থনে নিকাহনামা/তালাক নোটিশের সত্যায়িত অনুলিপি বা তলবযোগ্যতার রেকর্ড প্রস্তুত।': 'A certified copy of the Nikahnama or divorce notice, or a record that it can be summoned, is ready to support the claim.',
  'মুসলিম বিবাহ ও তালাক (নিবন্ধন) আইন ১৯৭৪': 'Muslim Marriages and Divorces (Registration) Act 1974',
  'আবেদনকারীর জাতীয় পরিচয়পত্র / জন্মনিবন্ধন কপি': "Applicant's national ID / birth registration copy",
  'আবেদনকারীর পরিচিতি, স্থায়ী ঠিকানা ও নাগরিক পরিচিতি নম্বর এনআইডি সার্ভার যাচাইযোগ্য।': "The applicant's identity, permanent address and ID number can be verified on the NID server.",
  'নাগরিক প্রমাণ ও সনাক্তকরণ বিধিমালা': 'Citizen identification rules',
  'মেডিকেল ইনজুরি সার্টিফিকেট / চিকিৎসকের প্রেসক্রিপশন': "Medical injury certificate / doctor's prescription",
  'শারীরিক নির্যাতন সংক্রান্ত অপরাধে ভিকটিম সাপোর্ট বা সরকারি হাসপাতালের চিকিৎসা সনদ পর্যালোচনা।': 'Review of the victim support or government hospital medical certificate in physical abuse cases.',
  'নারী ও শিশু নির্যাতন দমন আইন ২০০০, ধারা ৩২': 'Women & Children Repression Prevention Act 2000, section 32',
  'থানা জিডি / পুলিশ অভিযোগ বা প্রাথমিক রিপোর্ট': 'Police general diary (GD) or first information report (FIR)',
  'নিরাপত্তা ঝুঁকি বা পূর্ববর্তী শারীরিক হুমকির বিষয়ে সংশ্লিষ্ট থানায় সাধারণ ডায়েরি (GD) হয়েছে কি না।': 'Whether a general diary was filed at the police station about safety risks or earlier threats.',
  'পুলিশ রেগুলেশন বেঙ্গল (PRB)': 'Police Regulations Bengal (PRB)',
  'প্রি-কেইস লিগ্যাল এইড মিডিয়েশন (ADR) পরীক্ষা': 'Pre-case legal aid mediation (ADR)',
  'আদালতে মোকদ্দমা দায়েরের পূর্বে জেলা লিগ্যাল এইড অফিসারের মাধ্যমে মধ্যস্থতার আইনগত সুযোগ পরীক্ষা করা হয়েছে।': 'Mediation through the District Legal Aid Officer was considered before filing in court.',
  'আইনগত সহায়তা প্রদান আইন ২০০০, ধারা ২১ক': 'Legal Aid Services Act 2000, section 21A',
  'জরুরি সুরক্ষা আদেশ': 'Interim protection order',
  'পারিবারিক সহিংসতা থেকে তাৎক্ষণিক সুরক্ষা পেতে জরুরি বাসস্থান বা অন্তর্বর্তীকালীন নিষেধাজ্ঞা প্রয়োজন কি না।': 'Whether emergency shelter or an interim injunction is needed for immediate protection from domestic violence.',
  'পারিবারিক সহিংসতা (সুরক্ষা) আইন ২০১০, ধারা ১১-১৪': 'Domestic Violence (Protection) Act 2010, sections 11–14'
};

// Bangla letters such as "য়" can be stored in two Unicode forms, so compare normalized text
const NORMALIZED = new Map(Object.entries(PHRASES).map(([bn, en]) => [bn.normalize('NFC'), en]));

export function findEnglish(bangla: string): string | undefined {
  return NORMALIZED.get(bangla.trim().normalize('NFC'));
}
