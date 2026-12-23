(function () {
  "use strict";

  var PHONE_WA = "8801834534613";
  var CURRENT_LANG = "bn";

  var CHAMBERS = {
    jashore: {
      id: "jashore",
      daysOpen: [6, 0, 1, 2, 3, 4], // Sat-Thu (Fri closed)
      openHour: 16,
      closeHour: 20,
      feeNewBn: "৭০০ টাকা",
      feeFollowBn: "৬০০ টাকা (৯০ দিনের মধ্যে)",
      feeNewEn: "৳700",
      feeFollowEn: "৳600 (within 90 days)",
      nameBn: "জেনেসিস হাসপাতাল, যশোর",
      nameEn: "Genesis Hospital, Jashore",
      shortAddressBn: "১৬২/১, হযরত গরীবশাহ রোড (ফাতেমা হাসপাতালের বিপরীতে), যশোর সদর",
      shortAddressEn: "162/1, Hazrat Garib Shah Road (Opposite Fatema Hospital), Jashore Sadar",
      scheduleLabelBn: "শনি – বৃহস্পতি (শুক্রবার বন্ধ) • বিকাল ৪:০০ – রাত ৮:০০",
      scheduleLabelEn: "Sat – Thu (Closed Friday) • 4:00 PM – 8:00 PM",
      sessionsBn: [
        { value: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০", label: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০" },
        { value: "সন্ধ্যা ৬:০০ – রাত ৮:০০", label: "সন্ধ্যা ৬:০০ – রাত ৮:০০" }
      ],
      sessionsEn: [
        { value: "4:00 PM – 6:00 PM", label: "4:00 PM – 6:00 PM" },
        { value: "6:00 PM – 8:00 PM", label: "6:00 PM – 8:00 PM" }
      ]
    },
    kaliganj: {
      id: "kaliganj",
      daysOpen: [5], // Friday only
      openHour: 10,
      closeHour: 15,
      feeNewBn: "৬০০ টাকা",
      feeFollowBn: "৫০০ টাকা (৫০ দিনের মধ্যে)",
      feeNewEn: "৳600",
      feeFollowEn: "৳500 (within 50 days)",
      nameBn: "সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টার, কালীগঞ্জ",
      nameEn: "City Medical & Diagnostic Center, Kaliganj",
      shortAddressBn: "মেইন বাস স্ট্যান্ড, কালীগঞ্জ, ঝিনাইদহ",
      shortAddressEn: "Main Bus Stand, Kaliganj, Jhenaidah",
      scheduleLabelBn: "প্রতি শুক্রবার • সকাল ১০:০০ – বিকাল ৩:০০",
      scheduleLabelEn: "Every Friday • 10:00 AM – 3:00 PM",
      sessionsBn: [
        { value: "সকাল ১০:০০ – দুপুর ১২:৩০", label: "সকাল ১০:০০ – দুপুর ১২:৩০" },
        { value: "দুপুর ১২:৩০ – বিকাল ৩:০০", label: "দুপুর ১২:৩০ – বিকাল ৩:০০" }
      ],
      sessionsEn: [
        { value: "10:00 AM – 12:30 PM", label: "10:00 AM – 12:30 PM" },
        { value: "12:30 PM – 3:00 PM", label: "12:30 PM – 3:00 PM" }
      ]
    }
  };

  var I18N = {
    bn: {
      demo_bar: "ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ",
      nav_about: "পরিচিতি",
      nav_treatments: "চিকিৎসাসমূহ",
      nav_chambers: "চেম্বার ও সময়সূচি",
      nav_booking: "সিরিয়াল ফরম",
      nav_faq: "জিজ্ঞাসা",
      nav_call_cta: "০১৮৩৪-৫৩৪৬১৩",
      hero_badge: "বিএমডিসি রেজিঃ নং: A-89593 • ১০ বছরের অভিজ্ঞতা",
      hero_title: "ডাঃ মোঃ নাসির উদ্দীন",
      hero_subtitle: "নাক, কান ও গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন",
      hero_degrees: "এম.বি.বি.এস (ঢাবি), ডি.এল.ও (বিএসএমএমইউ)",
      hero_position: "সহকারী অধ্যাপক, নাক, কান, গলা এবং হেড-নেক সার্জারি বিভাগ — আর্মি মেডিকেল কলেজ যশোর",
      hero_chamber1_label: "যশোর চেম্বার",
      hero_chamber1_val: "জেনেসিস হাসপাতাল • শনি–বৃহঃ বিকাল ৪:০০ – রাত ৮:০০",
      hero_chamber2_label: "কালীগঞ্জ চেম্বার",
      hero_chamber2_val: "সিটি মেডিকেল • প্রতি শুক্রবার সকাল ১০:০০ – বিকাল ৩:০০",
      hero_btn_serial: "অনলাইন সিরিয়াল নিন",
      hero_btn_call: "সরাসরি কল: ০১৮৩৪-৫৩৪৬১৩",
      hero_btn_wa: "WhatsApp মেসেজ",
      hero_hosp_phone: "জেনেসিস হাসপাতাল কল: ০১৭১৫-২৫৫৫৫৫ / ০১৭৯৫-২৫৫৫৫২",
      about_kicker: "চিকিৎসক পরিচিতি",
      about_title: "নাক, কান, গলা ও হেড-নেক সার্জারিতে অভিজ্ঞ পরামর্শ ও চিকিৎসা",
      about_p1: "ডাঃ মোঃ নাসির উদ্দীন ঢাকা বিশ্ববিদ্যালয় থেকে এম.বি.বি.এস এবং বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (বিএসএমএমইউ) থেকে ডি.এল.ও ডিগ্রি অর্জন করেন। বর্তমানে তিনি আর্মি মেডিকেল কলেজ, যশোর-এর নাক, কান, গলা ও হেড-নেক সার্জারি বিভাগে সহকারী অধ্যাপক হিসেবে কর্মরত আছেন।",
      about_p2: "গত ১০ বছর ধরে তিনি কান পাকা, পর্দা জোড়া লাগানো ও মাস্টয়েড অপারেশন, সাইনোসাইটিস, নাকের পলিপ, টনসিল, এডেনয়েড, কণ্ঠনালি ও মুখগহ্বরের নানা জটিল সমস্যার মেডিকেল ও সার্জিক্যাল চিকিৎসা করে আসছেন।",
      about_highlight_1_t: "শিক্ষাগত যোগ্যতা",
      about_highlight_1_v: "এম.বি.বি.এস (ঢাবি), ডি.এল.ও (বিএসএমএমইউ)",
      about_highlight_2_t: "বর্তমান কর্মস্থল",
      about_highlight_2_v: "সহকারী অধ্যাপক, আর্মি মেডিকেল কলেজ যশোর",
      about_highlight_3_t: "বিএমডিসি নিবন্ধন",
      about_highlight_3_v: "রেজিঃ নং: A-89593 (যাচাইকৃত)",
      about_highlight_4_t: "সাপ্তাহিক ২টি চেম্বার",
      about_highlight_4_v: "যশোর সদর ও কালীগঞ্জ (ঝিনাইদহ)",
      treatments_kicker: "সেবাসমূহ",
      treatments_title: "যে সকল রোগের চিকিৎসা ও অপারেশন করা হয়",
      treatments_desc: "কান, নাক, গলা ও হেড-নেক অঞ্চলের সাধারণ ও সার্জিক্যাল সমস্যায় রোগী অনুযায়ী প্রয়োজনীয় পরীক্ষা ও চিকিৎসা দেওয়া হয়।",
      t_1_title: "গলা ব্যথা, টনসিল ও এডেনয়েডের সমস্যা",
      t_1_desc: "বারবার গলা ব্যথা, ঢোক গিলতে কষ্ট, শিশুদের নাক ডাকা ও বড় টনসিল বা এডেনয়েডের চিকিৎসা।",
      t_2_title: "মুখগহ্বর, মুখমণ্ডল ও জিহ্বার ক্ষত ও টিউমার",
      t_2_desc: "মুখের ভেতর ও জিহ্বার দীর্ঘদিনের ঘা, সাদা দাগ বা সন্দেহজনক টিউমারের পরীক্ষা ও সার্জারি।",
      t_3_title: "কান পাকা, পুঁজ পড়া, কম শোনা ও ভোঁ ভোঁ শব্দ",
      t_3_desc: "কান ব্যথা, সংক্রমণ, শ্রবণশক্তি কমে যাওয়া এবং কানে অস্বাভাবিক শব্দ হওয়ার চিকিৎসা।",
      t_4_title: "নাকের অ্যালার্জি, সাইনোসাইটিস ও রক্ত পড়া",
      t_4_desc: "সকালবেলা হাঁচি, নাক বন্ধ থাকা, মাথাব্যথা ও নাক দিয়ে রক্ত পড়ার কারণ নির্ণয় ও চিকিৎসা।",
      t_5_title: "কণ্ঠস্বর বসে যাওয়া ও কণ্ঠনালির পলিপ ও টিউমার",
      t_5_desc: "দীর্ঘদিন গলা ভাঙা, স্বর পরিবর্তন এবং ভোকাল কর্ড বা কণ্ঠনালির পলিপ-টিউমার মূল্যায়ন।",
      t_6_title: "নাকের হাড় বাঁকা, মাংস বৃদ্ধি, পলিপ ও টিউমার",
      t_6_desc: "ডিএনএস (DNS), নাসাল পলিপ ও নাকে মাংস বৃদ্ধির কারণে শ্বাসকষ্টের ওষুধ ও অপারেশন পরামর্শ।",
      t_7_title: "নাক, কান, গলায় কিছু আটকে গেলে বের করা",
      t_7_desc: "শিশুদের নাক-কানে পুঁতি, বীজ বা গলায় মাছের কাঁটা আটকে গেলে নিরাপদে অপসারণ।",
      t_8_title: "কানের পর্দা লাগানো ও মাস্টয়েড অপারেশন",
      t_8_desc: "দীর্ঘদিনের কান পাকা রোগীর কানের পর্দা জোড়া লাগানো (টিমপ্যানোপ্লাস্টি) ও মাস্টয়েড সার্জারি।",
      chambers_kicker: "চেম্বার ও পরামর্শ ফি",
      chambers_title: "সাপ্তাহিক সময়সূচি ও দুই চেম্বারের তথ্য",
      chambers_desc: "সপ্তাহের ৬ দিন যশোর সদরে এবং প্রতি শুক্রবার কালীগঞ্জে রোগী দেখেন।",
      c1_tag: "চেম্বার ১ • শনি – বৃহস্পতি",
      c1_name: "জেনেসিস হাসপাতাল",
      c1_addr: "১৬২/১, হযরত গরীবশাহ রোড (ফাতেমা হাসপাতালের বিপরীতে), যশোর সদর",
      c1_time_label: "রোগী দেখার সময়",
      c1_time_val: "শনি – বৃহস্পতি • বিকাল ৪:০০ – রাত ৮:০০ (শুক্রবার বন্ধ)",
      c1_serial_open: "সিরিয়াল খোলা: প্রতিটি সেশনের ১ দিন আগে সকাল ৮:১৫ – রাত ৮:১৫ পর্যন্ত",
      c1_fee_new: "নতুন রোগী: ৳৭০০",
      c1_fee_follow: "ফলো-আপ: ৳৬০০ (৯০ দিনের মধ্যে)",
      c1_btn_book: "যশোর চেম্বারে সিরিয়াল নিন",
      c2_tag: "চেম্বার ২ • প্রতি শুক্রবার",
      c2_name: "সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টার",
      c2_addr: "মেইন বাস স্ট্যান্ড, কালীগঞ্জ, ঝিনাইদহ",
      c2_time_label: "রোগী দেখার সময়",
      c2_time_val: "প্রতি শুক্রবার • সকাল ১০:০০ – বিকাল ৩:০০",
      c2_serial_open: "সিরিয়াল খোলা: প্রতিটি সেশনের ১ দিন আগে সকাল ৯:২৯ – রাত ৮:২৯ পর্যন্ত",
      c2_fee_new: "নতুন রোগী: ৳৬০০",
      c2_fee_follow: "ফলো-আপ: ৳৫০০ (৫০ দিনের মধ্যে)",
      c2_btn_book: "কালীগঞ্জ চেম্বারে সিরিয়াল নিন",
      week_title: "সাপ্তাহিক এক নজরে সময়সূচি (ঢাকা সময় অনুযায়ী)",
      booking_kicker: "অনলাইন সিরিয়াল",
      booking_title: "চেম্বার, তারিখ ও সময় বেছে সিরিয়াল পাঠান",
      booking_desc: "নিচে আপনার পছন্দের চেম্বার বেছে নিলে সেই চেম্বারের নির্দিষ্ট তারিখ ও সময় নিজেই চলে আসবে। ফরম জমা দিলে WhatsApp-এ আপনার সিরিয়াল তথ্য তৈরি হয়ে যাবে।",
      step_1_lbl: "১. চেম্বার নির্বাচন করুন",
      step_2_lbl: "২. সম্ভাব্য তারিখ নির্বাচন করুন",
      step_3_lbl: "৩. সেশন / সময়",
      lbl_name: "রোগীর পূর্ণ নাম *",
      ph_name: "যেমন: মোঃ কামরুল ইসলাম",
      lbl_phone: "মোবাইল নম্বর *",
      ph_phone: "01XXXXXXXXX",
      lbl_age: "বয়স (বছর)",
      ph_age: "যেমন: ৩২",
      lbl_type: "রোগীর ধরন",
      type_new: "নতুন রোগী",
      type_follow: "পুরাতন / ফলো-আপ",
      lbl_problem: "প্রধান সমস্যা (সংক্ষেপে)",
      ph_problem: "যেমন: কানে পুঁজ পড়া / গলা ব্যথা / সাইনোসাইটিস",
      btn_submit: "WhatsApp-এ সিরিয়াল পাঠান",
      checklist_title: "চেম্বারে আসার আগে সঙ্গে রাখুন",
      chk_1: "পূর্ববর্তী চিকিৎসা ও অডিওমেট্রি / এক্স-রে রিপোর্ট (যদি থাকে)।",
      chk_2: "বর্তমানে যেসব ওষুধ সেবন করছেন তার তালিকা বা খালি পাতা।",
      chk_3: "ডায়াবেটিস বা উচ্চ রক্তচাপের রোগী হলে সাম্প্রতিক রিপোর্ট।",
      chk_4: "সিরিয়ালের সময় থেকে অন্তত ১৫–২০ মিনিট আগে চেম্বারে উপস্থিত থাকুন।",
      direct_call_title: "সরাসরি ফোনে সিরিয়াল ও তথ্য",
      direct_call_sub: "লিখতে অসুবিধা হলে নিচের নম্বরে সরাসরি কল করুন:",
      maps_kicker: "অবস্থান ও যোগাযোগ",
      maps_title: "উভয় চেম্বারের গুগল ম্যাপ ও ঠিকানা",
      map_1_btn: "Google Maps-এ জেনেসিস হাসপাতাল দেখুন",
      map_2_btn: "Google Maps-এ সিটি মেডিকেল দেখুন",
      faq_kicker: "সাধারণ জিজ্ঞাসা",
      faq_title: "রোগীদের প্রচলিত কিছু প্রশ্ন ও উত্তর",
      faq_1_q: "কীভাবে সিরিয়াল কনফার্ম করব?",
      faq_1_a: "উপরের ফরমে চেম্বার, তারিখ ও সেশন বেছে 'WhatsApp-এ সিরিয়াল পাঠান' বাটনে চাপুন, অথবা সরাসরি ০১৮৩৪-৫৩৪৬১৩ নম্বরে কল করে সিরিয়াল নিতে পারেন।",
      faq_2_q: "কখন কালীগঞ্জ আর কখন যশোরে বসেন?",
      faq_2_a: "শনিবার থেকে বৃহস্পতিবার বিকাল ৪টা থেকে রাত ৮টা পর্যন্ত যশোরের জেনেসিস হাসপাতালে এবং শুধুমাত্র প্রতি শুক্রবার সকাল ১০টা থেকে বিকাল ৩টা পর্যন্ত কালীগঞ্জের সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টারে রোগী দেখেন।",
      faq_3_q: "পরামর্শ ফি কত এবং ফলো-আপ নিয়ম কী?",
      faq_3_a: "যশোর জেনেসিস হাসপাতালে নতুন রোগী ৳৭০০ ও ৯০ দিনের মধ্যে ফলো-আপ ৳৬০০। কালীগঞ্জ সিটি মেডিকেলে নতুন রোগী ৳৬০০ ও ৫০ দিনের মধ্যে ফলো-আপ ৳৫০০।",
      faq_4_q: "অপারেশন বা নাক-কান-গলার পরীক্ষার সুবিধা কি আছে?",
      faq_4_a: "হ্যাঁ, রোগীর প্রয়োজন অনুযায়ী এন্ডোস্কোপি, কানের পর্দা সংযোজন, মাস্টয়েড সার্জারি, টনসিল ও নাকের পলিপ অপারেশনের বিষয়ে চেম্বারে পরীক্ষার পর সরাসরি পরামর্শ দেওয়া হয়।",
      footer_disclaimer: "এই ওয়েবসাইটের তথ্য কেবল রোগী সচেতনতা ও চেম্বারের সময়সূচি জানার জন্য। জরুরি মেডিকেল অবস্থায় নিকটস্থ হাসপাতালের জরুরি বিভাগে যোগাযোগ করুন।",
      sticky_call: "কল করুন",
      sticky_serial: "সিরিয়াল নিন"
    },
    en: {
      demo_bar: "Demo Website — Client Preview",
      nav_about: "About",
      nav_treatments: "Treatments",
      nav_chambers: "Chambers & Schedule",
      nav_booking: "Book Serial",
      nav_faq: "FAQ",
      nav_call_cta: "01834-534613",
      hero_badge: "BMDC Reg No: A-89593 • 10 Years Experience",
      hero_title: "Dr. Md. Nasir Uddin",
      hero_subtitle: "ENT Specialist & Head-Neck Surgeon",
      hero_degrees: "MBBS (DU), DLO (BSMMU)",
      hero_position: "Assistant Professor, Dept. of ENT & Head-Neck Surgery — Army Medical College Jashore",
      hero_chamber1_label: "Jashore Chamber",
      hero_chamber1_val: "Genesis Hospital • Sat–Thu 4:00 PM – 8:00 PM",
      hero_chamber2_label: "Kaliganj Chamber",
      hero_chamber2_val: "City Medical • Every Friday 10:00 AM – 3:00 PM",
      hero_btn_serial: "Book Online Serial",
      hero_btn_call: "Call Serial: 01834-534613",
      hero_btn_wa: "WhatsApp",
      hero_hosp_phone: "Genesis Hospital: 01715-255555 / 01795-255552",
      about_kicker: "About Physician",
      about_title: "Dedicated Care in Ear, Nose, Throat & Head-Neck Surgery",
      about_p1: "Dr. Md. Nasir Uddin completed his MBBS from the University of Dhaka and DLO in Otolaryngology from Bangabandhu Sheikh Mujib Medical University (BSMMU). He serves as Assistant Professor in the Department of ENT & Head-Neck Surgery at Army Medical College Jashore.",
      about_p2: "Over the past 10 years, he has been treating ear infections, tympanic membrane perforation, mastoid disorders, sinusitis, nasal polyps, tonsillitis, adenoids, voice box lesions, and oral cavity conditions with medical and surgical evaluation.",
      about_highlight_1_t: "Qualifications",
      about_highlight_1_v: "MBBS (DU), DLO (BSMMU)",
      about_highlight_2_t: "Academic Post",
      about_highlight_2_v: "Assistant Professor, Army Medical College Jashore",
      about_highlight_3_t: "BMDC Registration",
      about_highlight_3_v: "Reg No: A-89593 (Verified)",
      about_highlight_4_t: "Practice Locations",
      about_highlight_4_v: "Jashore Sadar & Kaliganj (Jhenaidah)",
      treatments_kicker: "Treatments",
      treatments_title: "ENT & Head-Neck Conditions Treated",
      treatments_desc: "Comprehensive outpatient assessment, endoscopic diagnosis, and surgical guidance tailored for each patient.",
      t_1_title: "Sore Throat, Tonsillitis & Adenoid Problems",
      t_1_desc: "Management of recurrent throat infection, swallowing pain, childhood snoring, and enlarged tonsils or adenoids.",
      t_2_title: "Oral Cavity, Facial & Tongue Lesions or Tumors",
      t_2_desc: "Evaluation and surgical care for persistent mouth ulcers, tongue sores, or head-neck lumps.",
      t_3_title: "Ear Discharge, Hearing Loss & Tinnitus",
      t_3_desc: "Care for chronic ear infection, pus discharge, reduced hearing, and ringing sensations in the ear.",
      t_4_title: "Nasal Allergy, Sinusitis & Epistaxis",
      t_4_desc: "Diagnosis and treatment for allergic sneezing, blocked nose, sinus headache, and nosebleeds.",
      t_5_title: "Hoarseness, Vocal Cord Polyps & Laryngeal Tumors",
      t_5_desc: "Evaluation of prolonged voice change, hoarseness, and benign or suspicious laryngeal growths.",
      t_6_title: "Deviated Nasal Septum, Turbinate Hypertrophy & Polyps",
      t_6_desc: "Medical and surgical planning for nasal obstruction due to DNS, polyps, or nasal tumors.",
      t_7_title: "Foreign Body Removal (Ear, Nose & Throat)",
      t_7_desc: "Safe removal of stuck beads, seeds, or fish bones from the ear canal, nasal cavity, or throat.",
      t_8_title: "Tympanoplasty & Mastoid Surgery",
      t_8_desc: "Surgical repair of perforated eardrums (tympanoplasty) and mastoid surgery for chronic ear disease.",
      chambers_kicker: "Chambers & Fees",
      chambers_title: "Weekly Visiting Schedule & Consultation Fees",
      chambers_desc: "Seeing patients 6 days a week in Jashore Sadar and every Friday in Kaliganj.",
      c1_tag: "Chamber 1 • Sat – Thu",
      c1_name: "Genesis Hospital",
      c1_addr: "162/1, Hazrat Garib Shah Road (Opposite Fatema Hospital), Jashore Sadar",
      c1_time_label: "Visiting Hours",
      c1_time_val: "Sat – Thu • 4:00 PM – 8:00 PM (Closed Friday)",
      c1_serial_open: "Serial Booking: Opens 1 day prior from 8:15 AM – 8:15 PM",
      c1_fee_new: "New Visit: ৳700",
      c1_fee_follow: "Follow-up: ৳600 (within 90 days)",
      c1_btn_book: "Book Jashore Chamber",
      c2_tag: "Chamber 2 • Every Friday",
      c2_name: "City Medical & Diagnostic Center",
      c2_addr: "Main Bus Stand, Kaliganj, Jhenaidah",
      c2_time_label: "Visiting Hours",
      c2_time_val: "Every Friday • 10:00 AM – 3:00 PM",
      c2_serial_open: "Serial Booking: Opens 1 day prior from 9:29 AM – 8:29 PM",
      c2_fee_new: "New Visit: ৳600",
      c2_fee_follow: "Follow-up: ৳500 (within 50 days)",
      c2_btn_book: "Book Kaliganj Chamber",
      week_title: "Weekly Schedule at a Glance (Asia/Dhaka Time)",
      booking_kicker: "Online Serial",
      booking_title: "Select Chamber, Date & Session",
      booking_desc: "Select your preferred chamber below to auto-filter matching visiting dates and sessions. Submitting opens WhatsApp with your formatted serial details.",
      step_1_lbl: "1. Choose Chamber",
      step_2_lbl: "2. Choose Visiting Date",
      step_3_lbl: "3. Choose Session",
      lbl_name: "Patient Full Name *",
      ph_name: "e.g. Md. Kamrul Islam",
      lbl_phone: "Mobile Number *",
      ph_phone: "01XXXXXXXXX",
      lbl_age: "Age (Years)",
      ph_age: "e.g. 32",
      lbl_type: "Patient Type",
      type_new: "New Patient",
      type_follow: "Follow-up Patient",
      lbl_problem: "Brief Symptoms",
      ph_problem: "e.g. Ear discharge / Sore throat / Sinusitis",
      btn_submit: "Send Serial on WhatsApp",
      checklist_title: "What to Bring to Your Visit",
      chk_1: "Previous prescriptions, audiometry, X-ray, or CT scan reports.",
      chk_2: "Current list of medications or empty medicine strips.",
      chk_3: "Recent blood sugar or blood pressure reports if applicable.",
      chk_4: "Arrive at least 15–20 minutes prior to your scheduled session.",
      direct_call_title: "Direct Phone Serial & Helpline",
      direct_call_sub: "Prefer calling? Reach the serial desk directly:",
      maps_kicker: "Locations & Maps",
      maps_title: "Google Maps & Chamber Addresses",
      map_1_btn: "Open Genesis Hospital on Google Maps",
      map_2_btn: "Open City Medical on Google Maps",
      faq_kicker: "Patient FAQ",
      faq_title: "Frequently Asked Questions",
      faq_1_q: "How do I confirm my serial?",
      faq_1_a: "Choose your chamber, date, and session in the form above and click 'Send Serial on WhatsApp', or call 01834-534613 directly.",
      faq_2_q: "Which days are Jashore and Kaliganj chambers open?",
      faq_2_a: "Genesis Hospital (Jashore) runs Saturday through Thursday from 4:00 PM to 8:00 PM. City Medical (Kaliganj) operates exclusively on Fridays from 10:00 AM to 3:00 PM.",
      faq_3_q: "What are the consultation and follow-up fees?",
      faq_3_a: "At Genesis Hospital Jashore: ৳700 for new patients and ৳600 for follow-ups within 90 days. At City Medical Kaliganj: ৳600 for new patients and ৳500 within 50 days.",
      faq_4_q: "Are ENT endoscopic checks and surgeries coordinated here?",
      faq_4_a: "Yes. Following clinical evaluation at either chamber, patients receive clear guidance on medical therapy, ear/nasal endoscopy, tympanoplasty, mastoid, or tonsil surgery.",
      footer_disclaimer: "Information on this website is for patient awareness and chamber scheduling only. In case of medical emergency, visit the nearest hospital emergency unit.",
      sticky_call: "Call Desk",
      sticky_serial: "Book Serial"
    }
  };

  var DAY_NAMES_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  var DAY_SHORT_BN = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
  var DAY_SHORT_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DAY_NAMES_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  function toBnNum(val) {
    return String(val).replace(/\d/g, function (d) { return BN_DIGITS[Number(d)]; });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Dhaka clock helper with optional ?testDay=Fri&testHour=12 test override
  function getDhakaNow() {
    var params = new URLSearchParams(window.location.search);
    var now = new Date();
    var fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false
    });
    var parts = {};
    fmt.formatToParts(now).forEach(function (p) { parts[p.type] = p.value; });
    var wkMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

    var year = Number(parts.year);
    var month = Number(parts.month);
    var date = Number(parts.day);
    var dayIdx = wkMap[parts.weekday];
    var hour = Number(parts.hour) % 24;
    var minute = Number(parts.minute);

    var testDay = params.get("testDay");
    var testHour = params.get("testHour");
    if (testDay && wkMap[testDay] !== undefined) {
      var targetIdx = wkMap[testDay];
      var delta = (targetIdx - dayIdx + 7) % 7;
      var shifted = new Date(Date.UTC(year, month - 1, date + delta));
      year = shifted.getUTCFullYear();
      month = shifted.getUTCMonth() + 1;
      date = shifted.getUTCDate();
      dayIdx = targetIdx;
    }
    if (testHour !== null && testHour !== "" && !isNaN(Number(testHour))) {
      hour = Math.max(0, Math.min(23, Number(testHour)));
      minute = 0;
    }

    return { year: year, month: month, date: date, dayIdx: dayIdx, hour: hour, minute: minute };
  }

  function renderLiveStatus() {
    var now = getDhakaNow();
    var statusEl = document.getElementById("live-status-pill");
    var dotEl = document.getElementById("live-status-dot");
    var stripEl = document.getElementById("weekly-strip");
    var jStatusEl = document.getElementById("c1-live-badge");
    var kStatusEl = document.getElementById("c2-live-badge");

    var isFri = now.dayIdx === 5;
    var jOpenNow = !isFri && now.hour >= 16 && now.hour < 20;
    var kOpenNow = isFri && now.hour >= 10 && now.hour < 15;

    if (statusEl && dotEl) {
      if (jOpenNow) {
        statusEl.textContent = CURRENT_LANG === "bn"
          ? "এখন খোলা: যশোর জেনেসিস হাসপাতাল (রাত ৮টা পর্যন্ত)"
          : "Open Now: Jashore Genesis Hospital (until 8:00 PM)";
        dotEl.className = "h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0";
      } else if (kOpenNow) {
        statusEl.textContent = CURRENT_LANG === "bn"
          ? "এখন খোলা: কালীগঞ্জ সিটি মেডিকেল (বিকাল ৩টা পর্যন্ত)"
          : "Open Now: Kaliganj City Medical (until 3:00 PM)";
        dotEl.className = "h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0";
      } else if (isFri && now.hour < 10) {
        statusEl.textContent = CURRENT_LANG === "bn"
          ? "আজ শুক্রবার • কালীগঞ্জে সকাল ১০টায় চেম্বার শুরু"
          : "Today Friday • Kaliganj chamber opens at 10:00 AM";
        dotEl.className = "h-2.5 w-2.5 rounded-full bg-amber-400 shrink-0";
      } else if (isFri && now.hour >= 15) {
        statusEl.textContent = CURRENT_LANG === "bn"
          ? "আজকের সেশন শেষ • আগামীকাল শনি বিকাল ৪টায় যশোর চেম্বার"
          : "Today's session closed • Next: Sat 4:00 PM in Jashore";
        dotEl.className = "h-2.5 w-2.5 rounded-full bg-rose-400 shrink-0";
      } else if (!isFri && now.hour < 16) {
        statusEl.textContent = CURRENT_LANG === "bn"
          ? "আজ যশোর চেম্বার • বিকাল ৪:০০ – রাত ৮:০০"
          : "Today in Jashore • 4:00 PM – 8:00 PM";
        dotEl.className = "h-2.5 w-2.5 rounded-full bg-amber-400 shrink-0";
      } else {
        var nextDayIdx = (now.dayIdx + 1) % 7;
        var nextLabel = nextDayIdx === 5
          ? (CURRENT_LANG === "bn" ? "আগামীকাল শুক্রবার সকাল ১০টায় কালীগঞ্জে" : "Tomorrow Fri 10:00 AM in Kaliganj")
          : (CURRENT_LANG === "bn" ? "আগামীকাল বিকাল ৪টায় যশোরে" : "Tomorrow 4:00 PM in Jashore");
        statusEl.textContent = (CURRENT_LANG === "bn" ? "আজকের সময় শেষ • পরবর্তী: " : "Closed for today • Next: ") + nextLabel;
        dotEl.className = "h-2.5 w-2.5 rounded-full bg-rose-400 shrink-0";
      }
    }

    if (jStatusEl) {
      jStatusEl.textContent = jOpenNow
        ? (CURRENT_LANG === "bn" ? "এখন রোগী দেখছেন" : "Open Now")
        : (isFri ? (CURRENT_LANG === "bn" ? "আজ শুক্রবার বন্ধ" : "Closed Friday") : (CURRENT_LANG === "bn" ? "বিকাল ৪:০০ – রাত ৮:০০" : "4:00 PM – 8:00 PM"));
      jStatusEl.className = jOpenNow
        ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800"
        : (isFri
          ? "inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800"
          : "inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800");
    }

    if (kStatusEl) {
      kStatusEl.textContent = kOpenNow
        ? (CURRENT_LANG === "bn" ? "এখন রোগী দেখছেন" : "Open Now")
        : (isFri ? (CURRENT_LANG === "bn" ? "সকাল ১০:০০ – বিকাল ৩:০০" : "10:00 AM – 3:00 PM") : (CURRENT_LANG === "bn" ? "শুধু শুক্রবার খোলা" : "Fridays Only"));
      kStatusEl.className = kOpenNow
        ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800"
        : "inline-flex items-center gap-1.5 rounded-full bg-navy-100 px-3 py-1 text-xs font-semibold text-navy-800";
    }

    if (stripEl) {
      // Sat (6) -> Fri (5) order matching Bangladesh week
      var order = [6, 0, 1, 2, 3, 4, 5];
      stripEl.innerHTML = order.map(function (d) {
        var isToday = d === now.dayIdx;
        var isKaliganj = d === 5;
        var dayName = CURRENT_LANG === "bn" ? DAY_SHORT_BN[d] : DAY_SHORT_EN[d];
        var place = isKaliganj
          ? (CURRENT_LANG === "bn" ? "কালীগঞ্জ" : "Kaliganj")
          : (CURRENT_LANG === "bn" ? "যশোর" : "Jashore");
        var time = isKaliganj
          ? (CURRENT_LANG === "bn" ? "১০টা–৩টা" : "10am–3pm")
          : (CURRENT_LANG === "bn" ? "৪টা–৮টা" : "4pm–8pm");
        var badge = isToday
          ? '<span class="mt-1 inline-block rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold text-slate-900">' + (CURRENT_LANG === "bn" ? "আজ" : "Today") + '</span>'
          : "";
        var cardClass = isToday
          ? (isKaliganj ? "border-navy-700 bg-navy-700 text-white ring-2 ring-amber-400" : "border-brand-700 bg-brand-700 text-white ring-2 ring-amber-400")
          : (isKaliganj ? "border-navy-200 bg-navy-50 text-navy-900" : "border-brand-200 bg-white text-slate-800");
        var subClass = isToday ? "text-white/90" : (isKaliganj ? "text-navy-700 font-semibold" : "text-brand-700 font-semibold");
        return '<div class="rounded-xl border p-3 text-center transition ' + cardClass + '">' +
          '<div class="text-sm font-bold">' + dayName + '</div>' +
          '<div class="mt-1 text-xs ' + subClass + '">' + place + '</div>' +
          '<div class="mt-0.5 text-xs opacity-90">' + time + '</div>' +
          badge +
          '</div>';
      }).join("");
    }
  }

  function formatDateOption(y, m, d, dayIdx) {
    var iso = y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    if (CURRENT_LANG === "bn") {
      return {
        value: iso,
        label: DAY_NAMES_BN[dayIdx] + ", " + toBnNum(d) + " " + MONTHS_BN[m - 1] + " " + toBnNum(y)
      };
    }
    return {
      value: iso,
      label: DAY_NAMES_EN[dayIdx] + ", " + d + " " + MONTHS_EN[m - 1] + " " + y
    };
  }

  function getUpcomingDates(chamberId, count) {
    var now = getDhakaNow();
    var ch = CHAMBERS[chamberId];
    var results = [];
    // If today's session already ended (e.g. after 20:00 in Jashore or after 15:00 in Kaliganj), start from tomorrow
    var skipToday = (ch.daysOpen.indexOf(now.dayIdx) !== -1 && now.hour >= ch.closeHour);
    for (var offset = skipToday ? 1 : 0; offset < 45 && results.length < count; offset++) {
      var dt = new Date(Date.UTC(now.year, now.month - 1, now.date + offset));
      var dy = dt.getUTCDay();
      if (ch.daysOpen.indexOf(dy) !== -1) {
        results.push(formatDateOption(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), dy));
      }
    }
    return results;
  }

  var selectedChamber = "jashore";

  function syncChamberForm(chamberId) {
    selectedChamber = chamberId === "kaliganj" ? "kaliganj" : "jashore";
    var ch = CHAMBERS[selectedChamber];

    var btnJ = document.getElementById("btn-ch-jashore");
    var btnK = document.getElementById("btn-ch-kaliganj");
    if (btnJ && btnK) {
      btnJ.setAttribute("aria-pressed", selectedChamber === "jashore" ? "true" : "false");
      btnK.setAttribute("aria-pressed", selectedChamber === "kaliganj" ? "true" : "false");
      btnJ.className = selectedChamber === "jashore"
        ? "flex-1 rounded-xl border-2 border-brand-700 bg-brand-700 p-3.5 text-left text-white transition min-h-[56px]"
        : "flex-1 rounded-xl border-2 border-slate-200 bg-white p-3.5 text-left text-slate-800 hover:border-brand-600 transition min-h-[56px]";
      btnK.className = selectedChamber === "kaliganj"
        ? "flex-1 rounded-xl border-2 border-navy-700 bg-navy-700 p-3.5 text-left text-white transition min-h-[56px]"
        : "flex-1 rounded-xl border-2 border-slate-200 bg-white p-3.5 text-left text-slate-800 hover:border-navy-600 transition min-h-[56px]";
    }

    var infoBox = document.getElementById("selected-chamber-meta");
    if (infoBox) {
      var addr = CURRENT_LANG === "bn" ? ch.shortAddressBn : ch.shortAddressEn;
      var sch = CURRENT_LANG === "bn" ? ch.scheduleLabelBn : ch.scheduleLabelEn;
      var feeN = CURRENT_LANG === "bn" ? ch.feeNewBn : ch.feeNewEn;
      var feeF = CURRENT_LANG === "bn" ? ch.feeFollowBn : ch.feeFollowEn;
      infoBox.innerHTML =
        '<div class="font-bold text-slate-900">' + escapeHtml(CURRENT_LANG === "bn" ? ch.nameBn : ch.nameEn) + '</div>' +
        '<div class="text-sm text-slate-700 mt-0.5">' + escapeHtml(addr) + '</div>' +
        '<div class="mt-2 flex flex-wrap gap-2 text-xs">' +
          '<span class="rounded-md bg-brand-100 px-2.5 py-1 font-semibold text-brand-800">' + escapeHtml(sch) + '</span>' +
          '<span class="rounded-md bg-navy-100 px-2.5 py-1 font-semibold text-navy-800">' +
            (CURRENT_LANG === "bn" ? "ফি: " : "Fee: ") + escapeHtml(feeN) + " | " + escapeHtml(feeF) +
          '</span>' +
        '</div>';
    }

    var dateSel = document.getElementById("serial-date");
    if (dateSel) {
      var dates = getUpcomingDates(selectedChamber, 6);
      dateSel.innerHTML = dates.map(function (d) {
        return '<option value="' + escapeHtml(d.value) + '" data-label="' + escapeHtml(d.label) + '">' + escapeHtml(d.label) + '</option>';
      }).join("");
    }

    var sessSel = document.getElementById("serial-session");
    if (sessSel) {
      var sessions = CURRENT_LANG === "bn" ? ch.sessionsBn : ch.sessionsEn;
      sessSel.innerHTML = sessions.map(function (s) {
        return '<option value="' + escapeHtml(s.value) + '">' + escapeHtml(s.label) + '</option>';
      }).join("");
    }
  }

  function applyLanguage(lang) {
    CURRENT_LANG = lang === "en" ? "en" : "bn";
    document.documentElement.lang = CURRENT_LANG;
    var dict = I18N[CURRENT_LANG];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = CURRENT_LANG === "bn" ? "EN" : "বাংলা";
    renderLiveStatus();
    syncChamberForm(selectedChamber);
  }

  function initBookingForm() {
    var form = document.getElementById("serial-form");
    var errEl = document.getElementById("serial-error");
    var okEl = document.getElementById("serial-success");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errEl.classList.add("hidden");
      okEl.classList.add("hidden");

      var name = (document.getElementById("patient-name").value || "").trim();
      var phone = (document.getElementById("patient-phone").value || "").trim();
      var age = (document.getElementById("patient-age").value || "").trim();
      var pType = document.getElementById("patient-type").value || "New";
      var problem = (document.getElementById("patient-problem").value || "").trim();
      var dateSel = document.getElementById("serial-date");
      var dateLabel = dateSel && dateSel.selectedOptions[0] ? dateSel.selectedOptions[0].getAttribute("data-label") : "";
      var sessionVal = document.getElementById("serial-session").value || "";

      if (name.length < 2) {
        errEl.textContent = CURRENT_LANG === "bn" ? "অনুগ্রহ করে রোগীর নাম লিখুন।" : "Please enter patient's name.";
        errEl.classList.remove("hidden");
        return;
      }
      var digits = phone.replace(/[^\d]/g, "");
      if (digits.length < 10) {
        errEl.textContent = CURRENT_LANG === "bn" ? "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।" : "Please enter a valid mobile number.";
        errEl.classList.remove("hidden");
        return;
      }

      var ch = CHAMBERS[selectedChamber];
      var chName = CURRENT_LANG === "bn" ? ch.nameBn : ch.nameEn;

      var lines = CURRENT_LANG === "bn"
        ? [
            "আসসালামু আলাইকুম, ডাঃ মোঃ নাসির উদ্দীন স্যারের চেম্বারে সিরিয়াল নিতে চাই।",
            "চেম্বার: " + chName,
            "তারিখ: " + dateLabel,
            "সেশন: " + sessionVal,
            "রোগীর নাম: " + name,
            "মোবাইল: " + phone,
            age ? ("বয়স: " + age + " বছর") : "",
            "ধরন: " + pType,
            problem ? ("সমস্যা: " + problem) : ""
          ].filter(Boolean)
        : [
            "Hello, I want to book an appointment with Dr. Md. Nasir Uddin.",
            "Chamber: " + chName,
            "Date: " + dateLabel,
            "Session: " + sessionVal,
            "Patient Name: " + name,
            "Mobile: " + phone,
            age ? ("Age: " + age + " yrs") : "",
            "Type: " + pType,
            problem ? ("Symptoms: " + problem) : ""
          ].filter(Boolean);

      var waUrl = "https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(lines.join("\n"));

      okEl.innerHTML =
        '<div class="font-bold text-brand-900">' +
          escapeHtml(CURRENT_LANG === "bn" ? "আপনার সিরিয়াল তথ্য প্রস্তুত!" : "Your Serial Details Are Ready!") +
        '</div>' +
        '<p class="mt-1 text-sm text-slate-700">' +
          escapeHtml(chName + " • " + dateLabel + " (" + sessionVal + ")") +
        '</p>' +
        '<div class="mt-3 flex flex-wrap gap-2">' +
          '<a href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 min-h-[44px]">' +
            escapeHtml(CURRENT_LANG === "bn" ? "এখনই WhatsApp খুলুন ও পাঠান" : "Open & Send on WhatsApp") +
          '</a>' +
          '<a href="tel:+8801834534613" class="inline-flex items-center gap-2 rounded-lg border border-navy-700 px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-navy-50 min-h-[44px]">' +
            escapeHtml(CURRENT_LANG === "bn" ? "সরাসরি কল: ০১৮৩৪-৫৩৪৬১৩" : "Call 01834-534613") +
          '</a>' +
        '</div>';
      okEl.classList.remove("hidden");

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var now = getDhakaNow();
    // Default chamber based on Dhaka weekday: Friday -> Kaliganj, else Jashore
    selectedChamber = now.dayIdx === 5 ? "kaliganj" : "jashore";

    var btnJ = document.getElementById("btn-ch-jashore");
    var btnK = document.getElementById("btn-ch-kaliganj");
    if (btnJ) btnJ.addEventListener("click", function () { syncChamberForm("jashore"); });
    if (btnK) btnK.addEventListener("click", function () { syncChamberForm("kaliganj"); });

    document.querySelectorAll("[data-book-chamber]").forEach(function (el) {
      el.addEventListener("click", function () {
        var targetCh = el.getAttribute("data-book-chamber");
        syncChamberForm(targetCh);
        var bookSec = document.getElementById("booking");
        if (bookSec) bookSec.scrollIntoView({ behavior: "smooth" });
      });
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(CURRENT_LANG === "bn" ? "en" : "bn");
      });
    }

    var menuBtn = document.getElementById("mobile-menu-btn");
    var mobileNav = document.getElementById("mobile-menu");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("hidden");
        menuBtn.setAttribute("aria-expanded", String(!open));
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileNav.classList.add("hidden");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    applyLanguage("bn");
    initBookingForm();
  });
})();
