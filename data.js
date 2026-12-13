/* ===== SHARED BILINGUAL CLINIC CONFIG & ALL 8 DOMAINS (EN + AR) ===== */
window.CLINIC_CONFIG = {
  phone: '+91 00000 00000',
  whatsapp: '', // digits only with country code, e.g. 919876543210
  mapUrl: 'https://maps.google.com/?q=Medical+Clinic+City+Center',
  en: {
    doctor: 'Dr. Your Name',
    clinic: 'Your Clinic Name',
    address: 'Medical Plaza, Main Boulevard, City Center',
    hours: 'Mon – Sat: 9:00 AM – 8:00 PM · Sun: By appointment',
    stats: [
      ['12+', 'Years of clinical experience'],
      ['5,000+', 'Patients cared for'],
      ['Same Day', 'Appointment availability'],
      ['4+', 'Languages spoken']
    ]
  },
  ar: {
    doctor: 'د. اسم الطبيب',
    clinic: 'اسم عيادتك',
    address: 'مجمع العيادات الطبية، الشارع الرئيسي، وسط المدينة',
    hours: 'الإثنين – السبت: 9:00 صباحاً – 8:00 مساءً · الأحد: بموعد مسبق',
    stats: [
      ['+12', 'سنة من الخبرة الطبية'],
      ['+5,000', 'مريض تمت رعايتهم'],
      ['نفس اليوم', 'مواعيد متاحة'],
      ['+4', 'لغات نتحدثها']
    ]
  }
};

window.CLINIC_UI = {
  en: {
    navHome: 'Home', navTreatments: 'Treatments', navAbout: 'About', navDoctors: 'Specialists', navFaq: 'FAQ', navContact: 'Contact',
    bookBtn: 'Book Appointment', viewSvc: 'Explore Treatments',
    openChip: 'Appointments Open', openSub: 'Same-day consultations available',
    svcEyebrow: 'Treatments & Services',
    svcTitle: (bar, clinic) => `${bar} services at ${clinic}`,
    svcSub: 'Select any treatment to view full details or reserve your appointment.',
    detailsBtn: 'Details', bookThis: 'Book now',
    modalIncludes: 'What is included', modalBook: 'Book this treatment',
    popTests: 'Popular Tests', commonConcerns: 'Common Concerns',
    bookTest: 'Book a Lab Test', bookConsult: 'Book a Consultation',
    aboutEyebrow: 'Meet Your Specialist',
    aboutTitle: (doc, role) => `${doc}, ${role}`,
    aboutText: (qual) => `${qual}. Dedicated to unhurried, evidence-based care in a calm and welcoming clinical setting tailored to every patient.`,
    ticks: [
      'Unhurried consultations with clear, jargon-free explanations',
      'Modern clinical rooms with strict international hygiene standards',
      'Seamless appointment booking via phone or WhatsApp',
      'Multilingual care in English, Arabic, Hindi, and Urdu'
    ],
    aboutCta: 'Schedule a Visit',
    galEyebrow: 'Inside the Clinic', galTitle: 'A calm, refined space from the moment you arrive',
    gal1: 'Reception Lounge', gal2: 'Consultation Suite', gal3: 'Waiting Area',
    teamEyebrow: 'Our Specialists', teamTitle: 'Dedicated clinics under one roof',
    teamSub: 'Open any specialist clinic to explore its dedicated website and services.',
    teamDoc: 'Dr. Specialist Name', teamVisit: 'Open clinic website →',
    teamNote: 'Sample specialist portraits. Replace with your clinic\'s real medical team.',
    revEyebrow: 'Patient Stories', revTitle: 'Trusted by patients and families',
    reviews: [
      { p: '“The doctor listened carefully and explained every step clearly. Calm atmosphere, zero rush, and spotless rooms.”', img: 'patient1.jpg', name: 'Sample Patient', sub: 'Verified clinic visit' },
      { p: '“Booked easily on WhatsApp and was seen right on time. The reception staff were warm and professional.”', img: 'patient2.jpg', name: 'Sample Patient', sub: 'Verified clinic visit' },
      { p: '“Our entire family comes here now. Having clear follow-up plans and bilingual communication makes all the difference.”', av: 'S', name: 'Sample Patient', sub: 'Verified clinic visit' }
    ],
    revNote: 'Illustrative demo reviews. Replace with authentic patient testimonials before launch.',
    faqEyebrow: 'Common Questions', faqTitle: 'Frequently asked questions',
    bookEyebrow: 'Location & Booking', bookTitle: 'Reserve your appointment',
    lblName: 'Full name', phName: 'Enter your full name',
    lblPhone: 'Phone number', phPhone: 'Mobile / WhatsApp number',
    lblDate: 'Preferred date', lblTime: 'Preferred time',
    times: ['Morning (9 AM – 12 PM)', 'Afternoon (12 PM – 4 PM)', 'Evening (4 PM – 8 PM)'],
    lblReason: 'Treatment / Reason for visit', otherReason: 'General inquiry / Not sure',
    lblNotes: 'Additional notes (optional)', phNotes: 'Share any symptoms or questions...',
    submitBtn: 'Confirm Appointment Request',
    mapPinLabel: 'Our Clinic Location',
    mapTitle: 'Clinic Location',
    mapDirections: 'Open Map',
    infoVisit: 'Address', infoHours: 'Opening Hours', infoCall: 'Phone & WhatsApp', infoLang: 'Languages',
    infoLangVal: 'English & Arabic',
    footDomainsTitle: 'Clinic Domains',
    footContactTitle: 'Contact & Hours',
    footRights: 'All rights reserved.',
    footDemo: 'Bilingual clinic website demo · Photos are illustrative.',
    barLbl: 'Clinic Domains',
    toast: 'Appointment request received (demo). Our reception will confirm by phone shortly.',
    waText: (f, bar) => `Hello, I would like to book an appointment (${bar}).%0AName: ${encodeURIComponent(f.name)}%0APhone: ${encodeURIComponent(f.phone)}%0ADate: ${f.date} (${encodeURIComponent(f.time)})%0AReason: ${encodeURIComponent(f.concern)}`
  },
  ar: {
    navHome: 'الرئيسية', navTreatments: 'العلاجات', navAbout: 'عن العيادة', navDoctors: 'الأخصائيون', navFaq: 'الأسئلة الشائعة', navContact: 'تواصل معنا',
    bookBtn: 'احجز موعداً', viewSvc: 'استكشف العلاجات',
    openChip: 'المواعيد متاحة', openSub: 'تتوفر استشارات في نفس اليوم',
    svcEyebrow: 'العلاجات والخدمات',
    svcTitle: (bar, clinic) => `خدمات ${bar} في ${clinic}`,
    svcSub: 'اختر أي خدمة لعرض التفاصيل الكاملة أو حجز موعدك مباشرة.',
    detailsBtn: 'التفاصيل', bookThis: 'احجز الآن',
    modalIncludes: 'ماذا تشمل الجلسة', modalBook: 'احجز هذه الخدمة',
    popTests: 'التحاليل الشائعة', commonConcerns: 'الحالات الشائعة',
    bookTest: 'احجز تحليلاً مخبرياً', bookConsult: 'احجز استشارة طبية',
    aboutEyebrow: 'تعرّف على طبيبك',
    aboutTitle: (doc, role) => `${doc}، ${role}`,
    aboutText: (qual) => `${qual}. نلتزم بتقديم رعاية طبية دقيقة مبنية على الأدلة العلمية في بيئة هادئة وراقية تراعي راحة كل مريض.`,
    ticks: [
      'استشارات غير مستعجلة مع شرح واضح ومبسّط لكل خطوة',
      'غرف طبية حديثة وفق أعلى معايير التعقيم والنظافة العالمية',
      'حجز مواعيد سلس وسريع عبر الهاتف أو واتساب',
      'رعاية متعددة اللغات باللغتين العربية والإنجليزية وغيرها'
    ],
    aboutCta: 'احجز زيارتك الآن',
    galEyebrow: 'داخل العيادة', galTitle: 'مساحة هادئة وأنيقة منذ لحظة وصولك',
    gal1: 'صالة الاستقبال', gal2: 'غرفة الاستشارة', gal3: 'منطقة الانتظار',
    teamEyebrow: 'أطباؤنا وتخصصاتنا', teamTitle: 'عيادات متخصصة تحت سقف واحد',
    teamSub: 'انتقل إلى أي عيادة متخصصة لاستعراض موقعها وخدماتها بالكامل.',
    teamDoc: 'د. اسم الأخصائي', teamVisit: '← زيارة موقع العيادة',
    teamNote: 'صور توضيحية للفريق الطبي. استبدلها بصور أطباء عيادتك الحقيقيين.',
    revEyebrow: 'آراء المرضى', revTitle: 'موثوق من قبل المرضى والعائلات',
    reviews: [
      { p: '«استمع الطبيب إليّ باهتمام وشرح كل خطوة بوضوح. أجواء هادئة دون أي استعجال والعيادة في غاية النظافة.»', img: 'patient1.jpg', name: 'مريض تجريبي', sub: 'زيارة موثقة للعيادة' },
      { p: '«حجزت بسهولة عبر واتساب ودخلت في الموعد المحدد تماماً. طاقم الاستقبال ودود ومحترف للغاية.»', img: 'patient2.jpg', name: 'مريض تجريبي', sub: 'زيارة موثقة للعيادة' },
      { p: '«أصبحت عائلتنا بالكامل تراجع هنا. وجود خطط متابعة واضحة وتواصل باللغتين العربية والإنجليزية يصنع فرقاً كبيراً.»', av: 'س', name: 'مريض تجريبي', sub: 'زيارة موثقة للعيادة' }
    ],
    revNote: 'تقييمات تجريبية للعرض فقط. استبدلها بتقييمات المرضى الحقيقية قبل الإطلاق.',
    faqEyebrow: 'أسئلة شائعة', faqTitle: 'الأسئلة الأكثر تكراراً',
    bookEyebrow: 'الموقع والحجز', bookTitle: 'احجز موعدك الآن',
    lblName: 'الاسم الكامل', phName: 'أدخل اسمك الكامل',
    lblPhone: 'رقم الهاتف', phPhone: 'رقم الجوال أو واتساب',
    lblDate: 'التاريخ المفضل', lblTime: 'الفترة المفضلة',
    times: ['صباحاً (9 ص – 12 م)', 'ظهراً (12 م – 4 م)', 'مساءً (4 م – 8 م)'],
    lblReason: 'العلاج / سبب الزيارة', otherReason: 'استفسار عام / غير متأكد',
    lblNotes: 'ملاحظات إضافية (اختياري)', phNotes: 'شاركنا أي أعراض أو استفسارات...',
    submitBtn: 'تأكيد طلب الحجز',
    mapPinLabel: 'موقع العيادة',
    mapTitle: 'موقع العيادة على الخريطة',
    mapDirections: 'فتح الخريطة',
    infoVisit: 'العنوان', infoHours: 'ساعات العمل', infoCall: 'الهاتف وواتساب', infoLang: 'اللغات',
    infoLangVal: 'العربية والإنجليزية',
    footDomainsTitle: 'تخصصات العيادة',
    footContactTitle: 'التواصل وساعات العمل',
    footRights: 'جميع الحقوق محفوظة.',
    footDemo: 'نموذج موقع عيادة ثنائي اللغة · الصور لأغراض العرض.',
    barLbl: 'تخصصات العيادة',
    toast: 'تم استلام طلب الموعد (عرض تجريبي). سيتواصل معك الاستقبال قريباً للتأكيد.',
    waText: (f, bar) => `مرحباً، أرغب في حجز موعد (${bar}).%0Aالاسم: ${encodeURIComponent(f.name)}%0Aالهاتف: ${encodeURIComponent(f.phone)}%0Aالتاريخ: ${f.date} (${encodeURIComponent(f.time)})%0Aالسبب: ${encodeURIComponent(f.concern)}`
  }
};

