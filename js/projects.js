/* ==========================================================================
   Sahlireda </> — 24 Complete Portfolio Projects (Multilingual AR / FR / EN)
   Categories:
     - custom (8 projects)
     - ecommerce (6 projects — featuring rikedam.store!)
     - landing (6 projects)
     - wordpress (4 projects)

   TIP: To use real screenshots later, paste the image path into `image: ""`
   (e.g. image: "assets/rikedam.png"). When empty, a sleek CSS device mockup
   with tailored gradient artwork is rendered automatically.
   ========================================================================== */

const PROJECTS = [
  /* ===================== FLAGSHIP REAL PROJECTS (7) ===================== */
  {
    id: 1,
    category: "ecommerce",
    icon: "bi-bag-heart-fill",
    gradient: "linear-gradient(135deg, #0F172A 0%, #0E7490 55%, #E6C068 100%)",
    image: "assets/projects/rikedam-store.jpg",
    result: "Live • rikedam.store",
    demoUrl: "https://rikedam.store",
    tech: ["HTML5", "CSS3", "JavaScript", "WhatsApp Checkout", "SEO"],
    title: {
      ar: "متجر RIKEDAM الإلكتروني (rikedam.store)",
      fr: "Boutique E-Commerce RIKEDAM (rikedam.store)",
      en: "RIKEDAM E-Commerce Store (rikedam.store)"
    },
    desc: {
      ar: "علامة تجارية متكاملة بتجربة تسوق سريعة جداً، تصميم فاخر وهوية بصرية قوية ترفع المبيعات من إنستغرام.",
      fr: "Boutique officielle développée de zéro avec expérience mobile ultra-rapide et tunnel de vente optimisé Instagram.",
      en: "Flagship online store built with blazing mobile speed, sleek brand identity, and Instagram-ready checkout."
    },
    challenge: {
      ar: "بناء متجر احترافي يجمع بين السرعة الفائقة على الهاتف، عرض المنتجات بصورة جذابة، وطلب سهل وسريع يزيد معدل التحويل.",
      fr: "Créer une boutique rapide sur mobile mettant en valeur les produits avec un parcours d'achat fluide et rassurant.",
      en: "Building a fast mobile-first storefront with crisp product presentation and frictionless ordering to maximize conversions."
    }
  },
  {
    id: 2,
    category: "custom",
    icon: "bi-truck",
    gradient: "linear-gradient(135deg, #064E3B 0%, #059669 55%, #06B6D4 100%)",
    image: "",
    result: "Live • PFE 2026",
    demoUrl: "https://excelclearance.com/",
    tech: ["React 19", "TailwindCSS", "Node.js", "Express.js", "PostgreSQL", "JWT / RBAC"],
    title: {
      ar: "Excel Clearance Express — تطبيق اللوجستيك والفوترة الجمركية",
      fr: "Excel Clearance Express — Stage PFE",
      en: "Excel Clearance Express — Logistics & Customs App"
    },
    desc: {
      ar: "تطوير شامل لتطبيق ويب لتسيير اللوجستيك والفوترة الجمركية بالدار البيضاء مع API REST (40 endpoint)، حماية JWT/Bcrypt ولوحة إحصائيات.",
      fr: "Application web de gestion logistique et de facturation douanière à Casablanca : API REST (40 endpoints), JWT/Bcrypt, RBAC et dashboard analytique.",
      en: "End-to-end logistics and customs invoicing web app in Casablanca with a 40-endpoint REST API, JWT/Bcrypt RBAC security, and analytics dashboard."
    },
    challenge: {
      ar: "تصميم وتطوير نظام متكامل لحساب الضرائب في الوقت الفعلي وإدارة الصلاحيات حسب الدور (RBAC) مع لوحة تحكم إحصائية سريعة وموثوقة.",
      fr: "Concevoir de bout en bout un système métier sécurisé avec calcul des taxes en temps réel, contrôle d'accès par rôle (RBAC) et suivi statistique.",
      en: "Engineering a secure, full-stack business platform featuring real-time tax calculations, role-based access control (RBAC), and live reporting."
    }
  },
  {
    id: 3,
    category: "custom",
    icon: "bi-globe2",
    gradient: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 55%, #38BDF8 100%)",
    image: "",
    result: "umi-mun.online",
    demoUrl: "https://github.com/Reda-sahli/umi-mun",
    tech: ["Next.js", "React", "Multilingual", "GitHub"],
    title: {
      ar: "موقع UMI MUN الرسمي (Model United Nations)",
      fr: "UMI MUN (Model United Nations)",
      en: "UMI MUN (Model United Nations)"
    },
    desc: {
      ar: "تصميم وبرمجة الموقع الرسمي لـ UMI MUN (umi-mun.online) مع إنتاج فيديوهات تكوينية متعددة اللغات (الفرنسية، الإنجليزية والعربية).",
      fr: "Création du site web officiel du UMI MUN (umi-mun.online), vidéos de formation multilingues (FR, EN, AR) et participation à la simulation diplomatique.",
      en: "Built the official UMI MUN website (umi-mun.online), produced multilingual training videos (FR, EN, AR), and participated in the diplomatic simulation."
    },
    challenge: {
      ar: "بناء منصة رسمية حديثة متعددة اللغات تسهل وصول المشاركين إلى محتوى التكوين ومعلومات المحاكاة الدبلوماسية.",
      fr: "Offrir une plateforme officielle rapide et multilingue centralisant l'événement et les ressources de formation des délégués.",
      en: "Delivering a fast, multilingual official event website and delegate training hub."
    }
  },
  {
    id: 5,
    category: "custom",
    icon: "bi-controller",
    gradient: "linear-gradient(135deg, #3B0764 0%, #9333EA 55%, #EC4899 100%)",
    image: "",
    result: "UNESCO Maghreb",
    demoUrl: "https://wa.me/212631368295",
    tech: ["UNESCO Maghreb", "Jeux Éducatifs", "UI/UX", "Bouznika"],
    title: {
      ar: "Gameathon FactiCITY 2025 (يونسكو المغرب العربي)",
      fr: "Gameathon FactiCITY 2025",
      en: "Gameathon FactiCITY 2025 (UNESCO)"
    },
    desc: {
      ar: "تصميم جماعي لألعاب رقمية تعليمية للتوعية ضد التضليل الإعلامي وتعزيز التفكير النقدي تحت إشراف وزارة الشباب واليونسكو.",
      fr: "Conception en équipe de jeux numériques éducatifs contre la désinformation et pour l'esprit critique (Ministère de la Jeunesse & UNESCO Maghreb).",
      en: "Team-built educational digital games promoting critical thinking and media literacy under the Ministry of Youth and UNESCO Maghreb."
    },
    challenge: {
      ar: "تحويل مفاهيم التفكير النقدي ومكافحة الأخبار الزائفة إلى تجربة لعب تفاعلية وجذابة في وقت قياسي.",
      fr: "Transformer la sensibilisation à la désinformation en un jeu éducatif captivant et accessible.",
      en: "Turning misinformation awareness into an engaging, accessible educational game experience."
    }
  },
  {
    id: 6,
    category: "landing",
    icon: "bi-box-seam-fill",
    gradient: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 55%, #EC4899 100%)",
    image: "assets/projects/club-ivr-fhemtech.svg",
    result: "3D & Branding",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Animation 3D", "Blender", "Logo FHEMTECH", "Branding"],
    title: {
      ar: "نادي IVR — تصميم هوية FHEMTECH وفيديو ثلاثي الأبعاد",
      fr: "Club IVR — Designer & Organisateur (FHEMTECH 3D)",
      en: "Club IVR — FHEMTECH Branding & 3D"
    },
    desc: {
      ar: "المساهمة في تنظيم فعاليات تقنية وورشات برمجة، تصميم الشعار والهوية البصرية الرسمية لـ FHEMTECH وإنتاج فيديو ثلاثي الأبعاد.",
      fr: "Co-création d'événements Tech et d'ateliers de code, charte graphique et logo officiel FHEMTECH (robotique, IA, web) et vidéo animée en 3D.",
      en: "Co-organized tech events and coding workshops, designed the official FHEMTECH logo/brand identity (robotics, AI, web), and created a 3D animated video."
    },
    challenge: {
      ar: "إبراز هوية تقنية عصرية تجمع بين الروبوتيك، الذكاء الاصطناعي والويب مع إنتاج محتوى ثلاثي الأبعاد جذاب.",
      fr: "Créer une identité visuelle forte et une animation 3D dynamique reflétant la robotique, l'IA et le web.",
      en: "Crafting a bold visual identity and 3D motion piece capturing robotics, AI, and web innovation."
    }
  },
  {
    id: 7,
    category: "landing",
    icon: "bi-award-fill",
    gradient: "linear-gradient(135deg, #713F12 0%, #CA8A04 55%, #FACC15 100%)",
    image: "assets/projects/smartalim-siam.svg",
    result: "Prix du Design",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Prix du Design", "SIAM 2025", "Smartalim", "AgriTech"],
    title: {
      ar: "جائزة التصميم ومنصة Smartalim (SIAM 2025)",
      fr: "Prix du Design & Plateforme Smartalim (SIAM 2025)",
      en: "Design Award & Smartalim Platform (SIAM 2025)"
    },
    desc: {
      ar: "الفائز بجائزة التصميم في مسابقة «UMI Out Of The Box» وممثل المنصة الرقمية الفلاحية Smartalim في رواق جامعة مولاي إسماعيل بمعرض SIAM 2025.",
      fr: "Lauréat du Prix du Design au concours « UMI Out Of The Box » et représentant de la plateforme agricole Smartalim au stand de l'UMI (SIAM 2025).",
      en: "Winner of the Design Award at 'UMI Out Of The Box' and representative of the Smartalim digital agriculture platform at the UMI stand (SIAM 2025)."
    },
    challenge: {
      ar: "تقديم رؤية بصرية مبتكرة ومتميزة في المسابقة الجامعية وتمثيل حل رقمي فلاحي أمام زوار المعرض الدولي.",
      fr: "Se démarquer par une direction artistique originale et valoriser une solution agricole numérique au SIAM.",
      en: "Standing out with original visual direction while showcasing a digital agriculture platform at SIAM 2025."
    }
  },

  /* ===================== E-COMMERCE (5 more) ===================== */
  {
    id: 8,
    category: "ecommerce",
    icon: "bi-stars",
    gradient: "linear-gradient(135deg, #312E81 0%, #6366F1 55%, #06B6D4 100%)",
    image: "assets/projects/streetwear-store.jpg",
    result: "+3.1x Conversions",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Custom UI", "Bootstrap 5", "COD Checkout", "Analytics"],
    title: {
      ar: "متجر هوديز وستريت وير فاخر",
      fr: "Boutique Streetwear & Hoodies Luxe",
      en: "Luxury Streetwear Hoodie Store"
    },
    desc: {
      ar: "متجر ملابس عصرية بمقاسات تفاعلية، صور عالية الجودة وربط فوري بالطلب عبر واتساب.",
      fr: "E-commerce mode urbaine avec sélecteur de tailles interactif, galerie haute qualité et commande WhatsApp.",
      en: "Modern apparel store with interactive size selector, sharp lookbook gallery, and instant WhatsApp checkout."
    },
    challenge: {
      ar: "تحويل زوار حملات إنستغرام إلى طلبات مؤكدة في أقل من 30 ثانية عبر الهاتف.",
      fr: "Convertir le trafic Instagram Ads en commandes confirmées en moins de 30 secondes sur mobile.",
      en: "Turning Instagram ad clicks into confirmed mobile orders in under 30 seconds."
    }
  },
  {
    id: 9,
    category: "ecommerce",
    icon: "bi-gem",
    gradient: "linear-gradient(135deg, #78350F 0%, #B45309 55%, #E6C068 100%)",
    image: "assets/projects/copperware-store.jpg",
    result: "99/100 Speed",
    demoUrl: "https://wa.me/212631368295",
    tech: ["HTML5", "Vanilla JS", "Multi-Currency", "SEO"],
    title: {
      ar: "متجر الصناعة التقليدية النحاسية المغربية",
      fr: "Boutique Artisanat Marocain en Cuivre",
      en: "Moroccan Artisan Copperware Store"
    },
    desc: {
      ar: "واجهة فاخرة تبرز تفاصيل النحاس المغربي الأصيل للعملاء داخل المغرب وخارجه بالفرنسية والعربية.",
      fr: "Vitrine e-commerce raffinée valorisant l'artisanat marocain avec navigation bilingue et expédition internationale.",
      en: "Luxury D2C showcase highlighting handcrafted Moroccan copperware with multilingual browsing."
    },
    challenge: {
      ar: "إظهار جودة التفاصيل اليدوية دون إبطاء تحميل الصور على الهواتف المتوسطة.",
      fr: "Sublimer les détails artisanaux tout en gardant un temps de chargement instantané sur mobile.",
      en: "Showcasing fine artisan craftsmanship while keeping image load times blazingly fast."
    }
  },
  {
    id: 10,
    category: "ecommerce",
    icon: "bi-droplet-fill",
    gradient: "linear-gradient(135deg, #831843 0%, #DB2777 55%, #F472B6 100%)",
    image: "assets/projects/skincare-store.jpg",
    result: "+42% AOV",
    demoUrl: "https://wa.me/212631368295",
    tech: ["E-Commerce UI", "Bundle Packs", "WhatsApp API", "Meta Pixel"],
    title: {
      ar: "متجر مستحضرات التجميل والعناية بالبشرة",
      fr: "Boutique Beauté & Skincare D2C",
      en: "Beauty & Skincare D2C Store"
    },
    desc: {
      ar: "متجر D2C مع باقات مجمعة ذكية (Bundles) وتقييمات عملاء لرفع قيمة السلة.",
      fr: "Boutique cosmétique avec packs promotionnels (bundles) et avis clients pour augmenter le panier moyen.",
      en: "Direct-to-consumer skincare shop featuring smart bundle offers and trust badges to boost average order value."
    },
    challenge: {
      ar: "رفع قيمة الطلب الواحد عبر عروض مترابطة سهلة الاختيار قبل إتمام الشراء.",
      fr: "Augmenter le panier moyen grâce à des offres complémentaires fluides avant validation.",
      en: "Increasing average order value with clean one-tap upsell bundles prior to checkout."
    }
  },
  {
    id: 11,
    category: "ecommerce",
    icon: "bi-headphones",
    gradient: "linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #22D3EE 100%)",
    image: "assets/projects/tech-store.jpg",
    result: "Mobile-First",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Fast Filter", "Cart Drawer", "Bootstrap 5", "COD"],
    title: {
      ar: "متجر إكسسوارات الهواتف والمنتجات التقنية",
      fr: "Boutique Gadgets Tech & Accessoires",
      en: "Tech Gadgets & Accessories Shop"
    },
    desc: {
      ar: "فلترة سريعة حسب النوع والسعر مع سلة جانبية فورية تمنع مغادرة العميل.",
      fr: "Filtrage instantané par catégorie et prix avec panier latéral dynamique pour réduire l'abandon.",
      en: "Fast filtering by category and price with a slide-over cart drawer to reduce checkout drop-off."
    },
    challenge: {
      ar: "تنظيم أكثر من 120 منتجاً تقنياً بطريقة بسيطة وواضحة للمتصفح عبر الهاتف.",
      fr: "Structurer plus de 120 références tech dans une interface mobile ultra-lisible.",
      en: "Organizing 120+ tech SKUs into an effortless mobile shopping experience."
    }
  },
  {
    id: 12,
    category: "ecommerce",
    icon: "bi-flower1",
    gradient: "linear-gradient(135deg, #4C1D95 0%, #7C3AED 50%, #D97706 100%)",
    image: "assets/projects/perfume-store.jpg",
    result: "+2.6x Leads",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Brand Visuals", "Custom Store", "RTL/LTR", "Schema SEO"],
    title: {
      ar: "متجر العطور الفاخرة (Perfume Boutique)",
      fr: "Boutique de Parfums de Niche",
      en: "Perfume Boutique Online Store"
    },
    desc: {
      ar: "تصميم أنيق يعكس فخامة العطور مع بطاقات لمكونات الرائحة وطلب سريع بالواتساب.",
      fr: "Expérience olfactive digitale avec pyramide des notes et commande express sur WhatsApp.",
      en: "Refined fragrance boutique featuring scent note pyramids and one-click WhatsApp ordering."
    },
    challenge: {
      ar: "نقل إحساس الفخامة والثقة عبر الشاشة لإقناع العميل بالشراء لأول مرة.",
      fr: "Transmettre l'élégance du produit en ligne pour rassurer les nouveaux acheteurs.",
      en: "Conveying luxury and trust digitally to convert first-time fragrance buyers."
    }
  },

  /* ===================== CUSTOM CODE & MANAGEMENT SYSTEMS (4 more) ===================== */
  {
    id: 13,
    category: "custom",
    icon: "bi-kanban-fill",
    gradient: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 55%, #06B6D4 100%)",
    image: "",
    result: "Real-Time Sync",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Web App", "Role Auth", "Notifications", "Charts"],
    title: {
      ar: "تطبيق ويب لإدارة طلبات الستريت وير المخصصة",
      fr: "Web App Commandes Streetwear Sur Mesure",
      en: "Streetwear Custom Order Web App"
    },
    desc: {
      ar: "منصة تتيح للعملاء تخصيص التصميم والمقاس مع لوحة متابعة مباشرة لحالة الطلب.",
      fr: "Application de personnalisation vêtements avec suivi en temps réel du statut de production.",
      en: "Custom apparel ordering portal with live production status tracking and team dashboard."
    },
    challenge: {
      ar: "تنظيم الطلبات الخاصة من إنستغرام في لوحة واحدة واضحة لفريق العمل.",
      fr: "Centraliser les commandes personnalisées issues d'Instagram dans un dashboard unique.",
      en: "Centralizing scattered Instagram DM orders into one clear production pipeline."
    }
  },
  {
    id: 14,
    category: "custom",
    icon: "bi-calendar2-check-fill",
    gradient: "linear-gradient(135deg, #134E4A 0%, #0D9488 55%, #10B981 100%)",
    image: "",
    result: "99/100 Speed",
    demoUrl: "https://wa.me/212631368295",
    tech: ["SaaS UI", "Booking Logic", "WhatsApp Alerts", "Admin Panel"],
    title: {
      ar: "لوحة SaaS للحجوزات الفورية وتنظيم المواعيد",
      fr: "Dashboard SaaS de Réservation en Temps Réel",
      en: "Real-Time Booking SaaS Dashboard"
    },
    desc: {
      ar: "نظام حجوزات ذكي يمنع تضارب المواعيد ويرسل تأكيدات فورية للعملاء.",
      fr: "Outil de prise de rendez-vous sans conflit avec rappels automatiques clients.",
      en: "Conflict-free scheduling dashboard with instant client booking confirmations."
    },
    challenge: {
      ar: "تبسيط جدولة المواعيد للعيادات والمراكز دون مكالمات هاتفية متكررة.",
      fr: "Automatiser la gestion des créneaux pour réduire les appels répétitifs.",
      en: "Automating appointment slots to cut down repetitive manual phone scheduling."
    }
  },
  {
    id: 15,
    category: "custom",
    icon: "bi-qr-code-scan",
    gradient: "linear-gradient(135deg, #7C2D12 0%, #EA580C 55%, #F59E0B 100%)",
    image: "",
    result: "+40% Faster Orders",
    demoUrl: "https://wa.me/212631368295",
    tech: ["QR Menu", "Instant Order", "Mobile-First", "Live Cart"],
    title: {
      ar: "تطبيق منيو QR وطلب مباشر للمطاعم والمقاهي",
      fr: "Menu QR Digital & Commande Restaurant",
      en: "Restaurant QR Menu & Ordering App"
    },
    desc: {
      ar: "قائمة رقمية سريعة عبر QR Code تمكّن الزبائن من الطلب مباشرة دون انتظار.",
      fr: "Carte digitale interactive accessible par QR code avec commande directe à table.",
      en: "Instant scan-to-order digital menu accelerating table turnover and order accuracy."
    },
    challenge: {
      ar: "إزالة الحاجة للوائح الورقية وتسريع استقبال الطلبات وقت الذروة.",
      fr: "Remplacer les menus papier et fluidifier le service aux heures de pointe.",
      en: "Replacing paper menus and speeding up service during peak dining hours."
    }
  },
  {
    id: 16,
    category: "custom",
    icon: "bi-car-front-fill",
    gradient: "linear-gradient(135deg, #0F172A 0%, #334155 55%, #06B6D4 100%)",
    image: "",
    result: "Fleet System",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Booking Engine", "Fleet Admin", "WhatsApp Sync", "SEO"],
    title: {
      ar: "بوابة تسيير وكالات كراء السيارات",
      fr: "Portail de Gestion Location de Voitures",
      en: "Car Rental Management Portal"
    },
    desc: {
      ar: "عرض السيارات المتاحة حسب التاريخ مع لوحة تسيير للحجوزات، العقود والصيانة.",
      fr: "Catalogue flotte temps réel avec module de réservation et suivi contrats/maintenance.",
      en: "Real-time fleet catalog paired with booking, contract, and availability management."
    },
    challenge: {
      ar: "منع الحجز المزدوج وتسهيل طلب السيارة عبر واتساب في ثوانٍ.",
      fr: "Éviter les doubles réservations et accélérer la confirmation via WhatsApp.",
      en: "Preventing double bookings while enabling instant WhatsApp reservations."
    }
  },

  /* ===================== LANDING PAGES (4 more) ===================== */
  {
    id: 17,
    category: "landing",
    icon: "bi-megaphone-fill",
    gradient: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #06B6D4 100%)",
    image: "assets/projects/marketing-agency-landing.svg",
    result: "+3.5x Leads",
    demoUrl: "https://wa.me/212631368295",
    tech: ["CRO Copy", "Fast HTML/CSS", "Animations", "Lead Funnel"],
    title: {
      ar: "صفحة هبوط لوكالة تسويق رقمي",
      fr: "Funnel Landing Page Agence Marketing",
      en: "Digital Marketing Agency Funnel"
    },
    desc: {
      ar: "صفحة عالية التحويل تعرض النتائج، آراء العملاء وتدفع الزائر مباشرة لحجز استشارة.",
      fr: "Page de vente orientée ROI mettant en avant les résultats clients et la prise de rendez-vous.",
      en: "Conversion-engineered agency funnel highlighting case results and direct call bookings."
    },
    challenge: {
      ar: "رفع معدل تحويل حملات Meta Ads من 1.8% إلى أكثر من 6%.",
      fr: "Tripler le taux de conversion des campagnes Meta Ads sur mobile.",
      en: "Boosting Meta Ads landing conversion rate with sharper copy and speed."
    }
  },
  {
    id: 18,
    category: "landing",
    icon: "bi-bandaid-fill",
    gradient: "linear-gradient(135deg, #0E7490 0%, #06B6D4 55%, #67E8F9 100%)",
    image: "assets/projects/dental-clinic-landing.svg",
    result: "Local SEO",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Local SEO", "Booking Form", "Google Maps", "Mobile-First"],
    title: {
      ar: "صفحة استقطاب مرضى لعيادة أسنان",
      fr: "Landing Page Cabinet Dentaire",
      en: "Dental Clinic Lead Page"
    },
    desc: {
      ar: "واجهة مريحة تعرض الخدمات، صور قبل/بعد وزر حجز موعد فوري عبر واتساب.",
      fr: "Page rassurante avec services, résultats visuels et prise de rendez-vous WhatsApp en 1 clic.",
      en: "Clean clinical lead page showcasing treatments and one-tap WhatsApp appointment booking."
    },
    challenge: {
      ar: "زيادة الحجوزات اليومية من البحث المحلي في جوجل وإعلانات إنستغرام.",
      fr: "Augmenter les réservations locales issues de Google et Instagram.",
      en: "Increasing daily patient inquiries from Google Search and local ads."
    }
  },
  {
    id: 19,
    category: "landing",
    icon: "bi-houses-fill",
    gradient: "linear-gradient(135deg, #064E3B 0%, #0F766E 55%, #E6C068 100%)",
    image: "assets/projects/luxury-villa-landing.svg",
    result: "Luxury UX",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Gallery Slider", "Floor Plans", "Lead Capture", "RTL/LTR"],
    title: {
      ar: "صفحة عرض فيلات ومشاريع عقارية فاخرة",
      fr: "Showcase Villa & Immobilier de Luxe",
      en: "Real Estate Luxury Villa Showcase"
    },
    desc: {
      ar: "تصميم سينمائي يعرض تفاصيل المشروع العقاري مع نموذج حجز زيارة خاصة.",
      fr: "Présentation immersive haut de gamme avec galerie photo et demande de visite privée.",
      en: "Editorial property showcase with immersive gallery and private viewing lead capture."
    },
    challenge: {
      ar: "إبراز الفخامة المعمارية وجذب مستثمرين ومشترين جادين.",
      fr: "Refléter le standing du bien et capter des acquéreurs qualifiés.",
      en: "Reflecting architectural luxury while capturing qualified investor leads."
    }
  },
  {
    id: 20,
    category: "landing",
    icon: "bi-camera-fill",
    gradient: "linear-gradient(135deg, #18181B 0%, #3F3F46 55%, #EC4899 100%)",
    image: "assets/projects/photo-studio-landing.svg",
    result: "Visual Impact",
    demoUrl: "https://wa.me/212631368295",
    tech: ["Masonry Grid", "Lightbox", "Fast Load", "Booking CTA"],
    title: {
      ar: "بورتفوليو ستوديو تصوير منتجات وإعلانات",
      fr: "Portfolio Studio Photo Produit & Marque",
      en: "Photography Studio Portfolio"
    },
    desc: {
      ar: "معرض أعمال بصري سريع يبرز جلسات تصوير البراندات ويجلب عملاء التجارة الإلكترونية.",
      fr: "Galerie fluide dédiée au shooting produit et branding pour séduire les marques e-commerce.",
      en: "Fast visual portfolio designed to showcase product shoots and book brand retainers."
    },
    challenge: {
      ar: "عرض صور عالية الدقة دون التأثير على سرعة التصفح من الهاتف.",
      fr: "Afficher des visuels haute résolution avec une vitesse irréprochable.",
      en: "Displaying crisp photography without sacrificing mobile page speed."
    }
  },

  /* ===================== WORDPRESS (4) ===================== */
  {
    id: 21,
    category: "wordpress",
    icon: "bi-building-fill",
    gradient: "linear-gradient(135deg, #1E293B 0%, #334155 55%, #3B82F6 100%)",
    image: "",
    result: "CMS Ready",
    demoUrl: "https://wa.me/212631368295",
    tech: ["WordPress", "Elementor", "SEO Plugin", "Responsive"],
    title: {
      ar: "موقع شركة استشارات وأعمال",
      fr: "Site Vitrine Cabinet de Conseil",
      en: "Corporate Consulting Firm Website"
    },
    desc: {
      ar: "موقع مؤسساتي سهل التحديث من طرف فريق الشركة مع صفحات الخدمات والتواصل.",
      fr: "Site corporate WordPress administrable facilement par l'équipe interne.",
      en: "Corporate WordPress site allowing internal teams to edit services and blog updates easily."
    },
    challenge: {
      ar: "تسليم موقع رسمي سريع التعديل دون الحاجة لمبرمج عند كل تغيير نصي.",
      fr: "Offrir une autonomie complète sur la gestion éditoriale du site.",
      en: "Giving non-technical staff full autonomy over corporate content updates."
    }
  },
  {
    id: 22,
    category: "wordpress",
    icon: "bi-airplane-fill",
    gradient: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 55%, #10B981 100%)",
    image: "",
    result: "Booking Forms",
    demoUrl: "https://wa.me/212631368295",
    tech: ["WordPress", "Tour Catalog", "Multilingual", "Contact Form"],
    title: {
      ar: "موقع وكالة أسفار وجولات سياحية",
      fr: "Site Agence de Voyages & Tours",
      en: "Travel & Tours Booking Site"
    },
    desc: {
      ar: "دليل للرحلات والجولات داخل المغرب مع نموذج حجز سريع وروابط واتساب.",
      fr: "Catalogue d'excursions au Maroc avec formulaire de demande de réservation.",
      en: "WordPress travel catalog showcasing Moroccan tours with quick inquiry forms."
    },
    challenge: {
      ar: "عرض برامج الرحلات والصور بشكل منظم وسهل التصفح للسياح.",
      fr: "Présenter clairement les itinéraires et tarifs pour les voyageurs.",
      en: "Presenting multi-day itineraries and pricing clearly for international travelers."
    }
  },
  {
    id: 23,
    category: "wordpress",
    icon: "bi-briefcase-fill",
    gradient: "linear-gradient(135deg, #1E293B 0%, #475569 55%, #E6C068 100%)",
    image: "",
    result: "Authority UI",
    demoUrl: "https://wa.me/212631368295",
    tech: ["WordPress", "SSL Security", "Blog SEO", "Contact Flow"],
    title: {
      ar: "موقع مكتب محاماة واستشارات قانونية",
      fr: "Site Cabinet d'Avocats",
      en: "Law Firm Authority Site"
    },
    desc: {
      ar: "تصميم رسمي موثوق يعرض مجالات التخصص والمقالات القانونية مع نموذج تواصل سري.",
      fr: "Présence digitale sobre et professionnelle avec domaines d'expertise et prise de contact.",
      en: "Refined law firm website highlighting practice areas and confidential consultation requests."
    },
    challenge: {
      ar: "بناء صورة رقمية رسمية تعكس المصداقية والاحترافية منذ النظرة الأولى.",
      fr: "Inspirer confiance et crédibilité dès les premières secondes de navigation.",
      en: "Establishing instant professional credibility for prospective legal clients."
    }
  },
  {
    id: 24,
    category: "wordpress",
    icon: "bi-basket2-fill",
    gradient: "linear-gradient(135deg, #14532D 0%, #16A34A 55%, #84CC16 100%)",
    image: "",
    result: "WooCommerce",
    demoUrl: "https://wa.me/212631368295",
    tech: ["WordPress", "WooCommerce", "COD", "Category SEO"],
    title: {
      ar: "متجر منتجات طبيعية وعضوية (WooCommerce)",
      fr: "Boutique Bio & Produits Naturels WooCommerce",
      en: "Organic Food WooCommerce Store"
    },
    desc: {
      ar: "متجر WooCommerce جاهز لإدارة المنتجات العضوية والمخزون مع الدفع عند الاستلام.",
      fr: "Boutique WooCommerce configurée pour produits naturels avec paiement à la livraison.",
      en: "Turnkey WooCommerce shop built for organic food products and cash-on-delivery orders."
    },
    challenge: {
      ar: "تسهيل إضافة المنتجات الموسمية وإدارة الطلبات اليومية من لوحة WooCommerce.",
      fr: "Permettre l'ajout facile de nouveaux produits bio via l'interface WooCommerce.",
      en: "Making seasonal product updates and order handling simple via WooCommerce."
    }
  }
];
