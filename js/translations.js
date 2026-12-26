/* ==========================================================================
   Sahlireda </> — Editable Pricing Config & Multilingual Dictionary
   Languages: Arabic (AR - Default) | French (FR) | English (EN)
   Edit PRICING_CONFIG below to update prices or currency in 5 seconds!
   ========================================================================== */

const PRICING_CONFIG = {
  currency: {
    ar: "DH",
    fr: "DH",
    en: "USD"
  },
  landing: {
    ar: "600",
    fr: "600",
    en: "$60"
  },
  wordpress: {
    ar: "1,500",
    fr: "1,500",
    en: "$150"
  },
  custom: {
    ar: "5,500",
    fr: "5,500",
    en: "$550"
  }
};

const CONTACT_CONFIG = {
  whatsapp: "212631368295",
  instagram: "https://www.instagram.com/sahli_reda_/",
  email: "coodenow@gmail.com"
};

const TRANSLATIONS = {
  /* ======================================================================
     ARABIC (AR) — Default, RTL, SEO Keywords from Google Search Console
     ====================================================================== */
  ar: {
    nav: {
      packages: "العروض",
      marketing: "التصوير والتسويق",
      projects: "المشاريع (24+)",
      why: "لماذا Custom؟",
      process: "كيف نعمل",
      faq: "الأسئلة",
      contact: "تواصل معنا",
      cta: "ابدأ على واتساب"
    },
    hero: {
      urgency: "متاح الآن • مكانان فقط متبقيان هذا الشهر للمشاريع المخصصة",
      title: 'حوّل زوار إنستغرام إلى <span class="text-gradient">عملاء حقيقيين</span> بمواقع ومتاجر سريعة ومخصصة',
      typingPrefix: "متخصصون في:",
      typingWords: [
        "إنشاء متاجر إلكترونية (E-Commerce)",
        "صفحات هبوط لزيادة المبيعات",
        "أنظمة تسيير الشركات (Système de Gestion)",
        "تصميم مواقع برمجة مخصصة",
        "تصوير المنتجات والتسويق للبراند"
      ],
      subtitle: 'مطوّر براند <a href="https://rikedam.store" target="_blank" rel="noopener noreferrer" class="gold-link">RIKEDAM (rikedam.store)</a>. نساعد أصحاب المتاجر، الشركات الناشئة وأصحاب المنتجات على إطلاق مواقع سريعة، أنظمة تسيير ذكية، وصور منتجات احترافية ترفع المبيعات.',
      ctaPrimary: "احصل على عرض سعر مجاني عبر واتساب",
      ctaSecondary: "استكشف +24 مشروعاً",
      stat1: "مشروع منجز",
      stat2: "تركيز السرعة",
      stat3: "ملائم للهاتف",
      mockLabel: "أداء المتجر والنظام",
      badgeMaTitle: "100% مغربي",
      badgeMaSub: "جودة مضمونة",
      badgePhotoTitle: "تصوير احترافي",
      badgePhotoSub: "للمنتجات والبراند"
    },
    pills: {
      custom: "برمجة مخصصة",
      landing: "صفحات هبوط",
      ecom: "متاجر إلكترونية",
      system: "أنظمة تسيير",
      photo: "تصوير منتجات"
    },
    packages: {
      eyebrow: "باقات مصممة لزيادة مبيعاتك",
      title: 'اختر الحل الأنسب <span class="text-gradient">لمشروعك</span>',
      subtitle: "سواء كنت تطلق منتجاً واحداً عبر الإعلانات أو تبني متجراً إلكترونياً ونظام تسيير متكامل لشركتك.",
      startingFrom: "ابتداءً من",
      landing: {
        badge: "⚡ إطلاق سريع • الأفضل لإنستغرام والإعلانات",
        name: "صفحة هبوط (Landing Page)",
        desc: "مثالية لعرض علامتك التجارية أو خدمتك أو منتج واحد وتحويل نقرات إنستغرام مباشرة إلى طلبات عبر واتساب.",
        f1: "تصميم صفحة واحدة احترافية عالية التحويل",
        f2: "سرعة تحميل فائقة (كود نقي بدون ثقل)",
        f3: "متوافقة 100% مع الهواتف وزوار إنستغرام",
        f4: "أزرار تواصل مباشرة (واتساب، إنستغرام، إيميل)",
        f5: "أنيميشن ناعمة + خيار الوضع الليلي/النهاري",
        bonus: "هدية مجانية: SEO أساسي + إعداد الإطلاق المجاني",
        cta: "أطلق صفحة الهبوط الآن"
      },
      wp: {
        badge: "خيار جيد وموثوق • إدارة سهلة",
        name: "موقع تعريفي (Site Vitrine / WordPress)",
        desc: "خيار جيد ومتاح لمن يفضّل WordPress لإدارة المحتوى بسهولة ومرونة — متاح بكل احترافية مع سرعة جيدة وتصميم متجاوب.",
        f1: "موقع تعريفي احترافي حتى 6 صفحات (WordPress / CMS)",
        f2: "تصميم متجاوب مع الهاتف والكمبيوتر",
        f3: "لوحة تحكم قياسية لتعديل النصوص والصور",
        f4: "نماذج اتصال وربط واتساب + SEO أساسي",
        l1: "إدارة سهلة للمقالات والصفحات بدون خبرة برمجية",
        l2: "إضافات جاهزة (Plugins) ومرونة في إضافة الميزات",
        l3: "خيار عملي وممتاز للمواقع التعريفية والمدونات",
        cta: "اطلب موقع WordPress عبر واتساب"
      },
      custom: {
        badge: "👑 الأكثر طلباً • أقصى سرعة وقوة",
        name: "متجر E-Commerce / نظام تسيير مخصص",
        desc: "مبني للبراندات الطموحة، المتاجر الإلكترونية (مثل RIKEDAM)، والشركات التي تحتاج CRM، الفوترة وتسيير المخزون (Stock).",
        f1: "كود مخصص 100% — بدون قوالب ثقيلة أو إضافات",
        f2: "سرعة 99/100 على جوجل وحماية متقدمة",
        f3: "تصميم UI/UX فريد + الدفع عند الاستلام (COD)",
        f4: "إدارة الطلبات، المخزون (Stock)، CRM، الفوترة ولوحة تحكم",
        f5: "متعدد اللغات (RTL/LTR) + ملكية كاملة للكود المصدري",
        bonus: "مزايا VIP مجانية: تسريع الأداء + ربط المبيعات بواتساب + دعم أولوية لمدة 30 يوماً",
        cta: "ابنِ مشروعي المخصص الآن"
      }
    },
    comparison: {
      title: "مقارنة واضحة تساعدك تختار الحل الأنسب لمشروعك",
      subtitle: "كل خيار له نقاط قوته — صفحة الهبوط للسرعة، WordPress لإدارة المحتوى، والكود المخصص لأقصى أداء",
      feature: "الميزة",
      landing: "Landing Page",
      wp: "WordPress",
      custom: "Custom Code 👑",
      r1: "سرعة التحميل",
      r2: "تصميم فريد للبراند",
      r3: "الحماية والأمان",
      r4: "الإضافات وسهولة الإدارة",
      r5: "قابلية التوسع ونظام تسيير",
      r6: "ملكية كاملة للمشروع",
      fast: "فائقة",
      good: "جيدة",
      medium: "جيدة",
      cleanCode: "كود نقي وخفيف",
      easyPlugins: "إضافات جاهزة",
      limited: "قوالب قابلة للتخصيص",
      needsUpdates: "جيد مع تحديثات دورية",
      singlePage: "مركّزة للتحويل",
      unlimited: "غير محدودة",
      partial: "كاملة للمحتوى والملفات"
    },
    guarantee: {
      title: "عملية بدون مخاطرة: عاين ووافق على التصميم قبل الإطلاق النهائي",
      subtitle: "+ استشارة مجانية لمدة 15 دقيقة عبر واتساب لاختيار الحل الأنسب لميزانيتك وأهدافك.",
      cta: "احجز استشارتك المجانية"
    },
    marketing: {
      eyebrow: "خدمة مكملة لرفع المبيعات",
      title: 'عندك منتج وتحتاج <span class="text-gold">صور احترافية وتسويق</span> يبيع؟',
      subtitle: "الصورة الاحترافية هي أول ما يوقف العميل في إنستغرام والإعلانات. نقدم لك خدمة متكاملة: تصوير وإخراج بصري لمنتجاتك، تصاميم إعلانية جاهزة للحملات، ومحتوى يعزز ثقة البراند ديالك.",
      c1Title: "تصوير المنتجات (Packshot)",
      c1Desc: "ابتداءً من 30–50 DH للصورة • Pack 20 منتج: 800–1,500 DH • Pack 50 منتج: 1,800–3,500 DH.",
      c2Title: "تصوير بإخراج فني + إعلانات",
      c2Desc: "Mise en scène بـ 100–200 DH/صورة وكرياتيف إعلاني لإنستغرام وفيسبوك.",
      c3Title: "هوية بصرية متناسقة",
      c3Desc: "ألوان، خطوط وأسلوب موحد بين متجرك الإلكتروني وحسابات التواصل.",
      c4Title: "SEO وصيانة شهرية",
      c4Desc: "صيانة موقع تعريفي 200–400 DH/شهر • متجر 400–800 DH/شهر • SEO محلي.",
      cta: "اطلب باقة الصور والتسويق لمنتجك",
      v1Title: "إخراج بصري فاخر للمنتجات",
      v1Sub: "عطور • ملابس • إكسسوارات • تجميل",
      v2Title: "كرياتيف إعلاني يوقف التمرير",
      v3Title: "متجر + هوية + تسويق متكامل"
    },
    portfolio: {
      eyebrow: "24+ مشروع منجز",
      title: 'نماذج من <span class="text-gradient">أعمالنا</span>',
      subtitle: "تصفّح مشاريع متنوعة في المتاجر الإلكترونية، أنظمة التسيير، صفحات الهبوط وWordPress — بما في ذلك علامة rikedam.store.",
      filterAll: "الكل",
      filterCustom: "برمجة مخصصة",
      filterEcommerce: "متاجر إلكترونية",
      filterLanding: "صفحات هبوط",
      filterWordpress: "WordPress",
      loadMore: "عرض المزيد من المشاريع",
      showAll: "عرض الكل (23)",
      waCta: "اطلب مشروعك على واتساب",
      showing: "يتم عرض {shown} من أصل {total} مشروعاً"
    },
    modal: {
      techStack: "التقنيات المستخدمة",
      similarBtn: "أريد مشروعاً مشابهاً",
      demoBtn: "معاينة"
    },
    process: {
      eyebrow: "خطوات بسيطة وواضحة",
      title: 'كيف نحول فكرتك إلى <span class="text-gradient">مشروع ناجح</span>',
      subtitle: "من أول رسالة على واتساب إلى إطلاق الموقع واستقبال العملاء.",
      s1Title: "محادثة واتساب مجانية",
      s1Desc: "شاركنا فكرتك أو رابط صفحتك على إنستغرام في دقيقتين فقط.",
      s2Title: "الخطة والمعاينة",
      s2Desc: "نختار معك أنسب خيار (Landing Page، Custom Code أو WordPress) ونرسم هيكلة المشروع.",
      s3Title: "برمجة سريعة ونظيفة",
      s3Desc: "تطوير موجه للهاتف والسرعة مع إرسال معاينات دورية لتتأكد من كل تفصيل.",
      s4Title: "الإطلاق والدعم",
      s4Desc: "رفع الموقع على الدومين والاستضافة مع شرح كامل للاستخدام ودعم ما بعد الإطلاق.",
      waCta: "ابدأ الخطوة 01 الآن عبر واتساب"
    },
    builder: {
      eyebrow: "غير متأكد أي باقة تناسبك؟",
      title: 'كوّن طلبك في <span class="text-gradient">10 ثوانٍ</span>',
      subtitle: "اختر ما تحتاجه وسنجهز لك رسالة مرتبة لإرسالها مباشرة إلى Sahlireda على واتساب.",
      q1: "1. ماذا تحتاج؟",
      sLanding: "صفحة هبوط (Landing Page)",
      sCustom: "تطبيق / نظام تسيير مخصص",
      sStore: "متجر إلكتروني (E-Commerce)",
      sWp: "موقع WordPress",
      sPhoto: "تصوير منتجات وتسويق",
      q2: "2. ما هو هدفك الأساسي؟",
      gSales: "زيادة مبيعات إنستغرام",
      gBrand: "صورة احترافية للبراند",
      gSystem: "نظام تسيير ومميزات مخصصة",
      q3: "3. اسم مشروعك أو حساب إنستغرام (اختياري)",
      placeholder: "@my_brand / اسم المشروع",
      previewLabel: "معاينة الرسالة التي ستُرسل:",
      sendBtn: "أرسل التفاصيل إلى Sahlireda على واتساب",
      waDirectSub: "رد سريع • استشارة مجانية",
      waGeneral: "السلام عليكم Sahlireda، أريد الاستفسار عن تصميم موقع أو متجر إلكتروني لمشروعي.",
      waPackagePrefix: "السلام عليكم Sahlireda، أنا مهتم بباقة: ",
      waProjectPrefix: "السلام عليكم Sahlireda، أعجبني مشروع \"{title}\" وأريد مشروعاً مشابهاً لعملي.",
      waBuilderTemplate: "السلام عليكم Sahlireda 👋\nأحتاج إلى: {service}\nالهدف الأساسي: {goal}{note}"
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: 'إجابات واضحة <span class="text-gradient">قبل البدء</span>',
      q1: "الكود المخصص أم WordPress أم صفحة هبوط — أيهما أفضل لمشروعي؟",
      a1: "كل خيار ممتاز حسب هدفك: WordPress خيار جيد جداً لإدارة المحتوى والمدونات بسهولة، صفحة الهبوط (Landing Page) مثالية للانطلاق السريع والحملات الإعلانية، والكود المخصص (Custom Code) هو الأقوى للسرعة القصوى والأنظمة المخصصة.",
      q2: "كم يستغرق تصميم صفحة هبوط أو متجر إلكتروني؟",
      a2: "صفحة الهبوط الاحترافية تكون جاهزة عادة خلال 2 إلى 4 أيام عمل. أما المتاجر الإلكترونية ومواقع الشركات فتستغرق بين 7 إلى 14 يوماً، وأنظمة التسيير المخصصة حسب حجم الميزات المطلوبة مع جدول زمني واضح قبل البدء.",
      q3: "هل سيعمل الموقع بسلاسة لزوار إنستغرام عبر الهاتف؟",
      a3: "نعم 100%! كل مشاريعنا تُبنى بمنهجية Mobile-First خصيصاً لزوار إنستغرام وفيسبوك وتيك توك، مع أوقات تحميل سريعة وأزرار طلب واضحة تحوّل الزائر إلى عميل في ثوانٍ.",
      q4: "هل يمكنكم ربط الطلب عبر واتساب أو الدفع الإلكتروني أو تصوير المنتجات؟",
      a4: "بالتأكيد. ندمج الطلب المباشر عبر واتساب، الدفع عند الاستلام (COD)، بوابات الدفع الإلكتروني، لوحات تتبع الطلبات والمخزون، وكذلك باقة تصوير المنتجات والتصاميم الإعلانية لمن يحتاج هوية بصرية احترافية.",
      q5: "كيف نبدأ العمل معاً؟",
      a5: "اضغط على زر واتساب وأخبرنا باختصار عن مشروعك أو منتجك. سنرد عليك باستشارة مجانية وعرض واضح، وبعد الاتفاق نبدأ التصميم مع معاينة مستمرة حتى ترضى 100% قبل الإطلاق.",
      waCta: "لديك سؤال آخر؟ اسألني مباشرة على واتساب"
    },
    footer: {
      bio: "مطور ويب متخصص في إنشاء المواقع، المتاجر الإلكترونية، أنظمة تسيير الشركات وتصوير المنتجات للتسويق. مطوّر براند rikedam.store.",
      copy: "© 2026 Sahli Reda. جميع الحقوق محفوظة."
    },
    floatingWa: "تواصل مع Sahlireda"
  },

  /* ======================================================================
     FRENCH (FR) — LTR, High-Intent Google Search Console Keywords
     ====================================================================== */
  fr: {
    nav: {
      packages: "Offres",
      marketing: "Photo & Marketing",
      projects: "Projets (24+)",
      why: "Pourquoi Custom ?",
      process: "Processus",
      faq: "FAQ",
      contact: "Contact",
      cta: "Démarrer sur WhatsApp"
    },
    hero: {
      urgency: "Disponible • Seulement 2 places restantes ce mois-ci pour les projets sur mesure",
      title: 'Transformez vos visiteurs Instagram en <span class="text-gradient">clients payants</span> avec un site rapide &amp; sur mesure',
      typingPrefix: "Spécialités :",
      typingWords: [
        "Création de boutiques en ligne E-Commerce",
        "Landing Pages à haute conversion",
        "Systèmes de gestion sur mesure (PME)",
        "Développement web 100% Custom Code",
        "Shooting photo produit & Branding"
      ],
      subtitle: 'Développeur de la marque <a href="https://rikedam.store" target="_blank" rel="noopener noreferrer" class="gold-link">RIKEDAM (rikedam.store)</a>. J\'accompagne les e-commerçants, startups et créateurs de marques avec des sites ultra-rapides, des systèmes de gestion intelligents et des visuels produit professionnels.',
      ctaPrimary: "Devis gratuit sur WhatsApp",
      ctaSecondary: "Voir les 24+ projets",
      stat1: "Projets livrés",
      stat2: "Score vitesse",
      stat3: "Mobile-First",
      mockLabel: "Performance Boutique & Système",
      badgeMaTitle: "100% Marocain",
      badgeMaSub: "Qualité garantie",
      badgePhotoTitle: "Shooting Pro",
      badgePhotoSub: "Produits & Branding"
    },
    pills: {
      custom: "Code Sur Mesure",
      landing: "Landing Pages",
      ecom: "Boutique E-Commerce",
      system: "Système de Gestion",
      photo: "Photo Produit"
    },
    packages: {
      eyebrow: "Offres conçues pour convertir",
      title: 'Choisissez la formule idéale <span class="text-gradient">pour votre projet</span>',
      subtitle: "Que vous lanciez un produit unique via les pubs ou une boutique e-commerce avec système de gestion complet.",
      startingFrom: "À partir de",
      landing: {
        badge: "⚡ LANCEMENT RAPIDE • IDÉAL INSTAGRAM & ADS",
        name: "Landing Page (Page de vente)",
        desc: "Idéale pour présenter votre marque, service ou produit unique et convertir vos clics Instagram directement en commandes WhatsApp.",
        f1: "Design single-page UX/UI orienté conversion",
        f2: "Vitesse de chargement ultra-rapide (code propre)",
        f3: "100% Mobile-First pour le trafic Instagram & Ads",
        f4: "Boutons directs WhatsApp, Instagram & Email",
        f5: "Animations fluides + Mode Sombre / Clair",
        bonus: "Bonus OFFERT : SEO de base + Mise en ligne gratuite",
        cta: "Lancer ma Landing Page"
      },
      wp: {
        badge: "BONNE OPTION • GESTION FACILE",
        name: "Site Vitrine / WordPress",
        desc: "Une très bonne option si vous préférez WordPress pour gérer votre contenu facilement — livré avec un design soigné, responsive et une bonne vitesse.",
        f1: "Site vitrine jusqu'à 6 pages (WordPress / CMS)",
        f2: "Design responsive mobile & desktop",
        f3: "Tableau de bord d'administration standard",
        f4: "Formulaires, WhatsApp & SEO de base",
        l1: "Gestion simple des pages et articles sans coder",
        l2: "Plugins prêts à l'emploi pour faire évoluer le site",
        l3: "Idéal pour les sites vitrines, blogs et PME",
        cta: "Demander WordPress sur WhatsApp"
      },
      custom: {
        badge: "👑 LA PLUS POPULAIRE • VITESSE & PUISSANCE MAX",
        name: "E-Commerce / Système de gestion (CRM)",
        desc: "Codé pour les marques ambitieuses, boutiques en ligne (ex: RIKEDAM) et PME : CRM, facturation et gestion de stock.",
        f1: "100% Custom Code — zéro thème lourd ni plugin inutile",
        f2: "Vitesse 99/100 Google & sécurité renforcée",
        f3: "Design UI/UX unique + Paiement à la livraison (COD)",
        f4: "Gestion commandes, stock, CRM, facturation & dashboard",
        f5: "Multilingue & RTL prêt + propriété totale du code source",
        bonus: "Bonus VIP OFFERTS : Optimisation vitesse + Intégration ventes WhatsApp + Support prioritaire 30j",
        cta: "Créer mon projet sur mesure"
      }
    },
    comparison: {
      title: "Un comparatif clair pour choisir la meilleure solution",
      subtitle: "Chaque option a ses forces — Landing Page pour la rapidité, WordPress pour la gestion, Custom Code pour la performance",
      feature: "Critère",
      landing: "Landing Page",
      wp: "WordPress",
      custom: "Custom Code 👑",
      r1: "Vitesse de chargement",
      r2: "Design unique de marque",
      r3: "Sécurité & fiabilité",
      r4: "Plugins & simplicité",
      r5: "Évolutivité & gestion",
      r6: "Propriété du projet",
      fast: "Ultra-rapide",
      good: "Bonne",
      medium: "Bonne",
      cleanCode: "Code pur et léger",
      easyPlugins: "Plugins prêts",
      limited: "Thèmes personnalisables",
      needsUpdates: "Bon avec mises à jour",
      singlePage: "Ciblée conversion",
      unlimited: "Illimitée",
      partial: "Contenu & fichiers complets"
    },
    guarantee: {
      title: "Processus zéro risque : visualisez et validez votre design avant le lancement final",
      subtitle: "+ Consultation WhatsApp gratuite de 15 minutes pour choisir la meilleure stratégie.",
      cta: "Réserver ma consultation"
    },
    marketing: {
      eyebrow: "Service complémentaire pour vendre plus",
      title: 'Vous avez un produit et besoin de <span class="text-gold">photos pro &amp; marketing</span> ?',
      subtitle: "Le visuel est le premier élément qui arrête le scroll sur Instagram. Nous proposons le shooting photo produit, les créatives publicitaires Ads et une identité visuelle cohérente avec votre boutique.",
      c1Title: "Packshot produit",
      c1Desc: "Dès 30–50 DH/photo • Pack 20 produits : 800–1 500 DH • Pack 50 produits : 1 800–3 500 DH.",
      c2Title: "Mise en scène & Ads",
      c2Desc: "Shooting avec mise en scène (100–200 DH/photo) et créatives Instagram / Facebook.",
      c3Title: "Identité visuelle cohérente",
      c3Desc: "Couleurs, typographies et style alignés entre votre site et vos réseaux.",
      c4Title: "Maintenance & SEO local",
      c4Desc: "Site vitrine 200–400 DH/mois • E-commerce 400–800 DH/mois • SEO local.",
      cta: "Demander le pack Photo & Marketing",
      v1Title: "Direction artistique produit premium",
      v1Sub: "Parfums • Mode • Accessoires • Cosmétique",
      v2Title: "Créatives Ads qui stoppent le scroll",
      v3Title: "Boutique + Branding + Marketing"
    },
    portfolio: {
      eyebrow: "24+ Projets réalisés",
      title: 'Découvrez mes <span class="text-gradient">réalisations</span>',
      subtitle: "Boutiques e-commerce, systèmes de gestion, landing pages et sites WordPress — incluant rikedam.store.",
      filterAll: "Tous",
      filterCustom: "Custom Code",
      filterEcommerce: "E-Commerce",
      filterLanding: "Landing Pages",
      filterWordpress: "WordPress",
      loadMore: "Charger plus de projets",
      showAll: "Tout afficher (23)",
      waCta: "Discuter de mon projet sur WhatsApp",
      showing: "Affichage de {shown} sur {total} projets"
    },
    modal: {
      techStack: "Technologies utilisées",
      similarBtn: "Je veux un projet similaire",
      demoBtn: "Aperçu"
    },
    process: {
      eyebrow: "Processus simple en 4 étapes",
      title: 'De votre idée à un <span class="text-gradient">site qui vend</span>',
      subtitle: "Clair, rapide et sans stress du premier message à la mise en ligne.",
      s1Title: "Discussion WhatsApp gratuite",
      s1Desc: "Partagez votre idée ou votre compte Instagram en 2 minutes.",
      s2Title: "Stratégie & Aperçu",
      s2Desc: "On choisit la meilleure option (Landing Page, Custom Code ou WordPress) et la structure.",
      s3Title: "Développement rapide & propre",
      s3Desc: "Code mobile-first avec aperçus réguliers pour valider chaque détail.",
      s4Title: "Lancement & Suivi",
      s4Desc: "Déploiement sur votre domaine avec accompagnement et support.",
      waCta: "Démarrer l'étape 01 sur WhatsApp"
    },
    builder: {
      eyebrow: "Pas sûr de votre choix ?",
      title: 'Créez votre brief en <span class="text-gradient">10 secondes</span>',
      subtitle: "Sélectionnez vos besoins et envoyez un message structuré directement à Sahlireda sur WhatsApp.",
      q1: "1. De quoi avez-vous besoin ?",
      sLanding: "Landing Page",
      sCustom: "App / Système de gestion sur mesure",
      sStore: "Boutique E-Commerce",
      sWp: "Site WordPress",
      sPhoto: "Shooting produit & Marketing",
      q2: "2. Votre objectif principal ?",
      gSales: "Plus de ventes Instagram",
      gBrand: "Image de marque professionnelle",
      gSystem: "Système de gestion & fonctions custom",
      q3: "3. Nom de votre marque ou @instagram (optionnel)",
      placeholder: "@ma_marque / Nom du projet",
      previewLabel: "Aperçu du message WhatsApp :",
      sendBtn: "Envoyer mon brief à Sahlireda sur WhatsApp",
      waDirectSub: "Réponse rapide • Devis gratuit",
      waGeneral: "Bonjour Sahlireda, je souhaite un devis pour la création de mon site web ou boutique en ligne.",
      waPackagePrefix: "Bonjour Sahlireda, je suis intéressé par l'offre : ",
      waProjectPrefix: "Bonjour Sahlireda, j'aime beaucoup le projet \"{title}\" et je souhaite un projet similaire.",
      waBuilderTemplate: "Bonjour Sahlireda 👋\nBesoin : {service}\nObjectif principal : {goal}{note}"
    },
    faq: {
      eyebrow: "Questions fréquentes",
      title: 'Des réponses claires <span class="text-gradient">avant de démarrer</span>',
      q1: "Custom Code, WordPress ou Landing Page — que choisir ?",
      a1: "Les trois sont de très bonnes options selon votre objectif : WordPress est idéal pour gérer votre contenu facilement, la Landing Page est parfaite pour lancer vite et convertir vos pubs, et le Custom Code offre la vitesse et la liberté maximales.",
      q2: "En combien de temps livrez-vous une Landing Page ou un site ?",
      a2: "Une Landing Page est livrée en 2 à 4 jours ouvrés. Une boutique e-commerce ou un site vitrine prend 7 à 14 jours, et un système de gestion sur mesure selon le cahier des charges.",
      q3: "Mon site sera-t-il fluide pour les visiteurs venant d'Instagram sur mobile ?",
      a3: "Oui à 100% ! Chaque projet est conçu en Mobile-First avec une vitesse optimisée et des boutons d'action clairs pour convertir instantanément.",
      q4: "Pouvez-vous intégrer WhatsApp, paiement en ligne et shooting produit ?",
      a4: "Absolument : commandes WhatsApp, paiement à la livraison (COD), paiement par carte, dashboard de gestion, ainsi que le shooting photo produit et visuels Ads.",
      q5: "Comment démarrer ensemble ?",
      a5: "Cliquez sur le bouton WhatsApp et décrivez brièvement votre projet. Vous recevez une consultation gratuite et un devis clair avant tout engagement.",
      waCta: "Une autre question ? Écrivez-moi sur WhatsApp"
    },
    footer: {
      bio: "Développeur web spécialisé en création de sites, boutiques e-commerce, systèmes de gestion et photographie produit marketing. Développeur de rikedam.store.",
      copy: "© 2026 Sahli Reda. Tous droits réservés."
    },
    floatingWa: "Discuter avec Sahlireda"
  },

  /* ======================================================================
     ENGLISH (EN) — LTR
     ====================================================================== */
  en: {
    nav: {
      packages: "Packages",
      marketing: "Photo & Marketing",
      projects: "Projects (24+)",
      why: "Why Custom?",
      process: "Process",
      faq: "FAQ",
      contact: "Contact",
      cta: "Start on WhatsApp"
    },
    hero: {
      urgency: "Available • Only 2 Custom Project Slots Left This Month",
      title: 'Turn Visitors Into Clients With <span class="text-gradient">Fast, Custom-Built</span> Websites &amp; Apps.',
      typingPrefix: "Specialized in:",
      typingWords: [
        "Custom Code Apps & Systems",
        "High-Converting Landing Pages",
        "E-Commerce Brand Stores",
        "WordPress Solutions",
        "Product Photography & Branding"
      ],
      subtitle: 'Developer behind <a href="https://rikedam.store" target="_blank" rel="noopener noreferrer" class="gold-link">RIKEDAM (rikedam.store)</a>. Helping brands, startups, and product owners launch blazing-fast stores, management systems, and studio-grade visuals that sell.',
      ctaPrimary: "Get a Free Quote on WhatsApp",
      ctaSecondary: "Explore 24+ Projects",
      stat1: "Projects Built",
      stat2: "Speed Focus",
      stat3: "Mobile-First",
      mockLabel: "Store & System Performance",
      badgeMaTitle: "100% Quality",
      badgeMaSub: "Morocco & Global",
      badgePhotoTitle: "Pro Studio",
      badgePhotoSub: "Product Visuals"
    },
    pills: {
      custom: "Custom Code",
      landing: "Landing Pages",
      ecom: "E-Commerce Store",
      system: "Management System",
      photo: "Product Photos"
    },
    packages: {
      eyebrow: "Packages Built To Convert",
      title: 'Pick The Right Solution <span class="text-gradient">For Your Brand</span>',
      subtitle: "Whether you need a fast ad landing page or a full custom e-commerce store and business management system.",
      startingFrom: "Starting from",
      landing: {
        badge: "⚡ FAST LAUNCH • BEST FOR INSTAGRAM & ADS",
        name: "Landing Page (Showcase / View Page)",
        desc: "Ideal for showcasing your brand, service, or single product and turning Instagram clicks straight into WhatsApp leads/orders.",
        f1: "Single-page high-converting UI/UX design",
        f2: "Ultra-fast loading speed (Pure clean code)",
        f3: "100% Mobile-first layout for Instagram traffic",
        f4: "Direct WhatsApp, Instagram & Email lead buttons",
        f5: "Smooth scroll animations + Dark/Light option",
        bonus: "FREE Bonus: Basic SEO + Free Launch Setup",
        cta: "Launch My Landing Page"
      },
      wp: {
        badge: "SOLID OPTION • EASY MANAGEMENT",
        name: "Site Vitrine / WordPress Website",
        desc: "A great option if you want WordPress for easy content management — delivered with clean responsive design, good speed, and full setup.",
        f1: "Up to 6-page business website (WordPress / CMS)",
        f2: "Responsive mobile & desktop layout",
        f3: "Standard admin dashboard",
        f4: "Contact forms, WhatsApp & basic SEO",
        l1: "Easy page and blog editing without coding",
        l2: "Rich plugin ecosystem to add features easily",
        l3: "Great practical choice for showcase sites & blogs",
        cta: "Ask About WordPress on WhatsApp"
      },
      custom: {
        badge: "👑 MOST POPULAR • MAXIMUM SPEED & POWER",
        name: "Custom Code Website / Web App / Store",
        desc: "Built 100% from scratch for ambitious brands, e-commerce stores (like RIKEDAM), and custom management systems.",
        f1: "100% Custom Code — Zero bloated templates or plugins",
        f2: "Blazing 99/100 Google Speed & top-level security",
        f3: "Bespoke UI/UX design tailored uniquely to your brand",
        f4: "Custom E-Commerce checkout, Dashboards, APIs, or Web App features",
        f5: "Multi-language & RTL ready + Full source code ownership",
        bonus: "FREE VIP Bonuses Stacked: Free Speed Optimization + Free WhatsApp Sales Integration + Free 30-Day Priority Support",
        cta: "Build My Custom App"
      }
    },
    comparison: {
      title: "Clear Comparison To Pick The Best Option For You",
      subtitle: "Each option shines — Landing Page for fast launches, WordPress for easy CMS, Custom Code for max performance",
      feature: "Feature",
      landing: "Landing Page",
      wp: "WordPress",
      custom: "Custom Code 👑",
      r1: "Loading Speed",
      r2: "Unique Design",
      r3: "Security",
      r4: "Plugins & Ease of Use",
      r5: "Scalability & Systems",
      r6: "Full Project Ownership",
      fast: "Ultra-fast",
      good: "Good",
      medium: "Good",
      cleanCode: "Clean & lightweight",
      easyPlugins: "Ready-made plugins",
      limited: "Customizable themes",
      needsUpdates: "Good w/ updates",
      singlePage: "Conversion-focused",
      unlimited: "Unlimited",
      partial: "Full content & files"
    },
    guarantee: {
      title: "Zero-Risk Process: Preview & approve your design before final launch",
      subtitle: "+ Free 15-Minute WhatsApp Consultation to pick the best option for your goals.",
      cta: "Book Free Consultation"
    },
    marketing: {
      eyebrow: "Sales-Boosting Add-On",
      title: 'Need <span class="text-gold">Pro Product Photos &amp; Marketing</span> Visuals?',
      subtitle: "Great visuals stop the scroll on Instagram and ads. We deliver studio-style product photography, ad creatives, and cohesive brand visuals ready for your store.",
      c1Title: "Product Packshots",
      c1Desc: "From 30–50 DH/photo • 20-product pack: 800–1,500 DH • 50-product pack: 1,800–3,500 DH.",
      c2Title: "Staged Shoots & Ads",
      c2Desc: "Lifestyle staging (100–200 DH/photo) and high-CTR Instagram / Facebook ad creatives.",
      c3Title: "Cohesive Brand Identity",
      c3Desc: "Consistent colors, fonts, and visual tone across your store and socials.",
      c4Title: "Maintenance & Local SEO",
      c4Desc: "Showcase site 200–400 DH/mo • E-commerce 400–800 DH/mo • Local SEO.",
      cta: "Request Photo & Marketing Pack",
      v1Title: "Premium Product Art Direction",
      v1Sub: "Perfumes • Apparel • Accessories • Skincare",
      v2Title: "Scroll-Stopping Social Ads",
      v3Title: "Store + Identity + Marketing"
    },
    portfolio: {
      eyebrow: "24+ Completed Projects",
      title: 'Explore <span class="text-gradient">Featured Work</span>',
      subtitle: "Real-world stores, management systems, landing pages, and WordPress builds — featuring rikedam.store.",
      filterAll: "All",
      filterCustom: "Custom Code",
      filterEcommerce: "E-Commerce",
      filterLanding: "Landing Pages",
      filterWordpress: "WordPress",
      loadMore: "Load More Projects",
      showAll: "Show All 23",
      waCta: "Discuss My Project on WhatsApp",
      showing: "Showing {shown} of {total} projects"
    },
    modal: {
      techStack: "Tech Stack",
      similarBtn: "I Want a Similar Project",
      demoBtn: "Preview"
    },
    process: {
      eyebrow: "Simple 4-Step Process",
      title: 'From Idea To <span class="text-gradient">Live Revenue</span>',
      subtitle: "Fast, transparent, and built around your business goals.",
      s1Title: "Free WhatsApp Chat",
      s1Desc: "Share your goal or business idea in 2 minutes.",
      s2Title: "Strategy & Preview",
      s2Desc: "We pick the best option (Landing Page, Custom Code, or WordPress) and map your layout.",
      s3Title: "Fast Clean Build",
      s3Desc: "Mobile-first development with regular progress previews.",
      s4Title: "Launch & Handover",
      s4Desc: "Live deployment + full guidance and support.",
      waCta: "Start Step 01 on WhatsApp"
    },
    builder: {
      eyebrow: "Not Sure Which One?",
      title: 'Build Your Brief In <span class="text-gradient">10 Seconds</span>',
      subtitle: "Pick your needs below and we'll generate a ready-to-send WhatsApp message to Sahlireda.",
      q1: "1. What do you need?",
      sLanding: "Landing Page",
      sCustom: "Custom Code App / System",
      sStore: "Online Store",
      sWp: "WordPress Site",
      sPhoto: "Product Photos & Marketing",
      q2: "2. Main goal:",
      gSales: "More Instagram Sales",
      gBrand: "Professional Brand Image",
      gSystem: "Custom Features & Dashboard",
      q3: "3. Business name or Instagram @handle (optional)",
      placeholder: "@my_brand / Project name",
      previewLabel: "Message preview:",
      sendBtn: "Send Brief to Sahlireda on WhatsApp",
      waDirectSub: "Fast reply • Free quote",
      waGeneral: "Hi Sahlireda, I'd like a free quote for a website or online store for my business.",
      waPackagePrefix: "Hi Sahlireda, I'm interested in the package: ",
      waProjectPrefix: "Hi Sahlireda, I liked the \"{title}\" project and would love something similar.",
      waBuilderTemplate: "Hi Sahlireda 👋\nNeed: {service}\nMain Goal: {goal}{note}"
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: 'Clear Answers <span class="text-gradient">Before We Start</span>',
      q1: "Custom Code, WordPress, or Landing Page — which is best?",
      a1: "All three are great depending on your goal: WordPress is ideal for easy content editing and showcase sites, a Landing Page is best for fast ad launches, and Custom Code delivers top speed, security, and custom features.",
      q2: "How fast can you build my Landing Page or Website?",
      a2: "A Landing Page typically takes 2–4 business days. E-Commerce stores and business sites take 7–14 days, and custom management systems follow a clear milestone timeline.",
      q3: "Will my website work smoothly for customers clicking from Instagram on their phones?",
      a3: "Yes, 100%! Every project is built Mobile-First specifically for Instagram, Facebook, and TikTok traffic with blazing load speeds and direct WhatsApp ordering.",
      q4: "Can you integrate WhatsApp ordering, online payments, or product photography?",
      a4: "Yes. We integrate WhatsApp ordering, Cash on Delivery (COD), card payments, inventory dashboards, and studio product photography / ad visuals.",
      q5: "How do we start working together?",
      a5: "Tap any WhatsApp button and tell us briefly about your project. You'll get a free consultation and a clear plan before we start.",
      waCta: "Still have a question? Chat on WhatsApp"
    },
    footer: {
      bio: "Web developer specializing in custom websites, e-commerce stores, management systems, and product marketing visuals. Developer of rikedam.store.",
      copy: "© 2026 Sahli Reda. All rights reserved."
    },
    floatingWa: "Chat with Sahlireda"
  }
};
