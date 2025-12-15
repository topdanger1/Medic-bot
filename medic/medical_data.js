const medicalDB = [
    {
        "keywords": [
            "sore throat",
            "كحة",
            "التهاب حلق",
            "رشح",
            "cough",
            "common cold",
            "runny nose",
            "نزلة برد"
        ],
        "name_en": "Common Cold",
        "name_ar": "نزلة برد",
        "med_en": "Panadol Cold & Flu",
        "med_ar": "بنادول كولد آند فلو",
        "note_en": "Avoid in severe liver disease",
        "note_ar": "يُمنع مع أمراض الكبد الشديدة"
    },
    {
        "keywords": [
            "إنفلونزا",
            "flu (influenza)",
            "body aches",
            "fever",
            "آلام جسم",
            "رعشة",
            "حمى",
            "chills"
        ],
        "name_en": "Flu (Influenza)",
        "name_ar": "إنفلونزا",
        "med_en": "Flurest",
        "med_ar": "فلورست",
        "note_en": "Avoid in hypertension (contains pseudoephedrine)",
        "note_ar": "يُمنع لمرضى الضغط المرتفع (يحتوي سودوإيفيدرين)"
    },
    {
        "keywords": [
            "دموع",
            "حساسية الأنف",
            "sneezing",
            "itchy nose",
            "هرش",
            "watery eyes",
            "allergic rhinitis",
            "عطس"
        ],
        "name_en": "Allergic Rhinitis",
        "name_ar": "حساسية الأنف",
        "med_en": "Allergex, Clarityn",
        "med_ar": "ألرجكس، كلاريتين",
        "note_en": "Avoid sedating antihistamines when driving",
        "note_ar": "تجنب مضادات الحساسية المسببة للنعاس أثناء القيادة"
    },
    {
        "keywords": [
            "shortness of breath",
            "asthma (mild)",
            "ربو بسيط",
            "wheezing",
            "ضيق تنفس",
            "صفير"
        ],
        "name_en": "Asthma (Mild)",
        "name_ar": "ربو بسيط",
        "med_en": "Ventolin inhaler",
        "med_ar": "فنتولين بخاخ",
        "note_en": "Avoid overuse; not replacement for ER care",
        "note_ar": "تجنب الإفراط في الاستخدام"
    },
    {
        "keywords": [
            "وجع معدة",
            "stomach pain",
            "غثيان",
            "gastritis",
            "التهاب المعدة",
            "nausea"
        ],
        "name_en": "Gastritis",
        "name_ar": "التهاب المعدة",
        "med_en": "Gaviscon, Nexium",
        "med_ar": "جافيسكون، نيكسيوم",
        "note_en": "Avoid PPIs in long-term without doctor",
        "note_ar": "تجنب استخدام مثبطات الحموضة لفترات طويلة"
    },
    {
        "keywords": [
            "acid reflux",
            "حرقان",
            "heartburn",
            "gerd",
            "حموضة",
            "ارتجاع المريء"
        ],
        "name_en": "GERD",
        "name_ar": "ارتجاع المريء",
        "med_en": "Nexium, Controloc",
        "med_ar": "نيكسيوم، كونترولوك",
        "note_en": "Caution in kidney issues",
        "note_ar": "يُستخدم بحذر لمرضى الكلى"
    },
    {
        "keywords": [
            "irritable bowel syndrome",
            "مغص",
            "cramps",
            "انتفاخ",
            "bloating",
            "القولون العصبي"
        ],
        "name_en": "Irritable Bowel Syndrome",
        "name_ar": "القولون العصبي",
        "med_en": "Coloverin",
        "med_ar": "كولوفيرين",
        "note_en": "Avoid in severe liver disease",
        "note_ar": "يُمنع مع أمراض الكبد الشديدة"
    },
    {
        "keywords": [
            "إمساك",
            "صعوبة التبرز",
            "difficulty passing",
            "constipation",
            "hard stool"
        ],
        "name_en": "Constipation",
        "name_ar": "إمساك",
        "med_en": "Lactulose, Duphalac",
        "med_ar": "لاكتولوز، دوفالاك",
        "note_en": "Avoid in galactosemia",
        "note_ar": "يُمنع مع الجالاكتوزيميا"
    },
    {
        "keywords": [
            "diarrhea (non-infectious)",
            "loose stool",
            "إسهال غير معدي",
            "براز لين"
        ],
        "name_en": "Diarrhea (Non-infectious)",
        "name_ar": "إسهال غير معدي",
        "med_en": "Antinal",
        "med_ar": "أنتينال",
        "note_en": "Avoid in blood diarrhea",
        "note_ar": "يُمنع في الإسهال الدموي"
    },
    {
        "keywords": [
            "حرقان",
            "uti (mild)",
            "burning urination",
            "التهاب بول بسيط",
            "frequency",
            "تكرار التبول"
        ],
        "name_en": "UTI (Mild)",
        "name_ar": "التهاب بول بسيط",
        "med_en": "Uricalm, Cystinol (supportive only)",
        "med_ar": "يوريكالم، سيستينول",
        "note_en": "Antibiotics require doctor",
        "note_ar": "المضاد الحيوي يحتاج طبيب"
    },
    {
        "keywords": [
            "headache",
            "صداع شديد",
            "غثيان",
            "migraine",
            "صداع نصفي",
            "nausea"
        ],
        "name_en": "Migraine",
        "name_ar": "صداع نصفي",
        "med_en": "Migral, Panadol Extra",
        "med_ar": "ميجرال، بنادول إكسترا",
        "note_en": "Avoid caffeine-containing meds in heart disease",
        "note_ar": "تجنب الكافيين لمرضى القلب"
    },
    {
        "keywords": [
            "tension headache",
            "صداع توتري",
            "ضغط حول الرأس",
            "pressure-like headache"
        ],
        "name_en": "Tension Headache",
        "name_ar": "صداع توتري",
        "med_en": "Panadol",
        "med_ar": "بنادول",
        "note_en": "Avoid paracetamol overdose",
        "note_ar": "تجنب جرعات زائدة"
    },
    {
        "keywords": [
            "sinusitis (mild)",
            "congestion",
            "التهاب جيوب أنفية",
            "انسداد",
            "facial pressure",
            "ضغط بالوجه"
        ],
        "name_en": "Sinusitis (Mild)",
        "name_ar": "التهاب جيوب أنفية",
        "med_en": "Flurest, Otrivin (short-term)",
        "med_ar": "فلورست، أوتريفين",
        "note_en": "Avoid Otrivin >5 days",
        "note_ar": "لا يستخدم أكثر من ٥ أيام"
    },
    {
        "keywords": [
            "التهاب حلق",
            "sore throat",
            "ألم عند البلع",
            "pain swallowing"
        ],
        "name_en": "Sore Throat",
        "name_ar": "التهاب حلق",
        "med_en": "Strepsils, Tantum Verde",
        "med_ar": "ستربسلز، تانتم فيردي",
        "note_en": "Avoid lozenges with anesthetics in kids",
        "note_ar": "تجنب مخدر الحلق للأطفال"
    },
    {
        "keywords": [
            "أنيميا نقص حديد",
            "anemia (iron def.)",
            "fatigue",
            "شحوب",
            "pale skin",
            "إرهاق"
        ],
        "name_en": "Anemia (Iron Def.)",
        "name_ar": "أنيميا نقص حديد",
        "med_en": "Ferroglobin, Hema-Caps",
        "med_ar": "فيروجلوبين، هيما-كابس",
        "note_en": "Avoid iron in hemochromatosis",
        "note_ar": "يُمنع في زيادة الحديد"
    },
    {
        "keywords": [
            "نقص فيتامين د",
            "fatigue",
            "vitamin d deficiency",
            "آلام عظام",
            "bone pain",
            "تعب"
        ],
        "name_en": "Vitamin D Deficiency",
        "name_ar": "نقص فيتامين د",
        "med_en": "Osteocare (vit D)",
        "med_ar": "أوستيوكير",
        "note_en": "Avoid excess vit D (toxicity)",
        "note_ar": "تجنب الجرعات العالية"
    },
    {
        "keywords": [
            "dizziness",
            "headache",
            "ضغط مرتفع بسيط",
            "high blood pressure (mild)",
            "صداع",
            "دوخة"
        ],
        "name_en": "High Blood Pressure (Mild)",
        "name_ar": "ضغط مرتفع بسيط",
        "med_en": "Concor, Norvasc",
        "med_ar": "كونكور، نورفاسك",
        "note_en": "Avoid self-use — doctor required",
        "note_ar": "يحتاج متابعة طبيب"
    },
    {
        "keywords": [
            "thirst",
            "frequent urination",
            "diabetes type 2 (mild)",
            "سكري نوع 2",
            "تبول كثير",
            "عطش"
        ],
        "name_en": "Diabetes Type 2 (Mild)",
        "name_ar": "سكري نوع 2",
        "med_en": "Glucophage",
        "med_ar": "جلوكوفاج",
        "note_en": "Avoid in kidney failure",
        "note_ar": "يُمنع لمرضى الفشل الكلوي"
    },
    {
        "keywords": [
            "زيادة وزن",
            "fatigue",
            "weight gain",
            "hypothyroidism",
            "قصور الغدة الدرقية",
            "تعب"
        ],
        "name_en": "Hypothyroidism",
        "name_ar": "قصور الغدة الدرقية",
        "med_en": "Eltroxin",
        "med_ar": "إلتروكسين",
        "note_en": "Doctor supervision required",
        "note_ar": "يحتاج متابعة طبيب"
    },
    {
        "keywords": [
            "فرط نشاط الغدة",
            "weight loss",
            "نقص وزن",
            "fast heartbeat",
            "خفقان",
            "hyperthyroidism"
        ],
        "name_en": "Hyperthyroidism",
        "name_ar": "فرط نشاط الغدة",
        "med_en": "Carbimazole",
        "med_ar": "كاربميزول",
        "note_en": "Doctor supervision required",
        "note_ar": "يحتاج متابعة طبيب"
    },
    {
        "keywords": [
            "redness",
            "حكة",
            "التهاب جلد",
            "dermatitis",
            "احمرار",
            "itching"
        ],
        "name_en": "Dermatitis",
        "name_ar": "التهاب جلد",
        "med_en": "Hydrocortisone cream",
        "med_ar": "هيدروكورتيزون كريم",
        "note_en": "Avoid long-term use",
        "note_ar": "تجنب الاستخدام الطويل"
    },
    {
        "keywords": [
            "حب الشباب البسيط",
            "حبوب",
            "بشرة دهنية",
            "oily skin",
            "pimples",
            "acne (mild)"
        ],
        "name_en": "Acne (Mild)",
        "name_ar": "حب الشباب البسيط",
        "med_en": "Acnefree, Benzac",
        "med_ar": "أكني فري، بنزاك",
        "note_en": "Avoid benzoyl peroxide irritation",
        "note_ar": "قد يسبب تهيج للبشرة الحساسة"
    },
    {
        "keywords": [
            "قشور",
            "حكة",
            "flaky scalp",
            "قشرة الرأس",
            "dandruff"
        ],
        "name_en": "Dandruff",
        "name_ar": "قشرة الرأس",
        "med_en": "Nizapex shampoo",
        "med_ar": "نيزابكس شامبو",
        "note_en": "Avoid eye contact",
        "note_ar": "تجنب ملامسة العين"
    },
    {
        "keywords": [
            "التهاب أذن خارجية",
            "حكة",
            "ألم",
            "otitis externa",
            "ear pain",
            "itching"
        ],
        "name_en": "Otitis Externa",
        "name_ar": "التهاب أذن خارجية",
        "med_en": "Otiplex",
        "med_ar": "أوتيبلكس",
        "note_en": "Avoid if ruptured eardrum",
        "note_ar": "يمنع إذا كان هناك ثقب بطبلة الأذن"
    },
    {
        "keywords": [
            "غثيان أثناء السفر",
            "motion sickness",
            "nausea",
            "دوار الحركة"
        ],
        "name_en": "Motion Sickness",
        "name_ar": "دوار الحركة",
        "med_en": "Dramamine",
        "med_ar": "درامامين",
        "note_en": "Causes drowsiness",
        "note_ar": "يسبب نعاس"
    },
    {
        "keywords": [
            "difficulty sleeping",
            "أرق بسيط",
            "insomnia (mild)",
            "صعوبة النوم"
        ],
        "name_en": "Insomnia (Mild)",
        "name_ar": "أرق بسيط",
        "med_en": "Melatonin",
        "med_ar": "ميلاتونين",
        "note_en": "Avoid sedatives without doctor",
        "note_ar": "تجنب المهدئات القوية من دون طبيب"
    },
    {
        "keywords": [
            "قلق بسيط",
            "قلق",
            "worry",
            "توتر",
            "anxiety (mild)",
            "restlessness"
        ],
        "name_en": "Anxiety (Mild)",
        "name_ar": "قلق بسيط",
        "med_en": "Calming herbal: Calmepam (requires RX)",
        "med_ar": "مهدئات عشبية – كالميبام (يحتاج روشتة)",
        "note_en": "Avoid benzodiazepines unsupervised",
        "note_ar": "تجنب البنزوديازيبينات بدون إشراف"
    },
    {
        "keywords": [
            "knee/hand pain",
            "joint pain",
            "ألم مفاصل",
            "وجع في الركبة/اليد"
        ],
        "name_en": "Joint Pain",
        "name_ar": "ألم مفاصل",
        "med_en": "Voltaren gel",
        "med_ar": "فولتارين جل",
        "note_en": "Avoid NSAIDs in ulcers",
        "note_ar": "تجنب مضادات الالتهاب مع قرحة المعدة"
    },
    {
        "keywords": [
            "lower back discomfort",
            "ألم أسفل الظهر",
            "وجع بالظهر",
            "back pain"
        ],
        "name_en": "Back Pain",
        "name_ar": "ألم أسفل الظهر",
        "med_en": "Catafast, Voltaren",
        "med_ar": "كاتافاست، فولتارين",
        "note_en": "Avoid NSAIDs in kidney disease",
        "note_ar": "يُمنع لمرضى الكلى"
    },
    {
        "keywords": [
            "حساسية جلدية",
            "حكة",
            "allergic skin rash",
            "بقع حمراء",
            "red itchy patches"
        ],
        "name_en": "Allergic Skin Rash",
        "name_ar": "حساسية جلدية",
        "med_en": "Antihistamines: Clarityn",
        "med_ar": "كلاريتين",
        "note_en": "Avoid sedating types when driving",
        "note_ar": "تجنب الأنواع المسببة للنعاس أثناء القيادة"
    }
];