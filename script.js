(function () {
  'use strict';

  var WA_INTL = '8801834534613';
  var currentLang = localStorage.getItem('dmnu_lang') || 'bn';
  var selectedMode = 'jashore';
  var selectedCareCat = 'all';

  var TEXT = {
    bn: {
      demoLabel: 'ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ',
      brandName: 'ডাঃ মোঃ নাসির উদ্দীন',
      brandRole: 'নাক, কান ও গলা রোগ বিশেষজ্ঞ • যশোর ও কালীগঞ্জ',
      navSchedule: 'সময়সূচি',
      navCare: 'চিকিৎসাসেবা',
      navChambers: 'চেম্বার',
      navAbout: 'পরিচিতি',
      navSerial: 'সিরিয়াল',
      navFaq: 'জিজ্ঞাসা',
      langSwitch: 'English',
      headerCta: 'সিরিয়াল নিন',
      workplaceChip: 'সহকারী অধ্যাপক • আর্মি মেডিকেল কলেজ যশোর',
      heroName: 'ডাঃ মোঃ নাসির উদ্দীন',
      heroSpec: 'নাক, কান ও গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
      heroDeg: 'এম.বি.বি.এস (ঢাবি), ডি.এল.ও (বিএসএমএমইউ)',
      heroDept: 'নাক, কান, গলা এবং হেড-নেক সার্জারি বিভাগ — আর্মি মেডিকেল কলেজ যশোর',
      miniJashoreTitle: 'যশোর: জেনেসিস হাসপাতাল',
      miniJashoreTime: 'শনি–বৃহঃ • বিকাল ৪:০০ – রাত ৮:০০',
      miniJashoreFee: 'নতুন ৳৭০০ • ফলো-আপ ৳৬০০',
      miniKaliganjTitle: 'কালীগঞ্জ: সিটি মেডিকেল',
      miniKaliganjTime: 'প্রতি শুক্রবার • সকাল ১০:০০ – বিকাল ৩:০০',
      miniKaliganjFee: 'নতুন ৳৬০০ • ফলো-আপ ৳৫০০',
      btnSerial: 'অনলাইন সিরিয়াল নিন',
      btnCall: 'কল: ০১৮৩৪-৫৩৪৬১৩',
      btnWaHero: 'WhatsApp মেসেজ',
      heroNote: 'জেনেসিস হাসপাতাল ফোন: ০১৭১৫-২৫৫৫৫৫, ০১৭৯৫-২৫৫৫৫২, ০২-৪৭৭৭৬১৪৭৪, ০২-৪৭৯৭৬৯৪১৪',
      chipBmdc: 'BMDC: A-89593',
      chipExp: '১০ বছরের অভিজ্ঞতা',
      scheduleKicker: 'দুই জেলার চেম্বার',
      scheduleTitle: 'সাপ্তাহিক সময়সূচি, ফি ও অবস্থান',
      scheduleSub: 'শুক্রবার ছাড়া সপ্তাহের ৬ দিন যশোরে এবং প্রতি শুক্রবার কালীগঞ্জে রোগী দেখেন।',
      jashoreTag: 'চেম্বার ১ • শনি – বৃহস্পতি',
      jashoreHosp: 'জেনেসিস হাসপাতাল, যশোর',
      jashoreAddr: '১৬২/১, হযরত গরীবশাহ রোড (ফাতেমা হাসপাতালের বিপরীতে), যশোর সদর',
      tblDays: 'দিন',
      tblTime: 'রোগী দেখার সময়',
      tblNew: 'নতুন রোগী ফি',
      tblFollow: 'ফলো-আপ ফি',
      tblSerialPhone: 'সিরিয়াল ও হটলাইন',
      jashoreDays: 'শনি – বৃহস্পতি (শুক্রবার বন্ধ)',
      jashoreTime: 'বিকাল ৪:০০ – রাত ৮:০০',
      jashoreNewFee: '৳৭০০',
      jashoreFollowFee: '৳৬০০ (৯০ দিনের মধ্যে)',
      jashorePhones: '০১৮৩৪-৫৩৪৬১৩ • ০১৭১৫-২৫৫৫৫৫',
      jashoreNote: 'সিরিয়াল খোলা: প্রতিটি সেশনের ১ দিন আগে সকাল ৮:১৫ – রাত ৮:১৫ পর্যন্ত।',
      kaliganjTag: 'চেম্বার ২ • প্রতি শুক্রবার',
      kaliganjHosp: 'সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টার',
      kaliganjAddr: 'মেইন বাস স্ট্যান্ড, কালীগঞ্জ, ঝিনাইদহ',
      kaliganjDays: 'প্রতি শুক্রবার',
      kaliganjTime: 'সকাল ১০:০০ – বিকাল ৩:০০',
      kaliganjNewFee: '৳৬০০',
      kaliganjFollowFee: '৳৫০০ (৫০ দিনের মধ্যে)',
      kaliganjPhones: '০১৮৩৪-৫৩৪৬১৩ (কল / WhatsApp)',
      kaliganjNote: 'সিরিয়াল খোলা: প্রতিটি সেশনের ১ দিন আগে সকাল ৯:২৯ – রাত ৮:২৯ পর্যন্ত।',
      btnBookThis: 'এই চেম্বারে সিরিয়াল',
      btnMap: 'Google Maps-এ দেখুন',
      careKicker: 'ইএনটি সেবাসমূহ',
      careTitle: 'যে সকল রোগের চিকিৎসা ও অপারেশন করা হয়',
      careSub: 'প্রয়োজন অনুযায়ী ক্যাটাগরি বেছে রোগ ও চিকিৎসার বিস্তারিত দেখুন।',
      tabAll: 'সবগুলো (৮)',
      tabEar: 'কান',
      tabNose: 'নাক ও সাইনাস',
      tabThroat: 'গলা ও হেড-নেক',
      careItems: [
        { num: '০১', cat: 'throat', title: 'গলা ব্যথা, টনসিল ও এডেনয়েডের সমস্যা', desc: 'বারবার গলা ব্যথা, ঢোক গিলতে কষ্ট, শিশুদের নাক ডাকা ও বড় টনসিল বা এডেনয়েডের চিকিৎসা।' },
        { num: '০২', cat: 'throat', title: 'মুখগহ্বর, মুখমণ্ডল ও জিহ্বার ক্ষত ও টিউমার', desc: 'মুখের ভেতর ও জিহ্বার দীর্ঘদিনের ঘা, সাদা দাগ বা সন্দেহজনক টিউমারের পরীক্ষা ও সার্জারি।' },
        { num: '০৩', cat: 'ear', title: 'কান পাকা, কান থেকে পুঁজ পড়া, কম শোনা, কানে ভোঁ ভোঁ শব্দ', desc: 'দীর্ঘদিনের কান পাকা, কানে সংক্রমণ, শ্রবণশক্তি হ্রাস এবং কানে ভোঁ ভোঁ শব্দ হওয়ার চিকিৎসা।' },
        { num: '০৪', cat: 'nose', title: 'নাকের অ্যালার্জি, সাইনোসাইটিস, নাক দিয়ে রক্ত পড়া', desc: 'সকালবেলা হাঁচি, নাক বন্ধ থাকা, সাইনাসের মাথাব্যথা এবং নাক দিয়ে রক্ত পড়ার চিকিৎসা।' },
        { num: '০৫', cat: 'throat', title: 'কণ্ঠস্বর বসে যাওয়া ও কণ্ঠনালির পলিপ ও টিউমার', desc: 'দীর্ঘদিন গলা ভাঙা, স্বর পরিবর্তন এবং ভোকাল কর্ডের পলিপ বা টিউমারের মূল্যায়ন।' },
        { num: '০৬', cat: 'nose', title: 'নাকের হাড় বাঁকা, মাংস বৃদ্ধি, পলিপ ও টিউমার', desc: 'ডিএনএস (DNS), নাসাল পলিপ ও নাকে মাংস বৃদ্ধির কারণে শ্বাসকষ্টের চিকিৎসা ও সার্জারি।' },
        { num: '০৭', cat: 'ear', title: 'নাক, কান, গলায় কিছু আটকে গেলে বের করা', desc: 'শিশুদের নাক-কানে পুঁতি, বীজ বা গলায় মাছের কাঁটা আটকে গেলে নিরাপদে অপসারণ।' },
        { num: '০৮', cat: 'ear', title: 'কানের পর্দা লাগানো ও মাস্টয়েড অপারেশন', desc: 'দীর্ঘদিনের কান পাকা রোগীর কানের পর্দা জোড়া লাগানো (টিমপ্যানোপ্লাস্টি) ও মাস্টয়েড অপারেশন।' }
      ],
      aboutKicker: 'চিকিৎসক পরিচিতি',
      aboutTitle: 'যোগ্যতা, কর্মস্থল ও অভিজ্ঞতা',
      aboutP1: 'ডাঃ মোঃ নাসির উদ্দীন ঢাকা বিশ্ববিদ্যালয় থেকে এম.বি.বি.এস এবং বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (বিএসএমএমইউ) থেকে ডি.এল.ও ডিগ্রি অর্জন করেছেন।',
      aboutP2: 'বর্তমানে তিনি আর্মি মেডিকেল কলেজ, যশোর-এর নাক, কান, গলা এবং হেড-নেক সার্জারি বিভাগে সহকারী অধ্যাপক হিসেবে কর্মরত আছেন।',
      aboutP3: 'গত ১০ বছর ধরে তিনি বাংলা ও ইংরেজি মাধ্যমে রোগীদের নাক, কান, গলা এবং হেড-নেক অঞ্চলের মেডিকেল ও সার্জিক্যাল চিকিৎসা পরামর্শ দিয়ে আসছেন।',
      tl1T: 'সহকারী অধ্যাপক — নাক, কান, গলা ও হেড-নেক সার্জারি বিভাগ',
      tl1S: 'আর্মি মেডিকেল কলেজ যশোর (বর্তমান কর্মস্থল)',
      tl2T: '১০ বছরের ক্লিনিক্যাল ও সার্জিক্যাল অভিজ্ঞতা',
      tl2S: 'বিএমডিসি রেজিঃ নং: A-89593 (যাচাইকৃত)',
      tl3T: 'ডি.এল.ও (DLO) — অটোল্যারিঙ্গোলজি',
      tl3S: 'বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (বিএসএমএমইউ)',
      tl4T: 'এম.বি.বি.এস (MBBS)',
      tl4S: 'ঢাকা বিশ্ববিদ্যালয় (ঢাবি)',
      bookingKicker: 'অনলাইন সিরিয়াল',
      bookingTitle: 'চেম্বার, তারিখ ও সেশন বেছে সিরিয়াল দিন',
      bookingSub: 'চেম্বার বাছলে সেই চেম্বারের নির্দিষ্ট তারিখ ও সময় অটো আসবে। ফরম জমা দিলে WhatsApp-এ তথ্য তৈরি হয়ে যাবে।',
      modeJashore: 'যশোর চেম্বার (জেনেসিস হাসপাতাল)',
      modeJashoreSub: 'শনি–বৃহঃ • বিকাল ৪–৮টা • ফি ৳৭০০',
      modeKaliganj: 'কালীগঞ্জ চেম্বার (সিটি মেডিকেল)',
      modeKaliganjSub: 'প্রতি শুক্রবার • সকাল ১০–৩টা • ফি ৳৬০০',
      lblDate: 'সম্ভাব্য তারিখ *',
      lblSession: 'সেশন / সময় *',
      lblName: 'রোগীর পূর্ণ নাম *',
      lblPhone: 'আপনার মোবাইল নম্বর *',
      lblAge: 'বয়স (বছর)',
      lblType: 'রোগীর ধরন',
      typeNew: 'নতুন রোগী',
      typeFollow: 'পুরাতন / ফলো-আপ',
      lblProblem: 'মূল সমস্যা (সংক্ষেপে)',
      btnSubmitWa: 'WhatsApp-এ সিরিয়াল পাঠান (০১৮৩৪-৫৩৪৬১৩)',
      asideTitle: 'চেম্বারে আসার প্রস্তুতি ও নিয়ম',
      asideItems: [
        'আগের প্রেসক্রিপশন, অডিওমেট্রি বা এক্স-রে রিপোর্ট থাকলে সাথে আনুন',
        'বর্তমানে ব্যবহৃত ওষুধের তালিকা বা পাতা সাথে রাখুন',
        'যশোর সিরিয়াল: সেশনের ১ দিন আগে সকাল ৮:১৫ – রাত ৮:১৫',
        'কালীগঞ্জ সিরিয়াল: সেশনের ১ দিন আগে সকাল ৯:২৯ – রাত ৮:২৯'
      ],
      asideBoxTitle: 'সরাসরি ফোনে সিরিয়াল ও সহায়তা',
      faqKicker: 'জিজ্ঞাসা',
      faqTitle: 'সাধারণ প্রশ্ন ও উত্তর',
      faqQ1: 'কীভাবে সিরিয়াল কনফার্ম করব?',
      faqA1: 'উপরের ফরমে চেম্বার (যশোর বা কালীগঞ্জ), তারিখ ও সেশন বেছে WhatsApp-এ সিরিয়াল পাঠান অথবা সরাসরি ০১৮৩৪-৫৩৪৬১৩ নম্বরে কল করুন।',
      faqQ2: 'যশোর ও কালীগঞ্জে কোন কোন দিন বসেন?',
      faqA2: 'যশোরের জেনেসিস হাসপাতালে শুক্রবার ছাড়া প্রতিদিন বিকাল ৪টা থেকে রাত ৮টা, এবং কালীগঞ্জের সিটি মেডিকেলে প্রতি শুক্রবার সকাল ১০টা থেকে বিকাল ৩টা।',
      faqQ3: 'পরামর্শ ফি ও ফলো-আপ নিয়ম কী?',
      faqA3: 'যশোরে নতুন রোগী ৳৭০০ এবং ৯০ দিনের মধ্যে ফলো-আপ ৳৬০০। কালীগঞ্জে নতুন রোগী ৳৬০০ এবং ৫০ দিনের মধ্যে ফলো-আপ ৳৫০০।',
      faqQ4: 'চেম্বারে আসার সময় কী সাথে আনতে হবে?',
      faqA4: 'পূর্ববর্তী প্রেসক্রিপশন, অডিওমেট্রি/এক্স-রে/সিটি স্ক্যান রিপোর্ট এবং চলমান ওষুধের নাম সাথে আনবেন।',
      footerRole: 'এম.বি.বি.এস (ঢাবি), ডি.এল.ও (বিএসএমএমইউ) • সহকারী অধ্যাপক, আর্মি মেডিকেল কলেজ যশোর',
      footerNotice: 'এই ওয়েবসাইটের তথ্য রোগীর সচেতনতা ও চেম্বার সময়সূচি জানার জন্য; জরুরি অবস্থায় নিকটস্থ হাসপাতালে যোগাযোগ করুন।',
      footerCreditLabel: 'ডিজাইন ও ডেভলপড বাই',
      stickyCall: 'কল: ০১৮৩৪-৫৩৪৬১৩',
      stickyWa: 'অনলাইন সিরিয়াল'
    },
    en: {
      demoLabel: 'Demo Website — Client Preview',
      brandName: 'Dr. Md. Nasir Uddin',
      brandRole: 'ENT Specialist & Head-Neck Surgeon • Jashore & Kaliganj',
      navSchedule: 'Schedule',
      navCare: 'Treatments',
      navChambers: 'Chambers',
      navAbout: 'About',
      navSerial: 'Serial',
      navFaq: 'FAQ',
      langSwitch: 'বাংলা',
      headerCta: 'Book Serial',
      workplaceChip: 'Assistant Professor • Army Medical College Jashore',
      heroName: 'Dr. Md. Nasir Uddin',
      heroSpec: 'ENT Specialist & Head-Neck Surgeon',
      heroDeg: 'MBBS (DU), DLO (BSMMU)',
      heroDept: 'Dept. of ENT & Head-Neck Surgery — Army Medical College Jashore',
      miniJashoreTitle: 'Jashore: Genesis Hospital',
      miniJashoreTime: 'Sat–Thu • 4:00 PM – 8:00 PM',
      miniJashoreFee: 'New ৳700 • Follow-up ৳600',
      miniKaliganjTitle: 'Kaliganj: City Medical',
      miniKaliganjTime: 'Friday • 10:00 AM – 3:00 PM',
      miniKaliganjFee: 'New ৳600 • Follow-up ৳500',
      btnSerial: 'Book Online Serial',
      btnCall: 'Call: 01834-534613',
      btnWaHero: 'WhatsApp',
      heroNote: 'Genesis Hospital Phone: 01715-255555, 01795-255552, 02-477761474, 02-479769414',
      chipBmdc: 'BMDC: A-89593',
      chipExp: '10 Years Experience',
      scheduleKicker: 'Two District Chambers',
      scheduleTitle: 'Weekly Schedule, Fees & Locations',
      scheduleSub: 'Seeing patients 6 days a week in Jashore Sadar and every Friday in Kaliganj.',
      jashoreTag: 'Chamber 1 • Sat – Thu',
      jashoreHosp: 'Genesis Hospital, Jashore',
      jashoreAddr: '162/1, Hazrat Garib Shah Road (Opposite Fatema Hospital), Jashore Sadar',
      tblDays: 'Days',
      tblTime: 'Visiting Hours',
      tblNew: 'New Visit Fee',
      tblFollow: 'Follow-up Fee',
      tblSerialPhone: 'Serial & Hotline',
      jashoreDays: 'Sat – Thu (Closed Friday)',
      jashoreTime: '4:00 PM – 8:00 PM',
      jashoreNewFee: '৳700',
      jashoreFollowFee: '৳600 (within 90 days)',
      jashorePhones: '01834-534613 • 01715-255555',
      jashoreNote: 'Booking opens 1 day prior from 8:15 AM to 8:15 PM.',
      kaliganjTag: 'Chamber 2 • Every Friday',
      kaliganjHosp: 'City Medical & Diagnostic Center',
      kaliganjAddr: 'Main Bus Stand, Kaliganj, Jhenaidah',
      kaliganjDays: 'Every Friday',
      kaliganjTime: '10:00 AM – 3:00 PM',
      kaliganjNewFee: '৳600',
      kaliganjFollowFee: '৳500 (within 50 days)',
      kaliganjPhones: '01834-534613 (Call / WhatsApp)',
      kaliganjNote: 'Booking opens 1 day prior from 9:29 AM to 8:29 PM.',
      btnBookThis: 'Book This Chamber',
      btnMap: 'View on Google Maps',
      careKicker: 'ENT Treatments',
      careTitle: 'Conditions Treated & Surgeries',
      careSub: 'Filter by area to review outpatient evaluations and surgical ENT procedures.',
      tabAll: 'All (8)',
      tabEar: 'Ear',
      tabNose: 'Nose & Sinus',
      tabThroat: 'Throat & Head-Neck',
      careItems: [
        { num: '01', cat: 'throat', title: 'Sore Throat, Tonsillitis & Adenoid Problems', desc: 'Recurrent throat infection, swallowing pain, snoring in children, and enlarged tonsils/adenoids.' },
        { num: '02', cat: 'throat', title: 'Oral Cavity, Facial & Tongue Lesions or Tumors', desc: 'Evaluation and surgery for chronic mouth ulcers, white patches, and head-neck lumps.' },
        { num: '03', cat: 'ear', title: 'Ear Discharge, Hearing Loss & Tinnitus', desc: 'Care for chronic ear infection, pus discharge, hearing loss, and ringing sensations.' },
        { num: '04', cat: 'nose', title: 'Nasal Allergy, Sinusitis & Epistaxis', desc: 'Diagnosis and treatment for allergic sneezing, blocked nose, sinus headache, and nosebleeds.' },
        { num: '05', cat: 'throat', title: 'Hoarseness, Vocal Cord Polyps & Laryngeal Tumors', desc: 'Evaluation of prolonged voice change and benign or suspicious laryngeal growths.' },
        { num: '06', cat: 'nose', title: 'Deviated Septum, Turbinate Hypertrophy & Polyps', desc: 'Medical and surgical management for chronic nasal blockage (DNS / polyps).' },
        { num: '07', cat: 'ear', title: 'Foreign Body Removal (Ear, Nose & Throat)', desc: 'Safe office removal of stuck beads, seeds, or fish bones from ear, nose, or throat.' },
        { num: '08', cat: 'ear', title: 'Tympanoplasty & Mastoid Surgery', desc: 'Surgical repair of perforated eardrum and mastoid surgery for chronic ear disease.' }
      ],
      aboutKicker: 'About Physician',
      aboutTitle: 'Qualifications, Appointment & Experience',
      aboutP1: 'Dr. Md. Nasir Uddin graduated (MBBS) from the University of Dhaka and earned his DLO in Otolaryngology from BSMMU.',
      aboutP2: 'He currently serves as Assistant Professor in the Department of ENT & Head-Neck Surgery at Army Medical College Jashore.',
      aboutP3: 'With 10 years of experience, he provides consultation in Bangla and English for ear, nose, throat, and head-neck disorders.',
      tl1T: 'Assistant Professor — Dept. of ENT & Head-Neck Surgery',
      tl1S: 'Army Medical College Jashore (Current Post)',
      tl2T: '10 Years Clinical & Surgical Experience',
      tl2S: 'BMDC Registration: A-89593 (Verified)',
      tl3T: 'DLO — Otolaryngology',
      tl3S: 'Bangabandhu Sheikh Mujib Medical University (BSMMU)',
      tl4T: 'MBBS',
      tl4S: 'University of Dhaka (DU)',
      bookingKicker: 'Online Serial',
      bookingTitle: 'Select Chamber, Date & Session',
      bookingSub: 'Selecting a chamber filters valid upcoming dates and sessions automatically. Submit to open WhatsApp.',
      modeJashore: 'Jashore Chamber (Genesis Hospital)',
      modeJashoreSub: 'Sat–Thu • 4:00–8:00 PM • Fee ৳700',
      modeKaliganj: 'Kaliganj Chamber (City Medical)',
      modeKaliganjSub: 'Friday • 10:00 AM–3:00 PM • Fee ৳600',
      lblDate: 'Visiting Date *',
      lblSession: 'Session / Time *',
      lblName: 'Patient Full Name *',
      lblPhone: 'Your Mobile Number *',
      lblAge: 'Age (Years)',
      lblType: 'Patient Type',
      typeNew: 'New Patient',
      typeFollow: 'Follow-up Patient',
      lblProblem: 'Brief Symptoms',
      btnSubmitWa: 'Send Serial on WhatsApp (01834-534613)',
      asideTitle: 'Preparation & Booking Rules',
      asideItems: [
        'Bring previous prescriptions, audiometry, X-ray, or CT reports if done',
        'Carry your current medication list or strips',
        'Jashore booking opens 1 day prior: 8:15 AM – 8:15 PM',
        'Kaliganj booking opens 1 day prior: 9:29 AM – 8:29 PM'
      ],
      asideBoxTitle: 'Direct Phone Helpline',
      faqKicker: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      faqQ1: 'How do I confirm my serial?',
      faqA1: 'Select Jashore or Kaliganj in the form above, pick your date and session to send on WhatsApp, or call 01834-534613 directly.',
      faqQ2: 'Which days are the two chambers open?',
      faqA2: 'Genesis Hospital Jashore runs Sat–Thu from 4:00 PM to 8:00 PM. City Medical Kaliganj runs every Friday from 10:00 AM to 3:00 PM.',
      faqQ3: 'What are the consultation and follow-up fees?',
      faqA3: 'At Jashore: New ৳700, follow-up ৳600 (within 90 days). At Kaliganj: New ৳600, follow-up ৳500 (within 50 days).',
      faqQ4: 'What should I bring to the chamber?',
      faqA4: 'Bring previous prescriptions, hearing/audiometry tests, X-ray/CT reports, and current medicine details.',
      footerRole: 'MBBS (DU), DLO (BSMMU) • Asst. Professor, Army Medical College Jashore',
      footerNotice: 'Information on this website is intended for patient awareness and chamber scheduling only; in emergencies, visit a hospital emergency room.',
      footerCreditLabel: 'Design & Developed by',
      stickyCall: 'Call 01834-534613',
      stickyWa: 'Online Serial'
    }
  };

  var DAY_NAMES_BN = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  var DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

  function toBn(val) {
    return String(val).replace(/\d/g, function (d) { return BN_DIGITS[Number(d)]; });
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getDhakaNow() {
    var params = new URLSearchParams(window.location.search);
    var dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', hour12: false
    });
    var parts = Object.fromEntries(fmt.formatToParts(new Date()).map(function (p) { return [p.type, p.value]; }));
    var y = Number(parts.year), m = Number(parts.month), d = Number(parts.day);
    var weekday = dayMap[parts.weekday] || 0;
    var hour = parseInt(parts.hour, 10) % 24;

    var testDay = params.get('testDay');
    var testHour = params.get('testHour');
    if (testDay && Object.prototype.hasOwnProperty.call(dayMap, testDay)) {
      var target = dayMap[testDay];
      var diff = (target - weekday + 7) % 7;
      var shifted = new Date(Date.UTC(y, m - 1, d + diff));
      y = shifted.getUTCFullYear();
      m = shifted.getUTCMonth() + 1;
      d = shifted.getUTCDate();
      weekday = target;
    }
    if (testHour !== null && /^\d{1,2}$/.test(testHour)) {
      hour = Math.max(0, Math.min(23, parseInt(testHour, 10)));
    }
    return { y: y, m: m, d: d, weekday: weekday, hour: hour };
  }

  function computeLiveStatus(now) {
    var isEn = currentLang === 'en';
    var wd = now.weekday, h = now.hour;
    if (wd === 5) {
      if (h >= 10 && h < 15) {
        return { open: true, text: isEn ? 'Open Now in Kaliganj (City Medical) • Until 3:00 PM' : 'এখন কালীগঞ্জে রোগী দেখছেন (সিটি মেডিকেল) • বিকাল ৩টা পর্যন্ত' };
      }
      if (h < 10) {
        return { open: false, text: isEn ? 'Friday in Kaliganj • Opens 10:00 AM – 3:00 PM' : 'আজ শুক্রবার কালীগঞ্জ চেম্বার • সকাল ১০টা – বিকাল ৩টা' };
      }
      return { open: false, text: isEn ? 'Closed Now • Next: Saturday 4:00 PM in Jashore' : 'এখন বন্ধ • আগামীকাল শনি বিকাল ৪টায় যশোরে বসবেন' };
    }
    if (h >= 16 && h < 20) {
      return { open: true, text: isEn ? 'Open Now in Jashore (Genesis Hospital) • Until 8:00 PM' : 'এখন যশোরে রোগী দেখছেন (জেনেসিস হাসপাতাল) • রাত ৮টা পর্যন্ত' };
    }
    if (h < 16) {
      return { open: false, text: isEn ? 'Today in Jashore (Genesis Hospital) • Opens 4:00 PM – 8:00 PM' : 'আজ যশোর চেম্বার • বিকাল ৪:০০ – রাত ৮:০০' };
    }
    var nextWd = (wd + 1) % 7;
    if (nextWd === 5) {
      return { open: false, text: isEn ? 'Closed Now • Tomorrow Friday 10:00 AM in Kaliganj' : 'এখন বন্ধ • আগামীকাল শুক্রবার সকাল ১০টায় কালীগঞ্জে বসবেন' };
    }
    return { open: false, text: isEn ? 'Closed Now • Tomorrow 4:00 PM – 8:00 PM in Jashore' : 'এখন বন্ধ • আগামীকাল বিকাল ৪টায় যশোরে বসবেন' };
  }

  function renderWeekStrip(now) {
    var el = document.getElementById('week-strip');
    if (!el) return;
    var isEn = currentLang === 'en';
    var order = [6, 0, 1, 2, 3, 4, 5];
    var names = {
      0: isEn ? 'Sun' : 'রবিবার', 1: isEn ? 'Mon' : 'সোমবার', 2: isEn ? 'Tue' : 'মঙ্গলবার',
      3: isEn ? 'Wed' : 'বুধবার', 4: isEn ? 'Thu' : 'বৃহঃ', 5: isEn ? 'Fri' : 'শুক্রবার', 6: isEn ? 'Sat' : 'শনিবার'
    };

    el.innerHTML = order.map(function (wd) {
      var isKaliganj = wd === 5;
      var isToday = wd === now.weekday;
      var place = isKaliganj ? (isEn ? 'Kaliganj' : 'কালীগঞ্জ') : (isEn ? 'Jashore' : 'যশোর');
      var time = isKaliganj ? (isEn ? '10 AM–3 PM' : '১০টা–৩টা') : (isEn ? '4–8 PM' : '৪টা–৮টা');
      var badge = isToday ? '<span class="week-today-tag">' + (isEn ? 'Today' : 'আজ') + '</span>' : '';
      return '<div class="week-cell ' + (isKaliganj ? 'is-kaliganj ' : '') + (isToday ? 'is-today' : '') + '">' +
        '<span class="week-day">' + names[wd] + '</span>' +
        '<span class="week-place">' + place + '</span>' +
        '<span class="week-time num">' + time + '</span>' +
        badge +
        '</div>';
    }).join('');
  }

  function renderCareGrid() {
    var el = document.getElementById('care-grid');
    if (!el) return;
    var t = TEXT[currentLang];
    el.innerHTML = t.careItems.map(function (item) {
      var hidden = selectedCareCat !== 'all' && item.cat !== selectedCareCat ? 'is-hidden' : '';
      return '<article class="care-item ' + hidden + '" data-cat="' + item.cat + '">' +
        '<div class="care-icon-box">' + item.num + '</div>' +
        '<div><h3>' + item.title + '</h3><p>' + item.desc + '</p></div>' +
        '</article>';
    }).join('');
  }

  function getUpcomingDates(mode, count) {
    var now = getDhakaNow();
    var allowed = mode === 'kaliganj' ? [5] : [6, 0, 1, 2, 3, 4];
    var closeH = mode === 'kaliganj' ? 15 : 20;
    var skipToday = allowed.indexOf(now.weekday) !== -1 && now.hour >= closeH;
    var list = [];
    for (var offset = skipToday ? 1 : 0; offset < 45 && list.length < count; offset++) {
      var dt = new Date(Date.UTC(now.y, now.m - 1, now.d + offset));
      var dy = dt.getUTCDay();
      if (allowed.indexOf(dy) !== -1) {
        var yy = dt.getUTCFullYear(), mm = dt.getUTCMonth() + 1, dd = dt.getUTCDate();
        var iso = yy + '-' + String(mm).padStart(2, '0') + '-' + String(dd).padStart(2, '0');
        var label = currentLang === 'en'
          ? DAY_NAMES_EN[dy] + ', ' + dd + ' ' + MONTHS_EN[mm - 1] + ' ' + yy
          : DAY_NAMES_BN[dy] + ', ' + toBn(dd) + ' ' + MONTHS_BN[mm - 1] + ' ' + toBn(yy);
        list.push({ value: iso, label: label });
      }
    }
    return list;
  }

  function selectBookingMode(mode) {
    selectedMode = mode === 'kaliganj' ? 'kaliganj' : 'jashore';
    document.querySelectorAll('.mode-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-mode') === selectedMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var hint = document.getElementById('schedule-hint');
    var dateSel = document.getElementById('f-date');
    var sessSel = document.getElementById('f-session');
    var isEn = currentLang === 'en';

    if (hint) {
      hint.textContent = selectedMode === 'kaliganj'
        ? (isEn ? 'Kaliganj Chamber (City Medical) • Every Friday 10:00 AM – 3:00 PM • New ৳600 / Follow-up ৳500' : 'কালীগঞ্জ চেম্বার (সিটি মেডিকেল) • প্রতি শুক্রবার সকাল ১০:০০ – বিকাল ৩:০০ • ফি: নতুন ৳৬০০ / ফলো-আপ ৳৫০০')
        : (isEn ? 'Jashore Chamber (Genesis Hospital) • Sat–Thu 4:00 PM – 8:00 PM • New ৳700 / Follow-up ৳600' : 'যশোর চেম্বার (জেনেসিস হাসপাতাল) • শনি–বৃহঃ বিকাল ৪:০০ – রাত ৮:০০ • ফি: নতুন ৳৭০০ / ফলো-আপ ৳৬০০');
    }

    if (dateSel) {
      var dates = getUpcomingDates(selectedMode, 6);
      dateSel.innerHTML = dates.map(function (d) {
        return '<option value="' + escapeHtml(d.value) + '" data-label="' + escapeHtml(d.label) + '">' + escapeHtml(d.label) + '</option>';
      }).join('');
    }

    if (sessSel) {
      var sessions = selectedMode === 'kaliganj'
        ? (isEn ? ['10:00 AM – 12:30 PM', '12:30 PM – 3:00 PM'] : ['সকাল ১০:০০ – দুপুর ১২:৩০', 'দুপুর ১২:৩০ – বিকাল ৩:০০'])
        : (isEn ? ['4:00 PM – 6:00 PM', '6:00 PM – 8:00 PM'] : ['বিকাল ৪:০০ – সন্ধ্যা ৬:০০', 'সন্ধ্যা ৬:০০ – রাত ৮:০০']);
      sessSel.innerHTML = sessions.map(function (s) {
        return '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + '</option>';
      }).join('');
    }
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    var t = TEXT[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.textContent = t[k];
    });

    var asideUl = document.getElementById('aside-list');
    if (asideUl) {
      asideUl.innerHTML = t.asideItems.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join('');
    }

    renderCareGrid();
    var now = getDhakaNow();
    renderWeekStrip(now);

    var st = computeLiveStatus(now);
    var liveBox = document.getElementById('hero-live-status');
    var liveTxt = document.getElementById('hero-live-text');
    if (liveBox && liveTxt) {
      liveTxt.textContent = st.text;
      liveBox.classList.toggle('is-closed', !st.open);
    }

    selectBookingMode(selectedMode);
  }

  function init() {
    var now = getDhakaNow();
    selectedMode = now.weekday === 5 ? 'kaliganj' : 'jashore';

    var menuToggle = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', function () {
        var open = mobileNav.hidden;
        mobileNav.hidden = !open;
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileNav.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        currentLang = currentLang === 'bn' ? 'en' : 'bn';
        localStorage.setItem('dmnu_lang', currentLang);
        applyLanguage();
      });
    }

    document.querySelectorAll('.care-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedCareCat = btn.getAttribute('data-cat') || 'all';
        document.querySelectorAll('.care-tab-btn').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderCareGrid();
      });
    });

    // Smooth scroll-reveal choreography
    var revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    document.querySelectorAll('.mode-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { selectBookingMode(btn.getAttribute('data-mode')); });
    });

    document.querySelectorAll('[data-book-chamber]').forEach(function (el) {
      el.addEventListener('click', function () {
        selectBookingMode(el.getAttribute('data-book-chamber'));
      });
    });

    var form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = document.getElementById('form-error');
        var info = document.getElementById('form-info');
        if (err) err.hidden = true;
        if (info) info.hidden = true;

        var dateSel = document.getElementById('f-date');
        var dateLabel = dateSel && dateSel.selectedOptions[0] ? dateSel.selectedOptions[0].getAttribute('data-label') : '';
        var sessionVal = document.getElementById('f-session')?.value || '';
        var name = (document.getElementById('f-name')?.value || '').trim();
        var phone = (document.getElementById('f-phone')?.value || '').trim();
        var age = (document.getElementById('f-age')?.value || '').trim();
        var pType = document.getElementById('f-type')?.value || '';
        var problem = (document.getElementById('f-problem')?.value || '').trim();
        var isEn = currentLang === 'en';

        if (name.length < 2 || phone.replace(/\D+/g, '').length < 10) {
          if (err) {
            err.textContent = isEn ? 'Please fill in patient name and valid mobile number.' : 'অনুগ্রহ করে রোগীর নাম ও সঠিক মোবাইল নম্বর দিন।';
            err.hidden = false;
          }
          return;
        }

        var chName = selectedMode === 'kaliganj'
          ? (isEn ? 'City Medical & Diagnostic Center, Kaliganj' : 'সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টার, কালীগঞ্জ')
          : (isEn ? 'Genesis Hospital, Jashore' : 'জেনেসিস হাসপাতাল, যশোর');

        var waMsg = isEn
          ? 'Assalamu Alaikum, I would like to book a serial with Dr. Md. Nasir Uddin.\nChamber: ' + chName + '\nDate: ' + dateLabel + '\nSession: ' + sessionVal + '\nPatient Name: ' + name + '\nMobile: ' + phone + (age ? '\nAge: ' + age : '') + '\nType: ' + pType + (problem ? '\nProblem: ' + problem : '')
          : 'আসসালামু আলাইকুম, আমি ডাঃ মোঃ নাসির উদ্দীন স্যারের চেম্বারে সিরিয়াল নিতে চাই।\nচেম্বার: ' + chName + '\nতারিখ: ' + dateLabel + '\nসেশন: ' + sessionVal + '\nরোগীর নাম: ' + name + '\nমোবাইল: ' + phone + (age ? '\nবয়স: ' + age : '') + '\nধরন: ' + pType + (problem ? '\nসমস্যা: ' + problem : '');

        var waUrl = 'https://wa.me/' + WA_INTL + '?text=' + encodeURIComponent(waMsg);
        if (info) {
          info.innerHTML = escapeHtml(chName + ' • ' + dateLabel + ' (' + sessionVal + ')') +
            ' — <a href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700">' +
            (isEn ? 'Open WhatsApp Now' : 'WhatsApp খুলুন') + '</a>';
          info.hidden = false;
        }
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
