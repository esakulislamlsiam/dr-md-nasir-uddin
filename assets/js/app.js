(function () {
  "use strict";

  var PHONE_WA = "8801834534613";
  var CURRENT_LANG = "bn";
  var CURRENT_STEP = 1;
  var selectedChamber = "jashore";

  var CHAMBERS = {
    jashore: {
      id: "jashore",
      daysOpen: [6, 0, 1, 2, 3, 4],
      openHour: 16,
      closeHour: 20,
      nameBn: "জেনেসিস হাসপাতাল, যশোর",
      nameEn: "Genesis Hospital, Jashore",
      addressBn: "১৬২/১, হযরত গরীবশাহ রোড (ফাতেমা হাসপাতালের বিপরীতে), যশোর সদর",
      addressEn: "162/1, Hazrat Garib Shah Road (Opposite Fatema Hospital), Jashore Sadar",
      daysBn: "শনি – বৃহস্পতি (শুক্রবার বন্ধ)",
      daysEn: "Sat – Thu (Closed Friday)",
      timeBn: "বিকাল ৪:০০ – রাত ৮:০০",
      timeEn: "4:00 PM – 8:00 PM",
      feeNewBn: "৭০০ টাকা",
      feeNewEn: "৳700",
      feeFollowBn: "৬০০ টাকা (৯০ দিনের মধ্যে)",
      feeFollowEn: "৳600 (within 90 days)",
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
      daysOpen: [5],
      openHour: 10,
      closeHour: 15,
      nameBn: "সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টার, কালীগঞ্জ",
      nameEn: "City Medical & Diagnostic Center, Kaliganj",
      addressBn: "মেইন বাস স্ট্যান্ড, কালীগঞ্জ, ঝিনাইদহ",
      addressEn: "Main Bus Stand, Kaliganj, Jhenaidah",
      daysBn: "প্রতি শুক্রবার",
      daysEn: "Every Friday",
      timeBn: "সকাল ১০:০০ – বিকাল ৩:০০",
      timeEn: "10:00 AM – 3:00 PM",
      feeNewBn: "৬০০ টাকা",
      feeNewEn: "৳600",
      feeFollowBn: "৫০০ টাকা (৫০ দিনের মধ্যে)",
      feeFollowEn: "৳500 (within 50 days)",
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
      hdr_sub: "নাক, কান ও গলা বিশেষজ্ঞ",
      nav_treatments: "চিকিৎসা",
      nav_chambers: "চেম্বার",
      nav_serial: "সিরিয়াল",
      nav_contact: "যোগাযোগ",
      nav_btn_serial: "সিরিয়াল নিন",
      hero_title: "ডাঃ মোঃ নাসির উদ্দীন",
      hero_spec: "নাক, কান ও গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন",
      hero_deg: "এম.বি.বি.এস (ঢাবি), ডি.এল.ও (বিএসএমএমইউ)",
      hero_post: "সহকারী অধ্যাপক, নাক, কান, গলা এবং হেড-নেক সার্জারি বিভাগ — আর্মি মেডিকেল কলেজ যশোর",
      hero_btn_serial: "অনলাইনে সিরিয়াল নিন",
      hero_btn_call: "কল করুন",
      bmdc_line: "বিএমডিসি রেজিঃ নং: A-89593",
      h2_treatments: "যেসব সমস্যার চিকিৎসা করা হয়",
      t1: "গলা ব্যথা, টনসিল ও এডেনয়েডের সমস্যা",
      t2: "মুখগহ্বর, মুখমণ্ডল ও জিহ্বার ক্ষত ও টিউমার",
      t3: "কান পাকা, কান থেকে পুঁজ পড়া, কম শোনা, কানে ভোঁ ভোঁ শব্দ",
      t4: "নাকের অ্যালার্জি, সাইনোসাইটিস, নাক দিয়ে রক্ত পড়া",
      t5: "কণ্ঠস্বর বসে যাওয়া ও কণ্ঠনালির পলিপ ও টিউমার",
      t6: "নাকের হাড় বাঁকা, মাংস বৃদ্ধি, পলিপ ও টিউমার",
      t7: "নাক, কান, গলায় কিছু আটকে গেলে বের করা",
      t8: "কানের পর্দা লাগানো ও মাস্টয়েড অপারেশন",
      h2_chambers: "চেম্বার ও রোগী দেখার সময়",
      c1_name: "জেনেসিস হাসপাতাল, যশোর",
      c1_addr: "১৬২/১, হযরত গরীবশাহ রোড (ফাতেমা হাসপাতালের বিপরীতে), যশোর সদর",
      c1_days: "শনি – বৃহস্পতি (শুক্রবার বন্ধ)",
      c1_time: "বিকাল ৪:০০ – রাত ৮:০০",
      c1_fee_new: "৭০০ টাকা",
      c1_fee_follow: "৬০০ টাকা (৯০ দিনের মধ্যে)",
      c1_note: "সিরিয়াল শুরু: সেশনের ১ দিন আগে সকাল ৮:১৫ – রাত ৮:১৫",
      c2_name: "সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টার",
      c2_addr: "মেইন বাস স্ট্যান্ড, কালীগঞ্জ, ঝিনাইদহ",
      c2_days: "প্রতি শুক্রবার",
      c2_time: "সকাল ১০:০০ – বিকাল ৩:০০",
      c2_fee_new: "৬০০ টাকা",
      c2_fee_follow: "৫০০ টাকা (৫০ দিনের মধ্যে)",
      c2_note: "সিরিয়াল শুরু: সেশনের ১ দিন আগে সকাল ৯:২৯ – রাত ৮:২৯",
      tbl_days: "দিন",
      tbl_time: "সময়",
      tbl_new: "নতুন রোগী ফি",
      tbl_follow: "ফলো-আপ ফি",
      tbl_phone: "সিরিয়াল ফোন",
      btn_book_chamber: "এই চেম্বারে সিরিয়াল",
      btn_map: "ম্যাপে দেখুন",
      h2_serial: "অনলাইনে সিরিয়াল দিন",
      ind_1: "১ চেম্বার",
      ind_2: "২ তারিখ ও সময়",
      ind_3: "৩ রোগীর তথ্য",
      s1_title: "চেম্বার নির্বাচন করুন",
      s1_c1_sub: "শনি–বৃহস্পতি • বিকাল ৪:০০ – রাত ৮:০০ • নতুন ফি ৭০০ টাকা",
      s1_c2_sub: "প্রতি শুক্রবার • সকাল ১০:০০ – বিকাল ৩:০০ • নতুন ফি ৬০০ টাকা",
      btn_next: "পরবর্তী ধাপ",
      btn_prev: "আগের ধাপ",
      s2_date_lbl: "সম্ভাব্য তারিখ নির্বাচন করুন",
      s2_time_lbl: "সেশন / সময়",
      s3_name_lbl: "রোগীর পূর্ণ নাম *",
      s3_name_ph: "যেমন: মোঃ কামরুল ইসলাম",
      s3_phone_lbl: "মোবাইল নম্বর *",
      s3_phone_ph: "01XXXXXXXXX",
      s3_age_lbl: "বয়স (বছর)",
      s3_age_ph: "যেমন: ৩২",
      s3_type_lbl: "রোগীর ধরন",
      type_new: "নতুন রোগী",
      type_follow: "পুরাতন / ফলো-আপ",
      s3_prob_lbl: "সমস্যা (সংক্ষেপে)",
      s3_prob_ph: "যেমন: কানে ব্যথা, টনসিল বা সাইনোসাইটিস",
      btn_submit_wa: "WhatsApp-এ সিরিয়াল পাঠান",
      aside_title: "আসার সময় সাথে আনুন",
      aside_1: "পূর্ববর্তী চিকিৎসা ও প্রেসক্রিপশন",
      aside_2: "পুরনো অডিওমেট্রি, এক্স-রে বা ল্যাব রিপোর্ট",
      aside_3: "বর্তমানে সেবনকৃত ওষুধের তালিকা",
      aside_4: "সিরিয়ালের সময়ের ১৫ মিনিট আগে উপস্থিত থাকুন",
      aside_call_lbl: "ফোনে সিরিয়ালের জন্য কল করুন:",
      h2_about: "চিকিৎসক পরিচিতি",
      about_1: "ডাঃ মোঃ নাসির উদ্দীন নাক, কান, গলা রোগ এবং হেড-নেক সার্জারি বিষয়ে চিকিৎসা ও সার্জিক্যাল পরামর্শ প্রদান করেন।",
      about_2: "তিনি ঢাকা বিশ্ববিদ্যালয় থেকে এম.বি.বি.এস এবং বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (বিএসএমএমইউ) থেকে ডি.এল.ও ডিগ্রি অর্জন করেছেন।",
      about_3: "গত ১০ বছর ধরে তিনি কান পাকা, কানের পর্দা সংযোজন, টনসিল, এডেনয়েড, সাইনোসাইটিস ও কণ্ঠনালির নানা সমস্যার চিকিৎসা দিয়ে আসছেন।",
      tl_1_t: "সহকারী অধ্যাপক, নাক, কান, গলা এবং হেড-নেক সার্জারি বিভাগ",
      tl_1_s: "আর্মি মেডিকেল কলেজ যশোর • বর্তমান পদবি",
      tl_2_t: "নাক, কান, গলা ও হেড-নেক চিকিৎসায় ১০ বছরের অভিজ্ঞতা",
      tl_2_s: "মেডিকেল ও সার্জিক্যাল কনসালটেশন (BMDC: A-89593)",
      tl_3_t: "ডি.এল.ও (DLO) — অটোল্যারিঙ্গোলজি",
      tl_3_s: "বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (বিএসএমএমইউ)",
      tl_4_t: "এম.বি.বি.এস (MBBS)",
      tl_4_s: "ঢাকা বিশ্ববিদ্যালয় (ঢাবি)",
      h2_faq: "সাধারণ প্রশ্ন",
      faq_1_q: "কীভাবে সিরিয়াল কনফার্ম করব?",
      faq_1_a: "উপরের ফরমে ৩টি ধাপে চেম্বার, তারিখ ও রোগীর তথ্য দিয়ে 'WhatsApp-এ সিরিয়াল পাঠান' বাটনে চাপুন অথবা ০১৮৩৪-৫৩৪৬১৩ নম্বরে সরাসরি কল করুন।",
      faq_2_q: "যশোর এবং কালীগঞ্জ চেম্বার কোন কোন দিন খোলা থাকে?",
      faq_2_a: "শুক্রবার ছাড়া প্রতিদিন বিকাল ৪টা থেকে রাত ৮টা পর্যন্ত যশোরের জেনেসিস হাসপাতালে এবং প্রতি শুক্রবার সকাল ১০টা থেকে বিকাল ৩টা পর্যন্ত কালীগঞ্জের সিটি মেডিকেল অ্যান্ড ডায়াগনস্টিক সেন্টারে রোগী দেখেন।",
      faq_3_q: "নতুন ও ফলো-আপ রোগীর ফি কত?",
      faq_3_a: "যশোর জেনেসিস হাসপাতালে নতুন রোগী ৭০০ টাকা এবং ৯০ দিনের মধ্যে ফলো-আপ ৬০০ টাকা। কালীগঞ্জ সিটি মেডিকেলে নতুন রোগী ৬০০ টাকা এবং ৫০ দিনের মধ্যে ফলো-আপ ৫০০ টাকা।",
      faq_4_q: "কানের পর্দা লাগানো, টনসিল বা নাকের পলিপ অপারেশনের পরামর্শ পাওয়া যায় কি?",
      faq_4_a: "হ্যাঁ। চেম্বারে রোগী পরীক্ষার পর প্রয়োজন অনুযায়ী ওষুধ কিংবা কানের পর্দা জোড়া লাগানো, মাস্টয়েড, টনসিল ও নাকের পলিপ অপারেশনের পরামর্শ দেওয়া হয়।",
      ftr_disclaimer: "এই ওয়েবসাইটের তথ্য কেবল রোগী সচেতনতা ও চেম্বার সংক্রান্ত সাধারণ তথ্যের জন্য। জরুরি অবস্থায় নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।",
      sticky_call: "কল করুন",
      sticky_serial: "সিরিয়াল নিন"
    },
    en: {
      demo_bar: "Demo Website — Client Preview",
      hdr_sub: "ENT Specialist & Head-Neck Surgeon",
      nav_treatments: "Treatments",
      nav_chambers: "Chambers",
      nav_serial: "Serial",
      nav_contact: "Contact",
      nav_btn_serial: "Book Serial",
      hero_title: "Dr. Md. Nasir Uddin",
      hero_spec: "ENT Specialist & Head-Neck Surgeon",
      hero_deg: "MBBS (DU), DLO (BSMMU)",
      hero_post: "Assistant Professor, Dept. of ENT & Head-Neck Surgery — Army Medical College Jashore",
      hero_btn_serial: "Book Online Serial",
      hero_btn_call: "Call Desk",
      bmdc_line: "BMDC Reg No: A-89593",
      h2_treatments: "Conditions Treated",
      t1: "Sore throat, tonsillitis & adenoid problems",
      t2: "Oral cavity, facial & tongue lesions and tumors",
      t3: "Chronic ear discharge, hearing loss & ringing (tinnitus)",
      t4: "Nasal allergy, sinusitis & nosebleeds",
      t5: "Hoarseness of voice, vocal cord polyps & laryngeal tumors",
      t6: "Deviated nasal septum (DNS), turbinate hypertrophy & polyps",
      t7: "Foreign body removal from ear, nose & throat",
      t8: "Eardrum repair (tympanoplasty) & mastoid surgery",
      h2_chambers: "Chambers & Visiting Hours",
      c1_name: "Genesis Hospital, Jashore",
      c1_addr: "162/1, Hazrat Garib Shah Road (Opposite Fatema Hospital), Jashore Sadar",
      c1_days: "Sat – Thu (Closed Friday)",
      c1_time: "4:00 PM – 8:00 PM",
      c1_fee_new: "৳700",
      c1_fee_follow: "৳600 (within 90 days)",
      c1_note: "Booking opens 1 day prior: 8:15 AM – 8:15 PM",
      c2_name: "City Medical & Diagnostic Center",
      c2_addr: "Main Bus Stand, Kaliganj, Jhenaidah",
      c2_days: "Every Friday",
      c2_time: "10:00 AM – 3:00 PM",
      c2_fee_new: "৳600",
      c2_fee_follow: "৳500 (within 50 days)",
      c2_note: "Booking opens 1 day prior: 9:29 AM – 8:29 PM",
      tbl_days: "Days",
      tbl_time: "Time",
      tbl_new: "New Visit Fee",
      tbl_follow: "Follow-up Fee",
      tbl_phone: "Serial Phone",
      btn_book_chamber: "Book This Chamber",
      btn_map: "View on Map",
      h2_serial: "Book Online Serial",
      ind_1: "1 Chamber",
      ind_2: "2 Date & Time",
      ind_3: "3 Patient Info",
      s1_title: "Select Your Chamber",
      s1_c1_sub: "Sat–Thu • 4:00 PM – 8:00 PM • New Fee ৳700",
      s1_c2_sub: "Every Friday • 10:00 AM – 3:00 PM • New Fee ৳600",
      btn_next: "Next Step",
      btn_prev: "Back",
      s2_date_lbl: "Select Visiting Date",
      s2_time_lbl: "Session / Time",
      s3_name_lbl: "Patient Full Name *",
      s3_name_ph: "e.g. Md. Kamrul Islam",
      s3_phone_lbl: "Mobile Number *",
      s3_phone_ph: "01XXXXXXXXX",
      s3_age_lbl: "Age (Years)",
      s3_age_ph: "e.g. 32",
      s3_type_lbl: "Patient Type",
      type_new: "New Patient",
      type_follow: "Follow-up Patient",
      s3_prob_lbl: "Symptoms (Brief)",
      s3_prob_ph: "e.g. Earache, tonsils, or sinusitis",
      btn_submit_wa: "Send Serial on WhatsApp",
      aside_title: "What to Bring",
      aside_1: "Previous prescriptions & medical notes",
      aside_2: "Audiometry, X-ray or lab investigation reports",
      aside_3: "List of currently taken medications",
      aside_4: "Please arrive 15 minutes before your session",
      aside_call_lbl: "Call directly for phone serial:",
      h2_about: "About Physician",
      about_1: "Dr. Md. Nasir Uddin provides clinical and surgical consultation for ear, nose, throat, and head-neck disorders.",
      about_2: "He earned his MBBS from the University of Dhaka and DLO in Otolaryngology from BSMMU.",
      about_3: "Over the past 10 years, he has managed chronic ear infections, tympanoplasty, tonsil/adenoid disorders, sinusitis, and laryngeal conditions.",
      tl_1_t: "Assistant Professor, Dept. of ENT & Head-Neck Surgery",
      tl_1_s: "Army Medical College Jashore • Current Position",
      tl_2_t: "10 Years Experience in ENT & Head-Neck Surgery",
      tl_2_s: "Medical & Surgical Care (BMDC: A-89593)",
      tl_3_t: "DLO — Otolaryngology",
      tl_3_s: "Bangabandhu Sheikh Mujib Medical University (BSMMU)",
      tl_4_t: "MBBS",
      tl_4_s: "University of Dhaka (DU)",
      h2_faq: "Frequently Asked Questions",
      faq_1_q: "How do I confirm my serial?",
      faq_1_a: "Complete the 3-step form above and click 'Send Serial on WhatsApp', or call 01834-534613 directly.",
      faq_2_q: "Which days are the Jashore and Kaliganj chambers open?",
      faq_2_a: "Genesis Hospital Jashore runs Sat–Thu (4:00 PM – 8:00 PM) and City Medical Kaliganj runs every Friday (10:00 AM – 3:00 PM).",
      faq_3_q: "What are the consultation fees?",
      faq_3_a: "At Jashore: New ৳700, follow-up ৳600 (within 90 days). At Kaliganj: New ৳600, follow-up ৳500 (within 50 days).",
      faq_4_q: "Are surgical consultations available for eardrum repair, tonsils, or nasal polyps?",
      faq_4_a: "Yes. Following clinical examination at either chamber, appropriate medical or surgical options are discussed with the patient.",
      ftr_disclaimer: "Information on this website is intended for patient guidance and chamber scheduling. In emergencies, please visit the nearest hospital emergency unit.",
      sticky_call: "Call",
      sticky_serial: "Book Serial"
    }
  };

  var DAY_NAMES_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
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
    }
    return { year: year, month: month, date: date, dayIdx: dayIdx, hour: hour };
  }

  function renderStatus() {
    var now = getDhakaNow();
    var pill = document.getElementById("hero-status-text");
    if (!pill) return;

    var isFri = now.dayIdx === 5;
    var jOpen = !isFri && now.hour >= 16 && now.hour < 20;
    var kOpen = isFri && now.hour >= 10 && now.hour < 15;

    if (jOpen) {
      pill.textContent = CURRENT_LANG === "bn"
        ? "আজ যশোর চেম্বার • এখন খোলা (রাত ৮টা পর্যন্ত)"
        : "Today in Jashore • Open Now (until 8:00 PM)";
    } else if (kOpen) {
      pill.textContent = CURRENT_LANG === "bn"
        ? "আজ কালীগঞ্জ চেম্বার • এখন খোলা (বিকাল ৩টা পর্যন্ত)"
        : "Today in Kaliganj • Open Now (until 3:00 PM)";
    } else if (isFri && now.hour < 10) {
      pill.textContent = CURRENT_LANG === "bn"
        ? "আজ কালীগঞ্জ চেম্বার • সকাল ১০টা–বিকাল ৩টা"
        : "Today in Kaliganj • 10:00 AM – 3:00 PM";
    } else if (isFri && now.hour >= 15) {
      pill.textContent = CURRENT_LANG === "bn"
        ? "আজকের সেশন শেষ • আগামীকাল শনি বিকাল ৪টায় যশোর চেম্বার"
        : "Today closed • Next: Saturday 4:00 PM in Jashore";
    } else if (!isFri && now.hour < 16) {
      pill.textContent = CURRENT_LANG === "bn"
        ? "আজ যশোর চেম্বার • বিকাল ৪টা–রাত ৮টা"
        : "Today in Jashore • 4:00 PM – 8:00 PM";
    } else {
      var nextIdx = (now.dayIdx + 1) % 7;
      pill.textContent = nextIdx === 5
        ? (CURRENT_LANG === "bn" ? "আজকের সেশন শেষ • আগামীকাল শুক্রবার সকাল ১০টায় কালীগঞ্জে" : "Today closed • Next: Friday 10:00 AM in Kaliganj")
        : (CURRENT_LANG === "bn" ? "আজকের সেশন শেষ • আগামীকাল বিকাল ৪টায় যশোরে" : "Today closed • Next: Tomorrow 4:00 PM in Jashore");
    }
  }

  function getUpcomingDates(chamberId, count) {
    var now = getDhakaNow();
    var ch = CHAMBERS[chamberId];
    var list = [];
    var skipToday = ch.daysOpen.indexOf(now.dayIdx) !== -1 && now.hour >= ch.closeHour;
    for (var offset = skipToday ? 1 : 0; offset < 45 && list.length < count; offset++) {
      var dt = new Date(Date.UTC(now.year, now.month - 1, now.date + offset));
      var dy = dt.getUTCDay();
      if (ch.daysOpen.indexOf(dy) !== -1) {
        var y = dt.getUTCFullYear();
        var m = dt.getUTCMonth() + 1;
        var d = dt.getUTCDate();
        var iso = y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
        var lbl = CURRENT_LANG === "bn"
          ? DAY_NAMES_BN[dy] + ", " + toBnNum(d) + " " + MONTHS_BN[m - 1] + " " + toBnNum(y)
          : DAY_NAMES_EN[dy] + ", " + d + " " + MONTHS_EN[m - 1] + " " + y;
        list.push({ value: iso, label: lbl });
      }
    }
    return list;
  }

  function syncChamber(chamberId) {
    selectedChamber = chamberId === "kaliganj" ? "kaliganj" : "jashore";
    var ch = CHAMBERS[selectedChamber];

    var btnJ = document.getElementById("btn-ch-jashore");
    var btnK = document.getElementById("btn-ch-kaliganj");
    if (btnJ && btnK) {
      btnJ.setAttribute("aria-pressed", String(selectedChamber === "jashore"));
      btnK.setAttribute("aria-pressed", String(selectedChamber === "kaliganj"));
      btnJ.className = selectedChamber === "jashore"
        ? "w-full text-left p-4 rounded-card border-2 border-teal bg-soft transition min-h-[48px]"
        : "w-full text-left p-4 rounded-card border border-border bg-white hover:border-teal transition min-h-[48px]";
      btnK.className = selectedChamber === "kaliganj"
        ? "w-full text-left p-4 rounded-card border-2 border-teal bg-soft transition min-h-[48px]"
        : "w-full text-left p-4 rounded-card border border-border bg-white hover:border-teal transition min-h-[48px]";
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

    updateSummaryStrip();
  }

  function updateSummaryStrip() {
    var ch = CHAMBERS[selectedChamber];
    var dateSel = document.getElementById("serial-date");
    var sessSel = document.getElementById("serial-session");
    var s2Chip = document.getElementById("step2-chamber-label");
    var s3Sum = document.getElementById("step3-summary");

    var chName = CURRENT_LANG === "bn" ? ch.nameBn : ch.nameEn;
    var chHours = CURRENT_LANG === "bn" ? (ch.daysBn + " • " + ch.timeBn) : (ch.daysEn + " • " + ch.timeEn);
    if (s2Chip) {
      s2Chip.textContent = chName + " (" + chHours + ")";
    }
    if (s3Sum && dateSel && sessSel) {
      var dLbl = dateSel.selectedOptions[0] ? dateSel.selectedOptions[0].getAttribute("data-label") : "";
      s3Sum.textContent = chName + " • " + dLbl + " • " + (sessSel.value || "");
    }
  }

  function goToStep(stepNum) {
    CURRENT_STEP = Math.max(1, Math.min(3, Number(stepNum) || 1));
    [1, 2, 3].forEach(function (n) {
      var panel = document.getElementById("step-" + n);
      var ind = document.getElementById("ind-" + n);
      if (panel) panel.classList.toggle("hidden", n !== CURRENT_STEP);
      if (ind) {
        ind.setAttribute("aria-current", n === CURRENT_STEP ? "step" : "false");
        if (n === CURRENT_STEP) {
          ind.className = "flex-1 py-2.5 px-3 rounded-btn text-center text-sm font-semibold bg-teal text-white transition min-h-[44px] cursor-pointer";
        } else if (n < CURRENT_STEP) {
          ind.className = "flex-1 py-2.5 px-3 rounded-btn text-center text-sm font-semibold bg-soft text-teal border border-teal/40 transition min-h-[44px] cursor-pointer";
        } else {
          ind.className = "flex-1 py-2.5 px-3 rounded-btn text-center text-sm font-medium bg-white text-ink/70 border border-border transition min-h-[44px] cursor-pointer";
        }
      }
    });
    updateSummaryStrip();
  }

  function applyLanguage(lang) {
    CURRENT_LANG = lang === "en" ? "en" : "bn";
    document.documentElement.lang = CURRENT_LANG;
    var dict = I18N[CURRENT_LANG];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
    });
    var lBtn = document.getElementById("lang-toggle");
    if (lBtn) lBtn.textContent = CURRENT_LANG === "bn" ? "EN" : "বাংলা";
    renderStatus();
    syncChamber(selectedChamber);
    goToStep(CURRENT_STEP);
  }

  function initForm() {
    var form = document.getElementById("serial-form");
    var errEl = document.getElementById("serial-error");
    var okEl = document.getElementById("serial-success");
    if (!form) return;

    document.getElementById("serial-date")?.addEventListener("change", updateSummaryStrip);
    document.getElementById("serial-session")?.addEventListener("change", updateSummaryStrip);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errEl.classList.add("hidden");
      okEl.classList.add("hidden");

      var name = (document.getElementById("patient-name").value || "").trim();
      var phone = (document.getElementById("patient-phone").value || "").trim();
      var age = (document.getElementById("patient-age").value || "").trim();
      var pType = document.getElementById("patient-type").value || "";
      var problem = (document.getElementById("patient-problem").value || "").trim();
      var dateSel = document.getElementById("serial-date");
      var dateLabel = dateSel && dateSel.selectedOptions[0] ? dateSel.selectedOptions[0].getAttribute("data-label") : "";
      var sess = document.getElementById("serial-session").value || "";

      if (name.length < 2) {
        errEl.textContent = CURRENT_LANG === "bn" ? "অনুগ্রহ করে রোগীর নাম লিখুন।" : "Please enter patient's full name.";
        errEl.classList.remove("hidden");
        return;
      }
      if (phone.replace(/\D+/g, "").length < 10) {
        errEl.textContent = CURRENT_LANG === "bn" ? "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।" : "Please enter a valid 11-digit mobile number.";
        errEl.classList.remove("hidden");
        return;
      }

      var ch = CHAMBERS[selectedChamber];
      var chName = CURRENT_LANG === "bn" ? ch.nameBn : ch.nameEn;
      var lines = CURRENT_LANG === "bn"
        ? [
            "আসসালামু আলাইকুম, ডাঃ মোঃ নাসির উদ্দীন স্যারের চেম্বারে সিরিয়াল নিতে চাই।",
            "চেম্বার: " + chName,
            "তারিখ: " + dateLabel,
            "সেশন: " + sess,
            "রোগীর নাম: " + name,
            "মোবাইল: " + phone,
            age ? ("বয়স: " + age + " বছর") : "",
            "ধরন: " + pType,
            problem ? ("সমস্যা: " + problem) : ""
          ].filter(Boolean)
        : [
            "Hello, I would like to request a serial with Dr. Md. Nasir Uddin.",
            "Chamber: " + chName,
            "Date: " + dateLabel,
            "Session: " + sess,
            "Patient Name: " + name,
            "Mobile: " + phone,
            age ? ("Age: " + age + " yrs") : "",
            "Type: " + pType,
            problem ? ("Symptoms: " + problem) : ""
          ].filter(Boolean);

      var waUrl = "https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(lines.join("\n"));

      okEl.innerHTML =
        '<div class="font-bold text-teal">' +
          escapeHtml(CURRENT_LANG === "bn" ? "আপনার সিরিয়াল তথ্য প্রস্তুত" : "Your Serial Summary Is Ready") +
        '</div>' +
        '<p class="mt-1 text-sm text-ink">' + escapeHtml(chName + " • " + dateLabel + " (" + sess + ")") + '</p>' +
        '<div class="mt-3 flex flex-wrap gap-2">' +
          '<a href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-btn bg-teal hover:bg-teal-dark px-4 py-2.5 text-sm font-semibold text-white min-h-[44px]">' +
            escapeHtml(CURRENT_LANG === "bn" ? "WhatsApp খুলুন ও পাঠান" : "Open WhatsApp") +
          '</a>' +
          '<a href="tel:+8801834534613" class="inline-flex items-center justify-center rounded-btn border border-teal px-4 py-2.5 text-sm font-semibold text-teal hover:bg-soft min-h-[44px]">' +
            escapeHtml(CURRENT_LANG === "bn" ? "কল: ০১৮৩৪-৫৩৪৬১৩" : "Call 01834-534613") +
          '</a>' +
        '</div>';
      okEl.classList.remove("hidden");

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var now = getDhakaNow();
    selectedChamber = now.dayIdx === 5 ? "kaliganj" : "jashore";

    document.getElementById("btn-ch-jashore")?.addEventListener("click", function () { syncChamber("jashore"); });
    document.getElementById("btn-ch-kaliganj")?.addEventListener("click", function () { syncChamber("kaliganj"); });
    document.getElementById("btn-to-step-2")?.addEventListener("click", function () { goToStep(2); });
    document.getElementById("btn-back-1")?.addEventListener("click", function () { goToStep(1); });
    document.getElementById("btn-to-step-3")?.addEventListener("click", function () { goToStep(3); });
    document.getElementById("btn-back-2")?.addEventListener("click", function () { goToStep(2); });

    [1, 2, 3].forEach(function (n) {
      document.getElementById("ind-" + n)?.addEventListener("click", function () { goToStep(n); });
    });

    document.querySelectorAll("[data-book-chamber]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        syncChamber(btn.getAttribute("data-book-chamber"));
        goToStep(2);
        document.getElementById("serial")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.getElementById("lang-toggle")?.addEventListener("click", function () {
      applyLanguage(CURRENT_LANG === "bn" ? "en" : "bn");
    });

    var menuBtn = document.getElementById("mobile-menu-btn");
    var mobileNav = document.getElementById("mobile-menu");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", function () {
        var hidden = mobileNav.classList.toggle("hidden");
        menuBtn.setAttribute("aria-expanded", String(!hidden));
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileNav.classList.add("hidden");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    applyLanguage("bn");
    initForm();
  });
})();