window.CLINIC_DOMAINS = [
  {
    k: 'general', file: 'general-physician.html', scene: 'general.jpg',
    en: {
      bar: 'General Physician', role: 'Family & Internal Medicine Physician', qual: 'MBBS, MD (General Medicine)',
      kicker: 'Family & General Medicine', h1: 'Trusted primary care for every member of your family',
      lead: 'From acute fevers and infections to long-term diabetes, thyroid, and blood pressure management—receive a thorough check-up and a clear plan in one visit.',
      svc: [
        { name: 'Fever & Infections', dur: '20 min', desc: 'Prompt diagnosis and targeted care for viral, bacterial, and seasonal infections.', pts: ['Complete vital & symptom assessment', 'Targeted prescription plan', 'Follow-up recovery guidance'] },
        { name: 'Diabetes & BP Care', dur: '30 min', desc: 'Structured monitoring and lifestyle plans to keep blood sugar and pressure stable.', pts: ['HbA1c & blood pressure review', 'Medication fine-tuning', 'Personalised nutrition advice'] },
        { name: 'Preventive Health Check-ups', dur: '35 min', desc: 'Comprehensive annual wellness screening tailored to your age and family history.', pts: ['Full physical examination', 'Lab panel interpretation', 'Long-term prevention roadmap'] },
        { name: 'Adult & Family Vaccinations', dur: '15 min', desc: 'Safe, up-to-date immunisations including flu, hepatitis, and travel vaccines.', pts: ['Pre-vaccination screening', 'Certified cold-chain vaccines', 'Digital vaccination record'] },
        { name: 'Thyroid & Lifestyle Care', dur: '25 min', desc: 'Holistic evaluation for fatigue, weight changes, cholesterol, and thyroid balance.', pts: ['Hormone & metabolic review', 'Sleep & stress guidance', 'Quarterly progress checks'] },
        { name: 'Chronic Illness Follow-up', dur: '25 min', desc: 'Continuity of care for asthma, migraines, digestive health, and senior wellness.', pts: ['Unified medical history', 'Medication safety review', 'Direct doctor follow-up'] }
      ],
      concerns: ['Fever', 'Cough & Cold', 'Weakness & Fatigue', 'Stomach Pain', 'Diabetes', 'High Blood Pressure', 'Migraine & Headache', 'Body Aches'],
      focusH: 'One dedicated physician who knows your whole family',
      focusP: 'Regular check-ups catch small concerns before they grow. We maintain your unified health record so every consultation builds meaningfully on the last.',
      faqs: [
        { q: 'Do I need an appointment or do you accept walk-ins?', a: 'Same-day appointments are available by phone or WhatsApp, and urgent walk-in cases are prioritised.' },
        { q: 'Should I bring my previous lab reports and prescriptions?', a: 'Yes, bringing recent lab results and current medications helps the doctor create a safer, more accurate plan.' },
        { q: 'Can you manage both diabetes and blood pressure together?', a: 'Yes, we provide integrated chronic care plans covering medication, diet, and regular monitoring.' }
      ]
    },
    ar: {
      bar: 'الطب العام', role: 'طبيب أسرة وباطنية', qual: 'بكالوريوس الطب والجراحة، دكتوراه الطب الباطني',
      kicker: 'طب الأسرة والطب العام', h1: 'رعاية طبية موثوقة لكل فرد في عائلتك',
      lead: 'من الحمى والعدوى الحادة إلى المتابعة الدقيقة للسكري والغدة الدرقية وضغط الدم — احصل على فحص شامل وخطة علاج واضحة في زيارة واحدة.',
      svc: [
        { name: 'علاج الحمى والعدوى', dur: '20 دقيقة', desc: 'تشخيص سريع وعلاج دقيق للالتهابات الفيروسية والبكتيرية والموسمية.', pts: ['فحص شامل للعلامات الحيوية والأعراض', 'خطة دوائية دقيقة ومناسبة', 'إرشادات واضحة للتعافي والمتابعة'] },
        { name: 'متابعة السكري وضغط الدم', dur: '30 دقيقة', desc: 'متابعة منظمة وبرامج غذائية للحفاظ على استقرار السكر وضغط الدم.', pts: ['مراجعة السكر التراكمي وقراءات الضغط', 'ضبط الجرعات الدوائية بأمان', 'نصائح غذائية مخصصة لحالتك'] },
        { name: 'الفحص الطبي الوقائي الشامل', dur: '35 دقيقة', desc: 'فحوصات دورية شاملة مصممة حسب عمرك وتاريخك الصحي العائلي.', pts: ['فحص سريري متكامل', 'قراءة وشرح نتائج التحاليل', 'خطة وقائية طويلة الأمد'] },
        { name: 'التطعيمات واللقاحات', dur: '15 دقيقة', desc: 'تطعيمات آمنة ومعتمدة تشمل الإنفلونزا الموسمية ولقاحات السفر.', pts: ['تقييم طبي قبل التطعيم', 'لقاحات محفوظة وفق المعايير', 'سجل تطعيمات منظم'] },
        { name: 'الغدة الدرقية ونمط الحياة', dur: '25 دقيقة', desc: 'تقييم شامل للإرهاق وتغيرات الوزن والكوليسترول وتوازن الغدة الدرقية.', pts: ['مراجعة الهرمونات والأيض', 'إرشادات النوم وتخفيف التوتر', 'متابعة دورية للنتائج'] },
        { name: 'متابعة الأمراض المزمنة', dur: '25 دقيقة', desc: 'رعاية مستمرة للربو والصداع النصفي وصحة الجهاز الهضمي وكبار السن.', pts: ['ملف صحي موحد ومستمر', 'مراجعة تداخلات الأدوية', 'متابعة مباشرة مع الطبيب'] }
      ],
      concerns: ['الحمى', 'السعال والزكام', 'الإرهاق والتعب', 'آلام المعدة', 'السكري', 'ارتفاع ضغط الدم', 'الصداع النصفي', 'آلام الجسم'],
      focusH: 'طبيب واحد يعرف التاريخ الصحي لعائلتك بالكامل',
      focusP: 'الفحوصات المنتظمة تكتشف المشكلات الصغيرة قبل تفاقمها. نحتفظ بملفك الصحي الموحد لتكون كل زيارة امتداداً دقيقاً لما قبلها.',
      faqs: [
        { q: 'هل أحتاج إلى حجز موعد مسبق أم تستقبلون الحالات الفورية؟', a: 'نوفر مواعيد في نفس اليوم عبر الهاتف أو واتساب، كما نعطي الأولوية للحالات الطارئة.' },
        { q: 'هل يفضل إحضار التحاليل والوصفات السابقة؟', a: 'نعم، إحضار نتائج التحاليل الحديثة وقائمة الأدوية يساعد الطبيب في وضع خطة علاج أدق.' },
        { q: 'هل يمكن متابعة السكري وضغط الدم معاً في نفس الزيارة؟', a: 'بالتأكيد، نقدم برامج رعاية متكاملة للأمراض المزمنة تشمل الدواء والتغذية والمتابعة الدورية.' }
      ]
    }
  },
  {
    k: 'dental', file: 'dental.html', scene: 'dental.jpg',
    en: {
      bar: 'Dental', role: 'Dental Surgeon & Implantologist', qual: 'BDS, MDS (Conservative & Cosmetic Dentistry)',
      kicker: 'Dental & Oral Care', h1: 'Healthy smiles delivered with gentle hands',
      lead: 'Pain-free check-ups, ultrasonic cleaning, fillings, root canals, and aesthetic dentistry—with every step explained calmly before we begin.',
      svc: [
        { name: 'Check-up & Ultrasonic Cleaning', dur: '30 min', desc: 'Gentle plaque removal, gum health evaluation, and enamel polishing.', pts: ['Digital oral examination', 'Ultrasonic scaling & polishing', 'Personalised home hygiene plan'] },
        { name: 'Painless Root Canal Treatment', dur: '45 min', desc: 'Modern rotary endodontics designed to save natural teeth comfortably.', pts: ['Effective local anaesthesia', 'Digital X-ray precision', 'Durable restorative sealing'] },
        { name: 'Braces & Clear Aligners', dur: '40 min', desc: 'Discreet orthodontic alignment for teens and adults seeking a balanced smile.', pts: ['3D smile assessment', 'Ceramic, metal, or clear aligners', 'Predictable timeline & check-ins'] },
        { name: 'Dental Implants & Crowns', dur: '50 min', desc: 'Natural-looking tooth replacements engineered for long-term strength.', pts: ['Biocompatible titanium implants', 'Shade-matched zirconia crowns', 'Bite alignment precision'] },
        { name: 'In-Clinic Teeth Whitening', dur: '45 min', desc: 'Safe, enamel-friendly brightening for visibly whiter teeth in one session.', pts: ['Gum protection barrier', 'Sensitivity-minimised gel', 'Aftercare colour guide'] },
        { name: 'Children\'s Dentistry', dur: '25 min', desc: 'Fear-free preventive dental visits, fluoride care, and cavity protection.', pts: ['Child-friendly gentle pace', 'Fluoride & pit-fissure sealants', 'Habit & brushing coaching'] }
      ],
      concerns: ['Toothache', 'Bleeding Gums', 'Crooked Teeth', 'Missing Teeth', 'Tooth Sensitivity', 'Bad Breath', 'Stained Teeth', 'Wisdom Tooth Pain'],
      focusH: 'Comfortable, stress-free dental care for all ages',
      focusP: 'Strict hospital-grade sterilisation, modern imaging, and a calm chairside manner ensure even anxious patients feel completely at ease.',
      faqs: [
        { q: 'Are root canal and cleaning treatments painful?', a: 'We use modern anaesthesia and gentle ultrasonic techniques so procedures are virtually pain-free.' },
        { q: 'How often should I schedule a dental check-up?', a: 'A routine check-up and cleaning every 6 months helps prevent cavities and gum disease early.' },
        { q: 'Do you offer clear aligners instead of metal braces?', a: 'Yes, we provide both invisible clear aligners and traditional braces depending on your dental goals.' }
      ]
    },
    ar: {
      bar: 'طب الأسنان', role: 'جراح وأخصائي طب وتجميل الأسنان', qual: 'بكالوريوس وماجستير طب وجراحة الأسنان',
      kicker: 'طب وجراحة الأسنان', h1: 'ابتسامة صحية برعاية لطيفة ودون ألم',
      lead: 'فحوصات مريحة، تنظيف بالموجات فوق الصوتية، حشوات، علاج جذور وتجميل الأسنان — مع شرح كل خطوة بهدوء قبل البدء.',
      svc: [
        { name: 'الفحص وتنظيف الأسنان', dur: '30 دقيقة', desc: 'إزالة لطيفة للجير وتقييم صحة اللثة وتلميع مينا الأسنان.', pts: ['فحص شامل للفم والأسنان', 'تنظيف بالموجات فوق الصوتية وتلميع', 'إرشادات عناية منزلية مخصصة'] },
        { name: 'علاج جذور وعصب الأسنان', dur: '45 دقيقة', desc: 'تقنيات حديثة ودقيقة لعلاج العصب والحفاظ على الأسنان الطبيعية دون ألم.', pts: ['تخدير موضعي فعّال ومريح', 'دقة عالية بالأشعة الرقمية', 'حشوة نهائية قوية ومتينة'] },
        { name: 'التقويم والمصففات الشفافة', dur: '40 دقيقة', desc: 'حلول تقويم أنيقة للمراهقين والكبار للحصول على ابتسامة متناسقة.', pts: ['تقييم شامل لشكل الابتسامة', 'خيارات التقويم الشفاف أو المعدني', 'خطة زمنية واضحة ومتابعة منتظمة'] },
        { name: 'زراعة وتلبيس الأسنان', dur: '50 دقيقة', desc: 'تعويض الأسنان المفقودة بمظهر طبيعي وثبات يدوم لسنوات طويلة.', pts: ['غرسات طبية عالية الجودة', 'تيجان زيركون مطابقة للون الأسنان', 'ضبط دقيق لإطباق الفك'] },
        { name: 'تبييض الأسنان بالعيادة', dur: '45 دقيقة', desc: 'تفتيح آمن ولطيف على المينا لابتسامة أكثر إشراقاً في جلسة واحدة.', pts: ['حماية كاملة للثة قبل الجلسة', 'جل تبييض يقلل الحساسية', 'إرشادات للحفاظ على البياض'] },
        { name: 'طب أسنان الأطفال', dur: '25 دقيقة', desc: 'زيارات ودودة دون خوف لحماية أسنان الأطفال بالفلورايد والوقاية من التسوس.', pts: ['أسلوب لطيف وصبور مع الأطفال', 'حماية الفلورايد وسد الشقوق', 'تعليم العادات الصحية للتفريش'] }
      ],
      concerns: ['ألم الأسنان', 'نزيف اللثة', 'اعوجاج الأسنان', 'فقدان الأسنان', 'حساسية الأسنان', 'رائحة الفم', 'تصبّغ الأسنان', 'ألم ضرس العقل'],
      focusH: 'عناية مريحة وهادئة بالأسنان لجميع الأعمار',
      focusP: 'تعقيم صارم بمعايير المستشفيات، أجهزة تصوير حديثة، وأسلوب هادئ يجعل حتى المرضى المتوترين يشعرون بالاطمئنان التام.',
      faqs: [
        { q: 'هل جلسات علاج العصب أو التنظيف مؤلمة؟', a: 'نستخدم أحدث تقنيات التخدير الموضعي وأجهزة التنظيف اللطيفة لتكون الجلسة مريحة ودون ألم.' },
        { q: 'كم مرة يُنصح بزيارة طبيب الأسنان للفحص؟', a: 'نوصي بالفحص والتنظيف الدوري كل 6 أشهر للوقاية المبكرة من التسوس والتهابات اللثة.' },
        { q: 'هل يتوفر التقويم الشفاف بدلاً من التقويم المعدني؟', a: 'نعم، نوفر المصففات الشفافة غير المرئية إضافة إلى التقويم التقليدي حسب حالة الأسنان.' }
      ]
    }
  },
  {
    k: 'skin', file: 'skin-cosmetic.html', scene: 'skin.jpg',
    en: {
      bar: 'Skin & Cosmetic', role: 'Consultant Dermatologist & Aesthetic Physician', qual: 'MBBS, MD (Dermatology & Venereology)',
      kicker: 'Skin, Hair & Aesthetic Medicine', h1: 'Refined skin care that begins with listening',
      lead: 'Medical dermatology and subtle aesthetic treatments for acne, pigmentation, hair thinning, and skin renewal—customised to your exact skin profile.',
      svc: [
        { name: 'Acne & Scar Revision', dur: '30 min', desc: 'Root-cause dermatology plans to clear active breakouts and smooth scars.', pts: ['Skin barrier & oil analysis', 'Medical-grade prescriptions', 'Scar-smoothing protocol options'] },
        { name: 'Pigmentation & Melasma', dur: '30 min', desc: 'Targeted brightening regimens for sun spots, uneven tone, and melasma.', pts: ['Wood\'s lamp / pigment check', 'Gentle chemical peels & serums', 'Sun protection strategy'] },
        { name: 'Hair Fall & Scalp Therapy', dur: '35 min', desc: 'Evidence-based diagnostics and restoration for thinning hair and dandruff.', pts: ['Scalp & nutritional evaluation', 'Medical & PRP therapy options', 'Long-term density tracking'] },
        { name: 'Laser & Skin Rejuvenation', dur: '40 min', desc: 'Precision laser care for hair reduction, texture refinement, and glow.', pts: ['Skin-type calibrated settings', 'Minimal downtime comfort', 'Post-laser soothing care'] },
        { name: 'Eczema & Skin Allergies', dur: '25 min', desc: 'Calm, lasting relief for rashes, itching, hives, and sensitive skin.', pts: ['Trigger identification', 'Barrier-repair formulations', 'Flare-up prevention plan'] },
        { name: 'Subtle Anti-Ageing Care', dur: '35 min', desc: 'Natural collagen-supporting treatments for rested, radiant skin.', pts: ['Facial harmony consultation', 'Medical skincare & boosters', 'Conservative, natural results'] }
      ],
      concerns: ['Acne & Pimples', 'Dark Spots & Melasma', 'Hair Thinning', 'Dandruff', 'Skin Rashes', 'Eczema', 'Dull Skin', 'Fine Lines'],
      focusH: 'Clear, honest plans for lasting skin and hair health',
      focusP: 'No one-size-fits-all creams. Every regimen is tailored to your skin type, climate, and routine with transparent timelines for visible results.',
      faqs: [
        { q: 'How soon will I see results from acne or pigmentation treatment?', a: 'Most medical skincare plans show noticeable improvement within 4 to 8 weeks of consistent care.' },
        { q: 'Are laser treatments safe for medium and deeper skin tones?', a: 'Yes, we calibrate medical-grade laser wavelengths specifically for your skin tone to ensure safety.' },
        { q: 'Do I need a consultation before booking a peel or laser?', a: 'Yes, every aesthetic procedure begins with a dermatologist assessment to match the safest option for your skin.' }
      ]
    },
    ar: {
      bar: 'الجلدية والتجميل', role: 'استشاري الأمراض الجلدية والتجميل الطبي', qual: 'بكالوريوس الطب، دكتوراه الأمراض الجلدية والتجميل',
      kicker: 'الجلدية والشعر والتجميل الطبي', h1: 'عناية راقية بالبشرة تبدأ بالتشخيص الدقيق',
      lead: 'طب جلدية متخصص وإجراءات تجميلية ناعمة لعلاج حب الشباب والتصبغات وتساقط الشعر وتجديد النضارة — مصممة خصيصاً لطبيعة بشرتك.',
      svc: [
        { name: 'علاج حب الشباب والندبات', dur: '30 دقيقة', desc: 'خطط علاجية جذرية لإزالة الحبوب النشطة وتنعيم آثار الندبات.', pts: ['تحليل نوع البشرة وحاجزها', 'وصفات طبية معتمدة', 'خيارات متقدمة لتحسين الندبات'] },
        { name: 'التصبغات والكلف وتوحيد اللون', dur: '30 دقيقة', desc: 'برامج تفتيح آمنة لبقع الشمس والكلف وتوحيد لون البشرة.', pts: ['تقييم دقيق لعمق التصبغ', 'تقشير لطيف وسيرومات طبية', 'روتين حماية يومي من الشمس'] },
        { name: 'علاج تساقط الشعر وفروة الرأس', dur: '35 دقيقة', desc: 'تشخيص علمي وعلاجات فعّالة لخفة الشعر والقشرة ومشكلات الفروة.', pts: ['فحص الفروة ونقص الفيتامينات', 'خيارات العلاج الطبي والبلازما', 'متابعة كثافة الشعر بانتظام'] },
        { name: 'الليزر وتجديد نضارة البشرة', dur: '40 دقيقة', desc: 'جلسات ليزر دقيقة لإزالة الشعر وتحسين الملمس وإشراقة الوجه.', pts: ['إعدادات مخصصة للون بشرتك', 'راحة عالية وفترة تعافي قصيرة', 'عناية مهدئة بعد الجلسة'] },
        { name: 'الإكزيما وحساسية الجلد', dur: '25 دقيقة', desc: 'تهدئة فعّالة ومستمرة للطفح الجلدي والحكة والبشرة الحساسة.', pts: ['تحديد مسببات الحساسية', 'تركيبات ترميم حاجز البشرة', 'خطة للوقاية من التهيج'] },
        { name: 'العناية الطبيعية بمكافحة الشيخوخة', dur: '35 دقيقة', desc: 'علاجات تحفز الكولاجين لإطلالة مشرقة وطبيعية دون مبالغة.', pts: ['استشارة تناسق ملامح الوجه', 'معززات النضارة الطبية', 'نتائج طبيعية ومتوازنة'] }
      ],
      concerns: ['حب الشباب', 'البقع الداكنة والكلف', 'تساقط الشعر', 'القشرة', 'الطفح الجلدي', 'الإكزيما', 'بهتان البشرة', 'الخطوط الدقيقة'],
      focusH: 'خطط واضحة وصادقة لبشرة أكثر نضارة وشعر صحي',
      focusP: 'لا نعتمد حلولاً عشوائية؛ كل برنامج علاجي يُصمم لنوع بشرتك ونمط حياتك مع توقعات واقعية ومدة زمنية واضحة للنتائج.',
      faqs: [
        { q: 'متى تظهر نتائج علاج حب الشباب أو التصبغات؟', a: 'تظهر النتائج الملحوظة عادةً خلال 4 إلى 8 أسابيع مع الالتزام بالروتين الطبي الموصوف.' },
        { q: 'هل جلسات الليزر آمنة لمختلف درجات البشرة؟', a: 'نعم، نضبط أطوال موجات الليزر الطبي بدقة لتناسب لون بشرتك بأعلى درجات الأمان.' },
        { q: 'هل أحتاج إلى استشارة قبل جلسات التقشير أو الليزر؟', a: 'نعم، يبدأ كل إجراء بتقييم من طبيب الجلدية لاختيار التقنية الأنسب والأكثر أماناً لبشرتك.' }
      ]
    }
  },
  {
    k: 'eye', file: 'eye.html', scene: 'eye.jpg',
    en: {
      bar: 'Eye', role: 'Ophthalmologist & Vision Specialist', qual: 'MBBS, MS (Ophthalmology)',
      kicker: 'Eye Care & Vision', h1: 'Clear, comfortable vision starts with a proper eye check',
      lead: 'Comprehensive eye examinations, accurate spectacle prescriptions, and early screening for cataract, glaucoma, and retinal health for every age.',
      svc: [
        { name: 'Comprehensive Eye Exam', dur: '30 min', desc: 'Detailed visual acuity, refraction, and anterior eye health evaluation.', pts: ['Computerised vision testing', 'Slit-lamp eye examination', 'Clear summary of findings'] },
        { name: 'Spectacles & Contact Lenses', dur: '25 min', desc: 'Precision prescriptions for distance, reading, progressive, and digital-strain lenses.', pts: ['Accurate power verification', 'Anti-glare & blue-light guidance', 'Contact lens fitting check'] },
        { name: 'Cataract Evaluation', dur: '35 min', desc: 'Thorough lens assessment and personalised guidance on cataract timing and lenses.', pts: ['Lens clarity imaging', 'Intraocular lens options explained', 'Pre- & post-care coordination'] },
        { name: 'Glaucoma Screening', dur: '30 min', desc: 'Painless eye-pressure measurement and optic nerve checks to protect vision.', pts: ['Non-contact eye pressure test', 'Optic nerve evaluation', 'Ongoing pressure tracking'] },
        { name: 'Diabetic & Retina Check', dur: '35 min', desc: 'Dilated retinal screening essential for diabetic patients and floaters.', pts: ['Detailed fundus examination', 'Early vascular screening', 'Annual retinal follow-up'] },
        { name: 'Children\'s Vision Care', dur: '25 min', desc: 'Early detection of school-age refractive errors, eye strain, and squint.', pts: ['Child-friendly vision charts', 'Lazy-eye & squint screening', 'Screen-time eye protection tips'] }
      ],
      concerns: ['Blurred Vision', 'Digital Eye Strain', 'Red Eyes', 'Dry Eyes', 'Watering Eyes', 'Vision Headaches', 'Floaters', 'Squint / Lazy Eye'],
      focusH: 'Precision diagnostics for children, adults, and seniors',
      focusP: 'From a child\'s very first school eye check to senior cataract and glaucoma monitoring, we combine calibrated optics with clear explanations.',
      faqs: [
        { q: 'Will my eyes be dilated during the eye exam?', a: 'Routine vision checks usually do not require dilation; retinal and diabetic exams may use mild drops that wear off in a few hours.' },
        { q: 'How often should adults get their eyes checked?', a: 'Every 1 to 2 years, or annually if you wear glasses, have diabetes, or are over 40.' },
        { q: 'Can you help with severe dry eyes from computer use?', a: 'Yes, we assess tear-film stability and recommend targeted lubricating drops and ergonomic habits.' }
      ]
    },
    ar: {
      bar: 'طب العيون', role: 'أخصائي طب وجراحة العيون', qual: 'بكالوريوس الطب، ماجستير طب وجراحة العيون',
      kicker: 'رعاية العيون وتصحيح النظر', h1: 'الرؤية الواضحة تبدأ بفحص دقيق وشامل للعين',
      lead: 'فحوصات متكاملة للعيون، قياسات دقيقة للنظارات والعدسات، والكشف المبكر عن المياه البيضاء والجلوكوما وصحة الشبكية لجميع الأعمار.',
      svc: [
        { name: 'فحص شامل للعين والنظر', dur: '30 دقيقة', desc: 'قياس دقيق لحدة الإبصار وفحص شامل لصحة الجزء الأمامي من العين.', pts: ['فحص نظر محوسب دقيق', 'فحص مجهري للعين', 'شرح واضح ومفصل للنتائج'] },
        { name: 'قياس النظارات والعدسات اللاصقة', dur: '25 دقيقة', desc: 'وصفات دقيقة لنظارات المسافات والقراءة وحماية العين من الشاشات.', pts: ['تأكيد دقيق لدرجة النظر', 'إرشادات عدسات الحماية من الوهج', 'تقييم ملاءمة العدسات اللاصقة'] },
        { name: 'تقييم المياه البيضاء (الساد)', dur: '35 دقيقة', desc: 'فحص دقيق لعدسة العين وشرح خيارات العلاج والعدسات المناسبة.', pts: ['تقييم شفافية عدسة العين', 'شرح خيارات العدسات المزروعة', 'تنسيق الرعاية قبل وبعد الإجراء'] },
        { name: 'فحص ضغط العين (الجلوكوما)', dur: '30 دقيقة', desc: 'قياس غير مؤلم لضغط العين وفحص العصب البصري لحماية النظر مبكراً.', pts: ['قياس ضغط العين دون ملامسة', 'تقييم صحة العصب البصري', 'متابعة دورية لمستوى الضغط'] },
        { name: 'فحص الشبكية وعيون مرضى السكري', dur: '35 دقيقة', desc: 'فحص دقيق لقاع العين والشبكية لمرضى السكري وحالات الذبابة الطائرة.', pts: ['فحص شامل لقاع العين', 'كشف مبكر لتغيرات الأوعية', 'خطة متابعة سنوية منتظمة'] },
        { name: 'رعاية نظر الأطفال', dur: '25 دقيقة', desc: 'كشف مبكر لضعف النظر المدرسي وإجهاد العين والحول وكسل العين.', pts: ['اختبارات نظر مخصصة للأطفال', 'فحص الحول وكسل العين', 'نصائح لحماية العين من الشاشات'] }
      ],
      concerns: ['تشوش الرؤية', 'إجهاد العين من الشاشات', 'احمرار العين', 'جفاف العين', 'دمعان العين', 'صداع النظر', 'الذبابة الطائرة', 'الحول وكسل العين'],
      focusH: 'فحوصات بصرية دقيقة للأطفال والكبار وكبار السن',
      focusP: 'من أول فحص نظر مدرسي لطفلك وحتى متابعة المياه البيضاء وضغط العين لكبار السن، نجمع بين الأجهزة الدقيقة والشرح الواضح.',
      faqs: [
        { q: 'هل يتطلب الفحص استخدام قطرات توسيع الحدقة؟', a: 'فحص النظر الروتيني لا يتطلب عادةً توسيعاً، بينما قد يُستخدم لفحص الشبكية ومرضى السكري ويزول أثره خلال ساعات.' },
        { q: 'كم مرة يجب فحص العينين بشكل دوري؟', a: 'يُنصح بالفحص كل سنة إلى سنتين، وسنوياً لمرتدي النظارات ومرضى السكري ومن تجاوزوا الأربعين.' },
        { q: 'هل يوجد علاج فعال لجفاف العين الناتج عن الشاشات؟', a: 'نعم، نقوم بتقييم جودة الدموع ووصف القطرات المرطبة المناسبة مع إرشادات مريحة للعين.' }
      ]
    }
  },
  {
    k: 'child', file: 'child-maternity.html', scene: 'child.jpg',
    en: {
      bar: 'Child & Maternity', role: 'Paediatric & Maternity Specialist', qual: 'MBBS, DCH, DGO',
      kicker: 'Child & Mother Care', h1: 'Gentle, reassuring care for little ones and expecting mothers',
      lead: 'Child-friendly check-ups, vaccinations, and milestone tracking alongside compassionate antenatal and postnatal care for mothers.',
      svc: [
        { name: 'Child Health Check-ups', dur: '25 min', desc: 'Warm, unhurried paediatric consultations for fevers, coughs, and wellness.', pts: ['Gentle child-first exam', 'Safe weight-based dosing', 'Clear parent care instructions'] },
        { name: 'Immunisation & Vaccinations', dur: '20 min', desc: 'Complete national & optional vaccine schedules with gentle administration.', pts: ['Schedule tracking & reminders', 'Certified vaccine storage', 'Post-vaccine comfort tips'] },
        { name: 'Growth & Developmental Tracking', dur: '30 min', desc: 'Monitoring height, weight, speech, and motor milestones at every stage.', pts: ['WHO growth-chart plotting', 'Early milestone evaluation', 'Age-appropriate activity tips'] },
        { name: 'Paediatric Nutrition Guidance', dur: '25 min', desc: 'Practical support for weaning, picky eaters, and healthy immunity.', pts: ['Balanced family meal ideas', 'Iron & vitamin assessment', 'Allergy-safe diet guidance'] },
        { name: 'Antenatal Pregnancy Care', dur: '35 min', desc: 'Supportive trimester-by-trimester check-ups for a healthy pregnancy.', pts: ['Maternal & foetal monitoring', 'Scan & lab test reviews', 'Birth preparation guidance'] },
        { name: 'Newborn & Postnatal Support', dur: '30 min', desc: 'Dedicated first-month newborn checks, jaundice screening, and feeding help.', pts: ['Newborn weight & health check', 'Breastfeeding & latching support', 'Mother\'s postnatal recovery care'] }
      ],
      concerns: ['Child Fever', 'Cough & Cold', 'Poor Appetite', 'Tummy Pain', 'Skin Allergies', 'Growth Milestones', 'Pregnancy Care', 'Feeding Support'],
      focusH: 'A warm, welcoming clinic children truly feel safe in',
      focusP: 'Bright, calm spaces, patient doctors, and plain-language guidance that empower parents from pregnancy through every childhood milestone.',
      faqs: [
        { q: 'Can we book both newborn and mother postnatal check-ups together?', a: 'Yes, we coordinate combined mother-and-baby visits so new families make fewer trips.' },
        { q: 'Do you maintain a vaccination card for my child?', a: 'Yes, we provide an updated immunisation schedule and remind you of upcoming due dates.' },
        { q: 'Are urgent same-day slots available for sick children?', a: 'Absolutely—children with fever or acute symptoms are always prioritised for same-day care.' }
      ]
    },
    ar: {
      bar: 'الأطفال والأمومة', role: 'أخصائي طب الأطفال ورعاية الأمومة', qual: 'بكالوريوس الطب، دبلوم طب الأطفال والنساء والتوليد',
      kicker: 'رعاية الأم والطفل', h1: 'رعاية حنونة ومطمئنة لصغاركم وللأمهات الحوامل',
      lead: 'فحوصات مريحة للأطفال، تطعيمات ومتابعة للنمو والتطور، إلى جانب رعاية شاملة ومتابعة دقيقة للحمل وما بعد الولادة.',
      svc: [
        { name: 'فحص صحة الأطفال العام', dur: '25 دقيقة', desc: 'استشارات دافئة وغير مستعجلة لعلاج الحمى والسعال والاطمئنان على صحة الطفل.', pts: ['فحص لطيف يراعي راحة الطفل', 'جرعات دوائية دقيقة حسب الوزن', 'إرشادات واضحة للوالدين'] },
        { name: 'التطعيمات واللقاحات الأساسية', dur: '20 دقيقة', desc: 'جدول تطعيمات متكامل مع عناية لطيفة لتقليل انزعاج الطفل.', pts: ['متابعة مواعيد الجرعات والتذكير', 'لقاحات محفوظة بأعلى معايير الأمان', 'نصائح لراحة الطفل بعد التطعيم'] },
        { name: 'متابعة النمو والتطور', dur: '30 دقيقة', desc: 'مراقبة الطول والوزن وتطور النطق والحركة في كل مرحلة عمرية.', pts: ['متابعة مخططات النمو العالمية', 'تقييم مبكر لمراحل التطور', 'نصائح عملية لتحفيز الطفل'] },
        { name: 'إرشادات تغذية الأطفال', dur: '25 دقيقة', desc: 'دعم عملي لمرحلة الفطام والأطفال الانتقائيين وتقوية المناعة.', pts: ['أفكار وجبات صحية ومتوازنة', 'تقييم الحديد والفيتامينات', 'إرشادات آمنة لحساسية الطعام'] },
        { name: 'متابعة الحمل والرعاية السابقة للولادة', dur: '35 دقيقة', desc: 'رعاية شاملة للأم والجنين طوال أشهر الحمل وحتى الولادة.', pts: ['متابعة صحة الأم ونمو الجنين', 'مراجعة السونار والتحاليل', 'التحضير الصحي والنفسي للولادة'] },
        { name: 'رعاية حديثي الولادة وما بعد الولادة', dur: '30 دقيقة', desc: 'فحوصات الشهر الأول للرضيع ومتابعة الصفار ودعم الرضاعة الطبيعية.', pts: ['فحص وزن وصحة المولود', 'إرشادات الرضاعة الطبيعية', 'رعاية تعافي الأم بعد الولادة'] }
      ],
      concerns: ['حمى الأطفال', 'السعال والزكام', 'ضعف الشهية', 'آلام البطن', 'حساسية الأطفال', 'مراحل النمو', 'متابعة الحمل', 'دعم الرضاعة'],
      focusH: 'عيادة ودودة يشعر فيها الأطفال بالأمان والطمأنينة',
      focusP: 'مساحات مشرقة وهادئة، أطباء صبورون، ونصائح واضحة ترافق الوالدين منذ بداية الحمل وحتى سنوات المراهقة.',
      faqs: [
        { q: 'هل يمكن حجز فحص المولود وفحص الأم بعد الولادة في نفس الزيارة؟', a: 'نعم، ننسق زيارات مشتركة للأم والطفل لتوفير الراحة وتقليل عناء التنقل.' },
        { q: 'هل توفرون سجل تطعيمات منظم لطفلي؟', a: 'بالتأكيد، نتابع جدول التطعيمات بالكامل ونذكركم بمواعيد الجرعات القادمة.' },
        { q: 'هل تتوفر مواعيد عاجلة في نفس اليوم للأطفال المرضى؟', a: 'نعم، نعطي أولوية قصوى للأطفال المصابين بالحمى أو الأعراض الحادة في نفس اليوم.' }
      ]
    }
  },
  {
    k: 'physio', file: 'physiotherapy.html', scene: 'physio.jpg',
    en: {
      bar: 'Physiotherapy', role: 'Senior Physiotherapist & Rehab Specialist', qual: 'BPT, MPT (Musculoskeletal & Sports Rehab)',
      kicker: 'Physiotherapy & Rehabilitation', h1: 'Move without pain and recover with lasting confidence',
      lead: 'One-on-one manual therapy, posture correction, and guided exercise rehabilitation for back pain, joint stiffness, sports injuries, and post-surgery recovery.',
      svc: [
        { name: 'Back & Neck Pain Relief', dur: '45 min', desc: 'Targeted spinal mobilisation and core strengthening for lasting relief.', pts: ['Posture & movement assessment', 'Hands-on manual therapy', 'Ergonomic desk & sleep advice'] },
        { name: 'Joint & Arthritis Rehab', dur: '45 min', desc: 'Gentle mobility restoration for knee, hip, and frozen shoulder stiffness.', pts: ['Range-of-motion therapy', 'Joint-protective strengthening', 'Pain-modulation modalities'] },
        { name: 'Post-Surgery Rehabilitation', dur: '50 min', desc: 'Structured recovery protocols after ACL, knee replacement, or spine surgery.', pts: ['Surgeon-aligned milestones', 'Progressive strength building', 'Safe gait & balance training'] },
        { name: 'Sports Injury Recovery', dur: '45 min', desc: 'Evidence-based rehab for sprains, tendonitis, and safe return to sport.', pts: ['Biomechanical screening', 'Taping & myofascial release', 'Injury-prevention drills'] },
        { name: 'Neurological & Balance Rehab', dur: '50 min', desc: 'Patient, encouraging therapy for stroke recovery, sciatica, and mobility.', pts: ['Balance & coordination work', 'Functional independence drills', 'Family caregiver coaching'] },
        { name: 'Posture & Home Exercise Plan', dur: '35 min', desc: 'Customised movement routines you can follow easily at home or work.', pts: ['Full-body alignment check', 'Illustrated home exercises', 'Progress reassessment'] }
      ],
      concerns: ['Lower Back Pain', 'Neck Stiffness', 'Knee Pain', 'Frozen Shoulder', 'Sciatica', 'Sports Sprains', 'Post-Surgery Recovery', 'Poor Posture'],
      focusH: 'Hands-on therapy paired with guided home recovery',
      focusP: 'Every session is adapted to your comfort and real progress—so you leave not only feeling better, but equipped with clear exercises to stay pain-free.',
      faqs: [
        { q: 'What should I wear to a physiotherapy session?', a: 'Wear loose, comfortable athletic or casual clothing that allows easy movement of the area being treated.' },
        { q: 'How many sessions will I need?', a: 'After your first assessment, the physiotherapist outlines an estimated plan—many acute issues improve in 4 to 6 sessions.' },
        { q: 'Do I need a doctor\'s referral to book physiotherapy?', a: 'No referral is required; you can book directly, though bringing any MRI or X-ray reports is very helpful.' }
      ]
    },
    ar: {
      bar: 'العلاج الطبيعي', role: 'أخصائي أول علاج طبيعي وإعادة تأهيل', qual: 'بكالوريوس وماجستير العلاج الطبيعي وتأهيل الإصابات',
      kicker: 'العلاج الطبيعي وإعادة التأهيل', h1: 'تحرّك دون ألم، واستعد عافيتك بثقة واستمرارية',
      lead: 'جلسات علاج يدوي فردية وتصحيح القوام وتمارين تأهيلية موجّهة لآلام الظهر والمفاصل والإصابات الرياضية والتأهيل بعد الجراحة.',
      svc: [
        { name: 'علاج آلام الظهر والرقبة', dur: '45 دقيقة', desc: 'تقنيات تحرير الفقرات وتقوية العضلات الداعمة لتخفيف الألم بشكل مستدام.', pts: ['تقييم دقيق للقوام والحركة', 'علاج يدوي متخصص', 'إرشادات الجلوس والنوم الصحي'] },
        { name: 'تأهيل المفاصل والخشونة', dur: '45 دقيقة', desc: 'استعادة مرونة الركبة والورك وتيبس الكتف بتمارين لطيفة ومدروسة.', pts: ['تمارين تحسين المدى الحركي', 'تقوية العضلات حول المفصل', 'وسائل حديثة لتخفيف الألم'] },
        { name: 'التأهيل بعد العمليات الجراحية', dur: '50 دقيقة', desc: 'برامج تعافي منظمة بعد جراحات الرباط الصليبي وتبديل المفاصل والعمود الفقري.', pts: ['خطة متوافقة مع توصيات الجراح', 'تقوية تدريجية آمنة', 'تدريب المشي والتوازن'] },
        { name: 'تأهيل الإصابات الرياضية', dur: '45 دقيقة', desc: 'علاج فعّال للالتواءات والشد العضلي للعودة الآمنة إلى النشاط الرياضي.', pts: ['فحص الميكانيكا الحركية', 'تثبيت طبي وتحرير عضلي', 'تمارين الوقاية من تكرار الإصابة'] },
        { name: 'التأهيل العصبي وتحسين التوازن', dur: '50 دقيقة', desc: 'جلسات صبورة وداعمة لتأهيل الجلطات وعرق النسا وتحسين الاستقلالية.', pts: ['تمارين التوازن والتناسق الحركي', 'تدريبات الأنشطة اليومية', 'توجيه الأسرة للمساعدة المنزلية'] },
        { name: 'تصحيح القوام والتمارين المنزلية', dur: '35 دقيقة', desc: 'برنامج حركي مخصص يمكنك تطبيقه بسهولة في المنزل أو العمل.', pts: ['فحص استقامة الجسم والعمود الفقري', 'تمارين منزلية واضحة ومبسطة', 'متابعة دورية للتقدم'] }
      ],
      concerns: ['ألم أسفل الظهر', 'تيبس الرقبة', 'ألم الركبة', 'تيبس الكتف', 'عرق النسا', 'الإصابات الرياضية', 'التأهيل بعد الجراحة', 'انحناء القوام'],
      focusH: 'علاج يدوي متخصص وتمارين منزلية واضحة',
      focusP: 'تُصمم كل جلسة وفق مستوى راحتك وتقدمك الفعلي، لتغادر العيادة بشعور أفضل وخطة تمارين واضحة تحافظ على النتيجة.',
      faqs: [
        { q: 'ما الملابس المناسبة لحضور جلسة العلاج الطبيعي؟', a: 'يُفضل ارتداء ملابس رياضية أو فضفاضة ومريحة تسمح بحرية حركة المنطقة المصابة.' },
        { q: 'كم عدد الجلسات التي قد أحتاجها؟', a: 'بعد التقييم الأول يحدد الأخصائي الخطة المتوقعة؛ وتتحسن معظم الحالات الحادة خلال 4 إلى 6 جلسات.' },
        { q: 'هل أحتاج إلى تحويل طبي قبل حجز الجلسة؟', a: 'لا يشترط وجود تحويل طبي، ويمكنك الحجز مباشرة مع إحضار أي تقارير أشعة أو رنين مغناطيسي إن وجدت.' }
      ]
    }
  },
  {
    k: 'lab', file: 'lab-diagnostics.html', scene: 'lab.jpg', scene2: 'lab2.jpg',
    en: {
      bar: 'Lab & Diagnostics', role: 'Consultant Pathologist & Lab Director', qual: 'MBBS, MD (Pathology & Clinical Diagnostics)',
      kicker: 'Diagnostic Laboratory', h1: 'Accurate tests, clear reports, and rapid turnaround',
      lead: 'Certified blood, urine, hormone, and preventive health-package testing with calibrated analysers, digital reports, and home sample collection.',
      svc: [
        { name: 'Complete Blood & CBC Panel', dur: '10 min', desc: 'Essential screening for anaemia, infections, and overall blood health.', pts: ['Gentle vacutainer collection', 'Automated calibrated analysis', 'Same-day digital report'] },
        { name: 'Diabetes & HbA1c Profile', dur: '10 min', desc: 'Fasting glucose, post-meal sugar, and 3-month HbA1c accuracy.', pts: ['Standardised fasting guidance', 'High-precision HbA1c assay', 'Easy-to-read reference ranges'] },
        { name: 'Thyroid & Hormone Panels', dur: '15 min', desc: 'TSH, Free T3/T4, Vitamin D, B12, and reproductive hormone diagnostics.', pts: ['Chemiluminescence accuracy', 'Quality-controlled reagents', 'Pathologist-verified reports'] },
        { name: 'Lipid, Liver & Kidney Profiles', dur: '15 min', desc: 'Comprehensive organ-function and cholesterol screening for preventive care.', pts: ['Full LFT, KFT & Lipid markers', 'Trend-friendly layout', 'Shareable PDF for your doctor'] },
        { name: 'Full Body Health Packages', dur: '20 min', desc: 'Value-bundled annual wellness panels covering 60+ vital biomarkers.', pts: ['All core organ & vitamin checks', 'Free home collection option', 'Doctor review available'] },
        { name: 'Home Sample Collection', dur: 'Scheduled', desc: 'Trained phlebotomists collect samples safely at your doorstep.', pts: ['Temperature-controlled transport', 'Sterile single-use kits', 'WhatsApp & email report delivery'] }
      ],
      concerns: ['CBC', 'HbA1c', 'Lipid Profile', 'Thyroid (TSH)', 'Vitamin D', 'Vitamin B12', 'Liver Function (LFT)', 'Kidney Function (KFT)'],
      focusH: 'Reliable diagnostic results you can trust with any doctor',
      focusP: 'Strict internal quality controls, trained technicians, and clear digital reports delivered swiftly—at the clinic or via home collection.',
      faqs: [
        { q: 'Which blood tests require fasting beforehand?', a: 'Fasting blood sugar and lipid profiles typically require 8 to 12 hours of fasting (plain water is allowed).' },
        { q: 'How quickly will I receive my lab reports?', a: 'Most routine blood and urine reports are delivered digitally on the same day via WhatsApp or email.' },
        { q: 'How do I book home sample collection?', a: 'Simply select your test in the booking form below or message us on WhatsApp to pick a morning time slot.' }
      ]
    },
    ar: {
      bar: 'المختبر والتحاليل', role: 'استشاري علم الأمراض ومدير المختبر', qual: 'بكالوريوس الطب، دكتوراه علم الأمراض والمختبرات الطبية',
      kicker: 'المختبر والتحاليل التشخيصية', h1: 'تحاليل طبية دقيقة وتقارير واضحة وسريعة',
      lead: 'تحاليل الدم والبول والهرمونات وباقات الفحص الشامل بأجهزة معايرة بدقة، وتقارير رقمية سريعة، وخدمة سحب العينات المنزلية.',
      svc: [
        { name: 'تحليل صورة الدم الشاملة (CBC)', dur: '10 دقائق', desc: 'فحص أساسي للكشف عن فقر الدم والالتهابات وصحة الدم العامة.', pts: ['سحب عينة لطيف وآمن', 'تحليل آلي بأجهزة معايرة', 'تقرير رقمي في نفس اليوم'] },
        { name: 'باقة فحص السكري والتراكمي', dur: '10 دقائق', desc: 'فحص السكر الصائم والتراكمي (HbA1c) بدقة عالية لمتابعة مستوى السكر.', pts: ['إرشادات واضحة للصيام', 'قياس عالي الدقة للتراكمي', 'تقرير واضح وسهل القراءة'] },
        { name: 'تحاليل الغدة الدرقية والهرمونات', dur: '15 دقيقة', desc: 'تحاليل TSH و T3/T4 وفيتامين د و B12 والهرمونات الأساسية.', pts: ['تقنيات تحليل عالية الحساسية', 'مواد مخبرية خاضعة للجودة', 'تقارير معتمدة من أخصائي المختبر'] },
        { name: 'وظائف الكبد والكلى والدهون', dur: '15 دقيقة', desc: 'فحص شامل للكوليسترول ووظائف الأعضاء الحيوية للوقاية المبكرة.', pts: ['مؤشرات الكبد والكلى والدهون', 'تنسيق واضح يسهل مقارنته', 'ملف PDF جاهز لطبيبك'] },
        { name: 'باقات الفحص الطبي الشامل', dur: '20 دقيقة', desc: 'باقات وقائية متكاملة تشمل أكثر من 60 مؤشراً حيوياً بسعر مميز.', pts: ['جميع فحوصات الأعضاء والفيتامينات', 'خيار السحب المنزلي متاح', 'إمكانية مراجعة الطبيب للنتائج'] },
        { name: 'سحب العينات من المنزل', dur: 'حسب الموعد', desc: 'فنيون مؤهلون لسحب العينات بأمان تام في منزلك وفي الوقت المناسب لك.', pts: ['نقل العينات بدرجة حرارة مضبوطة', 'أدوات معقمة للاستخدام الواحد', 'إرسال النتائج عبر واتساب والبريد'] }
      ],
      concerns: ['صورة الدم (CBC)', 'السكر التراكمي (HbA1c)', 'الدهون والكوليسترول', 'الغدة الدرقية (TSH)', 'فيتامين د', 'فيتامين B12', 'وظائف الكبد', 'وظائف الكلى'],
      focusH: 'نتائج مخبرية موثوقة يمكنك تقديمها لأي طبيب',
      focusP: 'معايير جودة مخبرية صارمة، فنيون متمرسون، وتقارير رقمية واضحة تصلك بسرعة سواء في العيادة أو عبر السحب المنزلي.',
      faqs: [
        { q: 'ما التحاليل التي تتطلب الصيام قبل سحب العينة؟', a: 'تحليل السكر الصائم والدهون يتطلبان عادةً الصيام من 8 إلى 12 ساعة مع السماح بشرب الماء فقط.' },
        { q: 'متى تصلني نتائج التحاليل؟', a: 'تصل معظم نتائج تحاليل الدم والبول الروتينية رقمياً في نفس اليوم عبر واتساب أو البريد الإلكتروني.' },
        { q: 'كيف أحجز خدمة سحب العينات من المنزل؟', a: 'اختر التحليل المطلوب من نموذج الحجز أدناه أو تواصل معنا عبر واتساب لتحديد الموعد الصباحي المناسب.' }
      ]
    }
  },
  {
    k: 'ayur', file: 'ayurveda.html', scene: 'ayurveda.jpg',
    en: {
      bar: 'Ayurveda', role: 'Ayurveda Physician & Wellness Consultant', qual: 'BAMS (Bachelor of Ayurvedic Medicine & Surgery)',
      kicker: 'Ayurveda & Holistic Wellness', h1: 'Natural healing rooted in timeless tradition',
      lead: 'Personalised Prakriti consultations, authentic herbal formulations, and restorative therapies like Panchakarma for deep balance and vitality.',
      svc: [
        { name: 'Panchakarma Detox Therapy', dur: '60 min', desc: 'Guided cleansing therapies designed to restore internal balance and energy.', pts: ['Constitution (Prakriti) assessment', 'Authentic medicated oils', 'Post-therapy diet guidance'] },
        { name: 'Stress & Restorative Sleep Care', dur: '45 min', desc: 'Calming therapies including Shirodhara and herbal support for deep rest.', pts: ['Nervous system relaxation', 'Mindful evening routines', 'Non-habit-forming herbal blends'] },
        { name: 'Digestive & Gut Wellness', dur: '35 min', desc: 'Natural root-cause care for acidity, bloating, and sluggish metabolism.', pts: ['Digestive fire (Agni) evaluation', 'Tailored seasonal diet plan', 'Gentle herbal formulations'] },
        { name: 'Joint & Pain Relief Therapies', dur: '50 min', desc: 'Warm oil massages and herbal poultices to soothe chronic joint stiffness.', pts: ['Abhyanga & Kizhi therapies', 'Reduced inflammation & stiffness', 'Daily mobility habits'] },
        { name: 'Skin & Hair Ayurveda', dur: '35 min', desc: 'Internal cleansing and botanical care for clear skin and resilient hair.', pts: ['Blood-purifying herbal support', 'Natural scalp nourishment', 'Lifestyle & hydration tuning'] },
        { name: 'Weight & Metabolic Balance', dur: '40 min', desc: 'Sustainable lifestyle, herbal, and therapeutic support for healthy weight.', pts: ['Body-type nutrition roadmap', 'Metabolism-supporting herbs', 'Bi-weekly progress guidance'] }
      ],
      concerns: ['Joint Stiffness', 'Stress & Anxiety', 'Sleep Issues', 'Acidity & Digestion', 'Skin Balance', 'Weight Wellness', 'Hair Vitality', 'Chronic Fatigue'],
      focusH: 'Holistic treatment designed for the whole person',
      focusP: 'We look closely at your constitution, daily routine, sleep, and diet before recommending any therapy—explaining the purpose of every step.',
      faqs: [
        { q: 'What happens during my first Ayurveda consultation?', a: 'The physician assesses your health history, digestion, sleep, and constitution (Prakriti) to build a personalised plan.' },
        { q: 'Are Ayurvedic herbal medicines safe alongside regular prescriptions?', a: 'Please share your current medications during consultation so our physician ensures safe, compatible recommendations.' },
        { q: 'How long is a typical Panchakarma or relaxation therapy session?', a: 'Individual sessions run 45 to 60 minutes, and multi-day wellness packages are customised to your schedule.' }
      ]
    },
    ar: {
      bar: 'الأيورفيدا', role: 'طبيب أيورفيدا واستشاري العافية الطبيعية', qual: 'بكالوريوس طب وجراحة الأيورفيدا (BAMS)',
      kicker: 'الأيورفيدا والعافية الطبيعية', h1: 'شفاء طبيعي مستوحى من الطب التقليدي الأصيل',
      lead: 'استشارات مخصصة لطبيعة الجسم، وتركيبات عشبية طبيعية، وجلسات بانشاكارما العلاجية لاستعادة التوازن الجسدي والنشاط على المدى الطويل.',
      svc: [
        { name: 'علاج بانشاكارما للتنقية', dur: '60 دقيقة', desc: 'جلسات تنقية علاجية متوازنة لتجديد طاقة الجسم وتخليصه من السموم.', pts: ['تقييم طبيعة الجسم (براكريتي)', 'زيوت عشبية طبية أصيلة', 'برنامج غذائي داعم بعد الجلسة'] },
        { name: 'تخفيف التوتر وتحسين النوم', dur: '45 دقيقة', desc: 'جلسات مهدئة تشمل شيرودارا ودعم عشبي لنوم عميق وذهن صافٍ.', pts: ['تهدئة الجهاز العصبي', 'روتين مسائي مريح وهادئ', 'تركيبات عشبية طبيعية آمنة'] },
        { name: 'صحة الجهاز الهضمي', dur: '35 دقيقة', desc: 'علاج طبيعي لجذور الحموضة والانتفاخ وبطء الهضم.', pts: ['تقييم كفاءة الهضم والأيض', 'خطة غذائية موسمية مناسبة', 'تركيبات عشبية لطيفة'] },
        { name: 'علاجات آلام المفاصل والعضلات', dur: '50 دقيقة', desc: 'تدليك بالزيوت الدافئة وكمادات عشبية لتخفيف تيبس وآلام المفاصل.', pts: ['جلسات أبهيانغا والكمادات الدافئة', 'تخفيف الالتهاب والتيبس', 'عادات يومية لدعم المرونة'] },
        { name: 'عناية الأيورفيدا بالبشرة والشعر', dur: '35 دقيقة', desc: 'توازن داخلي وعناية نباتية لبشرة صافية وشعر أكثر حيوية.', pts: ['دعم طبيعي لتنقية الجسم', 'تغذية عشبية لفروة الرأس', 'تنظيم الروتين والترطيب'] },
        { name: 'تنظيم الوزن وتوازن الأيض', dur: '40 دقيقة', desc: 'برنامج مستدام يجمع بين التغذية والأعشاب والجلسات العلاجية.', pts: ['خطة غذائية ملائمة لطبيعة جسمك', 'أعشاب داعمة لعملية الأيض', 'متابعة منتظمة للتقدم'] }
      ],
      concerns: ['تيبس المفاصل', 'التوتر والقلق', 'اضطرابات النوم', 'الحموضة والهضم', 'توازن البشرة', 'تنظيم الوزن', 'حيوية الشعر', 'الإرهاق المستمر'],
      focusH: 'علاج شمولي يراعي الجسم والذهن معاً',
      focusP: 'نقيّم طبيعة جسمك وروتينك اليومي ونومك وتغذيتك بدقة قبل اقتراح أي علاج، ونشرح لك هدف وفائدة كل خطوة بوضوح.',
      faqs: [
        { q: 'ماذا يحدث خلال أول استشارة أيورفيدا؟', a: 'يقيّم الطبيب تاريخك الصحي والهضم والنوم وطبيعة جسمك لوضع خطة علاجية وغذائية مخصصة لك.' },
        { q: 'هل العلاجات العشبية آمنة مع الأدوية الطبية الأخرى؟', a: 'يُرجى إخبار الطبيب بأي أدوية حالية أثناء الاستشارة لضمان توافق وأمان التوصيات العشبية.' },
        { q: 'كم تستغرق جلسة البانشاكارما أو الاسترخاء؟', a: 'تستغرق الجلسة الواحدة عادةً 45 إلى 60 دقيقة، كما تتوفر برامج عافية متعددة الأيام حسب وقتك.' }
      ]
    }
  }
];

window.CLINIC_TEAM = [
  { k: 'general', file: 'general-physician.html', en: 'General Physician', ar: 'طبيب عام وأسرة' },
  { k: 'skin', file: 'skin-cosmetic.html', en: 'Dermatologist', ar: 'أخصائي أمراض جلدية' },
  { k: 'dental', file: 'dental.html', en: 'Dental Surgeon', ar: 'جراح أسنان' },
  { k: 'child', file: 'child-maternity.html', en: 'Child & Maternity', ar: 'طب الأطفال والأمومة' },
  { k: 'ayur', file: 'ayurveda.html', en: 'Ayurveda Physician', ar: 'طبيب أيورفيدا' },
  { k: 'eye', file: 'eye.html', en: 'Eye Specialist', ar: 'أخصائي طب العيون' }
];
