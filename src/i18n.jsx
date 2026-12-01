import { createContext, useContext, useEffect, useState } from 'react'

export { BRAND, DOMAIN, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL, EMAIL, INSTAGRAM_URL, FACEBOOK_URL } from './business.js'

/* ----------------------------------------------------------------
   Copy — French (default) + Arabic (RTL)
---------------------------------------------------------------- */
const fr = {
  topbar: { estimate: 'Demander un devis', hours: 'Lun – Dim · 8h – 20h' },
  nav: [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Nos services', href: '#services', dropdown: true },
    { label: 'Pourquoi nous', href: '#pourquoi' },
    { label: 'Abonnements', href: '#abonnements' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: 'Demander un devis',
  langSwitch: 'العربية',
  menuOpen: 'Ouvrir le menu',
  menuClose: 'Fermer le menu',
  chat: 'Discutez avec nous',
  chatbot: {
    open: 'Discuter avec l’assistant',
    title: 'Assistant',
    status: 'En ligne · répond en quelques secondes',
    greeting: 'Bonjour 👋 Je suis l’assistant de monlavageadomicile. Posez-moi vos questions sur nos formules, nos prix ou la réservation.',
    suggestions: ['Quels sont vos prix ?', 'Quelle est la différence entre les deux formules ?', 'Comment réserver ?'],
    placeholder: 'Écrivez votre message…',
    send: 'Envoyer',
    close: 'Fermer',
    book: 'Réserver',
    whatsapp: 'WhatsApp',
    error: 'Désolé, l’assistant est indisponible pour le moment. Écrivez-nous sur WhatsApp, nous répondons vite.',
    disclaimer: 'Assistant IA · peut faire des erreurs. Les prix et créneaux sont confirmés par notre équipe.',
  },

  hero: {
    line1: 'Votre voiture,',
    line2: 'notre projet.',
    kicker: 'Laissez-nous appliquer notre formule.',
    sub: 'Lavage complet à 150 DH, detailing à 300 DH, directement chez vous. Nous venons avec l’eau, l’énergie et les produits pros :',
    subStrong: ' vous n’avez qu’à nous donner les clés.',
    whatsapp: 'WhatsApp',
    scroll: 'Défiler',
    alt: 'Voiture de sport noire rincée au jet haute pression',
    badge: 'Casablanca · 7j/7 · À domicile',
  },

  welcome: {
    eyebrow: 'Bienvenue chez',
    k1: 'Votre adresse unique pour',
    k2: 'tout l’entretien de votre voiture',
    paras: [
      'Notre équipe est recrutée et formée en interne aux techniques du detailing professionnel : lavage à la main deux seaux, décontamination, nettoyage intérieur en profondeur et finition brillante. Chaque intervention suit le même protocole, quel que soit le véhicule.',
      'Pour nous, le detailing est un art. Redonner à une voiture son éclat d’origine, c’est un travail de précision qui demande du temps, de la patience et les bons produits.',
      'Nous intervenons 7 jours sur 7, chez vous, au bureau ou dans votre résidence. Notre unité mobile est autonome en eau et en électricité : aucun branchement nécessaire.',
    ],
    sign: 'Le fondateur',
    signRole: 'Fondateur & gérant',
    alt: 'Berline argentée parfaitement lustrée',
    years: 'Unité mobile',
    yearsText: 'autonome en eau et en électricité',
  },

  services: {
    spaced: 'Nos formules',
    h1: 'Deux formules,',
    h2: 'des prix clairs.',
    intro: 'Un prix fixe, annoncé à l’avance. Nous venons chez vous avec tout le matériel.',
    quote: 'Réserver cette formule',
    currency: 'DH',
    popular: 'Le plus complet',
    items: [
      {
        title: 'Lavage complet',
        price: 150,
        text: 'Intérieur et extérieur : votre voiture propre de A à Z, sans bouger de chez vous.',
        includes: ['Prélavage et mousse active', 'Lavage à la main, jantes et pneus', 'Séchage microfibre sans rayures', 'Aspiration complète de l’habitacle', 'Tableau de bord, plastiques et vitres'],
        alt: 'Lavage à la main d’une voiture au jet',
      },
      {
        title: 'Detailing',
        price: 300,
        text: 'Le lavage complet, plus un nettoyage en profondeur pour une voiture comme neuve.',
        includes: ['Tout le lavage complet', 'Shampoing des sièges et moquettes', 'Nettoyage en profondeur des plastiques et recoins', 'Décontamination des jantes', 'Finition brillante et désodorisation'],
        alt: 'Voiture de sport violette après detailing',
      },
    ],
  },

  features: {
    eyebrow: '╱ Notre savoir-faire',
    h1: 'Trois engagements.',
    h2: 'Une seule exigence.',
    cards: [
      { eyebrow: '01 / Formules', heading: 'Des formules claires', sub: 'Deux formules, deux prix fixes', text: 'Lavage complet à 150 DH ou detailing à 300 DH. Le prix est annoncé avant l’intervention, aucune surprise à la fin.' },
      { eyebrow: '02 / Lavage', heading: 'Un lavage maîtrisé', sub: 'Mousse active, rinçage, brillance', text: 'Prélavage, mousse active, lavage à la main deux seaux et séchage microfibre. Une méthode qui protège votre vernis.' },
      { eyebrow: '03 / Réservation', heading: 'Réservez en 30 secondes', sub: 'Chez vous ou au bureau', text: 'Choisissez le jour et l’adresse : domicile, parking de bureau ou résidence. Nous arrivons à l’heure, vous continuez votre journée.' },
    ],
    shuffler: [
      { tag: 'Lavage complet', label: 'Intérieur + extérieur', meta: '150 DH' },
      { tag: 'Detailing', label: 'Nettoyage en profondeur + finition', meta: '300 DH' },
      { tag: '7j/7', label: 'Chez vous ou au bureau', meta: 'À domicile' },
    ],
    wash: {
      header: 'Lavage en cours',
      today: 'aujourd’hui',
      statuses: [
        { text: 'Prélavage · décontamination', label: 'Étape 1', tone: 'primary' },
        { text: 'Mousse active · 5 min de pose', label: 'Mousse', tone: 'accent' },
        { text: 'Rinçage · séchage microfibre', label: 'Rinçage', tone: 'primary' },
        { text: 'Finition · voiture brillante', label: 'Terminé', tone: 'emerald' },
      ],
    },
    scheduler: {
      week: 'Semaine 49 · Décembre',
      tag: 'Réservation',
      days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
      pick: 'Choisir un créneau',
      confirmed: '✓ Lavage confirmé · 10h00',
    },
  },

  why: {
    eyebrow: 'Pourquoi',
    h: 'nous choisir ?',
    items: [
      { title: 'Qualité premium', text: 'Produits professionnels pH neutre et microfibres haut de gamme.' },
      { title: 'Service fiable', text: 'Un créneau confirmé est un créneau respecté, prévenu dès le départ.' },
      { title: 'Entreprise sérieuse', text: 'Équipe formée et identifiée à chaque intervention.' },
      { title: 'Devis gratuit', text: 'Prix annoncé avant de venir, sans frais cachés ni surprise.' },
      { title: 'Réservation en ligne', text: 'Formulaire ou WhatsApp : réservez en moins d’une minute.' },
      { title: 'Offres exclusives', text: 'Abonnements et tarifs préférentiels pour nos clients fidèles.' },
    ],
  },

  pillars: {
    eyebrow: '╱ En chiffres',
    h1: 'Les chiffres derrière',
    h2: 'la brillance.',
    intro: 'Trois engagements simples, tenus à chaque rendez-vous.',
    items: [
      { n: '01', title: 'Disponibilité', target: 7, suffix: '/7', label: 'jours sur sept', desc: 'Semaine, week-end ou jours fériés : nous intervenons quand cela vous arrange.' },
      { n: '02', title: 'Mobilité', target: 100, suffix: '%', label: 'à domicile', desc: 'Nous venons à vous avec tout le matériel. Vous ne perdez pas de temps en station de lavage.' },
      { n: '03', title: 'Prix fixe', target: 150, suffix: 'DH', label: 'lavage complet', desc: 'Intérieur et extérieur, chez vous, pour un prix connu à l’avance. Detailing à 300 DH.' },
    ],
  },

  protocol: {
    eyebrow: '╱ Comment ça marche',
    h1: 'Trois étapes.',
    h2: 'Zéro déplacement.',
    badge: 'Notre formule',
    stepWord: 'Étape',
    steps: [
      { num: '01', title: 'Réservation', tagline: 'Un message suffit.', text: 'Envoyez-nous votre adresse, votre véhicule et votre créneau par WhatsApp ou via le formulaire. Nous confirmons le tarif avant de venir.', alt: 'Smartphone pour réserver un lavage', meta: 'Étape 1 / Réserver' },
      { num: '02', title: 'Lavage sur place', tagline: 'Nous venons à vous.', text: 'Notre équipe arrive équipée : eau, mousse, aspirateur, produits professionnels. Le lavage se fait devant chez vous, en respectant votre espace.', alt: 'Lavage à la main d’une voiture couverte de mousse', meta: 'Étape 2 / Laver' },
      { num: '03', title: 'Contrôle & remise', tagline: 'Brillante, garantie.', text: 'Nous vérifions chaque détail avec vous avant de partir. Un point vous déplaît ? Nous le reprenons sur-le-champ.', alt: 'SUV noir brillant garé devant un garage', meta: 'Étape 3 / Livrer' },
    ],
  },

  gear: {
    eyebrow: 'Notre équipement',
    items: ['Réservoir d’eau autonome', 'Groupe électrogène silencieux', 'Nettoyeur vapeur', 'Shampoing pH neutre', 'Microfibres premium', 'Cire de finition', 'Injecteur-extracteur', 'Aspirateur professionnel'],
  },

  offers: {
    tag: 'Nouveau',
    h1: 'Des formules',
    h2: 'à l’année.',
    onQuote: 'Sur devis',
    cta: 'En savoir plus',
    items: [
      { title: 'Abonnement mensuel', lines: ['Lavages complets réguliers', 'Jour et heure fixes', 'Priorité de réservation', 'Tarif préférentiel'] },
      { title: 'Entreprises & flottes', lines: ['Véhicules de société', 'Lavage sur votre parking', 'Planning sur mesure', 'Facturation mensuelle'] },
    ],
    shop: {
      h: 'Boutique en ligne',
      soon: 'Bientôt',
      text: 'Nos produits d’entretien arrivent bientôt. Inscrivez-vous pour être prévenu.',
      placeholder: 'Votre e-mail',
      button: 'M’avertir',
      done: '✓ Merci, nous vous préviendrons.',
    },
  },

  emergency: {
    h1: 'Besoin d’un lavage',
    h2: 'aujourd’hui ?',
    text: 'Service disponible 7j/7, même le week-end et les jours fériés. Appelez-nous, nous trouvons un créneau.',
    call: 'Appeler maintenant',
    alt: 'Voiture phares allumés sur une route dans le brouillard',
  },

  contact: {
    eyebrow: '╱ Contact',
    h1: 'Demandez',
    h2: 'votre devis.',
    intro: 'Remplissez le formulaire : nous vous recontactons rapidement pour confirmer le tarif et le créneau.',
    call: 'Appelez-nous',
    write: 'Écrivez-nous',
    wa: 'WhatsApp',
    waText: 'Réponse rapide',
    zone: 'Zone d’intervention',
    zoneText: 'Casablanca & environs',
    hours: 'Horaires',
    hoursText: 'Lun – Dim · 8h – 20h',
    fields: {
      first: 'Prénom',
      last: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone / WhatsApp',
      make: 'Marque',
      model: 'Modèle',
      service: 'Service souhaité',
      area: 'Quartier / adresse',
      message: 'Message',
    },
    choose: 'Choisir un service',
    placeholder: 'Jour et créneau préférés, précisions sur l’état du véhicule…',
    upload: 'Ajoutez des photos de votre voiture',
    uploadHint: 'Cliquez ou glissez vos fichiers ici (5 photos max)',
    safe: 'Vos informations sont en sécurité',
    send: 'Envoyer la demande',
    sending: 'Envoi…',
    thanks: 'Demande envoyée avec succès',
    thanksText: 'Merci ! Nous vous contactons très vite pour confirmer votre devis.',
    again: 'Nouvelle demande',
  },

  quote: {
    title: 'Demander un devis',
    sub: 'Remplissez le formulaire, nous vous répondons rapidement.',
    close: 'Fermer',
  },

  footer: {
    aboutTitle: 'À propos',
    about: 'Lavage et detailing automobile à domicile. Notre unité mobile, autonome en eau et en électricité, vient à vous 7 jours sur 7 : lavage complet à 150 DH et detailing à 300 DH.',
    services: 'Services',
    quick: 'Liens rapides',
    contact: 'Contact',
    orForm: 'Ou remplissez le formulaire pour',
    orFormCta: 'demander un devis',
    links: [
      { label: 'Pourquoi nous', href: '#pourquoi' },
      { label: 'Comment ça marche', href: '#processus' },
      { label: 'Abonnements', href: '#abonnements' },
      { label: 'Contact', href: '#contact' },
    ],
    city: 'Casablanca, Maroc',
    status: 'Équipes disponibles · Réservations ouvertes',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    rights: 'Tous droits réservés.',
    back: '← Retour à l’accueil',
    top: 'Haut de page',
  },
}

const ar = {
  topbar: { estimate: 'اطلب عرض سعر', hours: 'الإثنين – الأحد · 8:00 – 20:00' },
  nav: [
    { label: 'الرئيسية', href: '#accueil' },
    { label: 'خدماتنا', href: '#services', dropdown: true },
    { label: 'لماذا نحن', href: '#pourquoi' },
    { label: 'الاشتراكات', href: '#abonnements' },
    { label: 'اتصل بنا', href: '#contact' },
  ],
  cta: 'اطلب عرض سعر',
  langSwitch: 'Français',
  menuOpen: 'فتح القائمة',
  menuClose: 'إغلاق القائمة',
  chat: 'تحدث معنا',
  chatbot: {
    open: 'تحدث مع المساعد',
    title: 'المساعد',
    status: 'متصل · يرد في ثوانٍ',
    greeting: 'مرحبًا 👋 أنا مساعد monlavageadomicile. اسألني عن باقاتنا وأسعارنا أو طريقة الحجز.',
    suggestions: ['ما هي أسعاركم؟', 'ما الفرق بين الباقتين؟', 'كيف أحجز؟'],
    placeholder: 'اكتب رسالتك…',
    send: 'إرسال',
    close: 'إغلاق',
    book: 'احجز',
    whatsapp: 'واتساب',
    error: 'عذرًا، المساعد غير متاح حاليًا. راسلنا على واتساب، نرد بسرعة.',
    disclaimer: 'مساعد ذكاء اصطناعي · قد يخطئ. يؤكد فريقنا الأسعار والمواعيد.',
  },

  hero: {
    line1: 'سيارتك،',
    line2: 'مشروعنا.',
    kicker: 'دعنا نطبّق وصفتنا الخاصة.',
    sub: 'غسيل كامل بـ 150 درهم وتلميع شامل بـ 300 درهم، في منزلك. نأتي إليك بالماء والطاقة والمنتجات الاحترافية:',
    subStrong: ' كل ما عليك هو أن تعطينا المفاتيح.',
    whatsapp: 'واتساب',
    scroll: 'مرّر',
    alt: 'سيارة رياضية سوداء تُشطف بالماء عالي الضغط',
    badge: 'الدار البيضاء · 7/7 · في منزلك',
  },

  welcome: {
    eyebrow: 'مرحبًا بكم في',
    k1: 'وجهتك الوحيدة',
    k2: 'لكل ما تحتاجه سيارتك',
    paras: [
      'نختار فريقنا ونكوّنه داخليًا على تقنيات التلميع الاحترافي: الغسيل اليدوي بطريقة الدلوين، إزالة الشوائب، التنظيف الداخلي العميق واللمسة النهائية اللامعة. كل خدمة تتبع نفس البروتوكول مهما كانت السيارة.',
      'بالنسبة لنا، العناية بالسيارات فنّ. إعادة اللمعان الأصلي لسيارة عمل دقيق يتطلب الوقت والصبر والمنتجات المناسبة.',
      'نعمل 7 أيام في الأسبوع، في منزلك أو مكتبك أو إقامتك. وحدتنا المتنقلة مستقلة بالماء والكهرباء: لا حاجة لأي توصيل.',
    ],
    sign: 'المؤسس',
    signRole: 'المؤسس والمسيّر',
    alt: 'سيارة سيدان فضية لامعة تمامًا',
    years: 'وحدة متنقلة',
    yearsText: 'مستقلة بالماء والكهرباء',
  },

  services: {
    spaced: 'باقاتنا',
    h1: 'باقتان،',
    h2: 'وأسعار واضحة.',
    intro: 'سعر ثابت ومعروف مسبقًا. نأتي إليك بكل المعدات.',
    quote: 'احجز هذه الباقة',
    currency: 'درهم',
    popular: 'الأكثر شمولًا',
    items: [
      {
        title: 'غسيل كامل',
        price: 150,
        text: 'داخل وخارج السيارة: سيارتك نظيفة بالكامل دون أن تتحرك من منزلك.',
        includes: ['غسيل أولي ورغوة نشطة', 'غسيل يدوي، الجنوط والإطارات', 'تجفيف بالمايكروفايبر بدون خدوش', 'شفط كامل للمقصورة', 'لوحة القيادة، البلاستيك والزجاج'],
        alt: 'غسيل يدوي لسيارة بالماء',
      },
      {
        title: 'تلميع شامل',
        price: 300,
        text: 'الغسيل الكامل، مع تنظيف عميق لتعود سيارتك كأنها جديدة.',
        includes: ['كل ما في الغسيل الكامل', 'تنظيف المقاعد والموكيت بالشامبو', 'تنظيف عميق للبلاستيك والزوايا', 'إزالة الشوائب من الجنوط', 'لمسة نهائية لامعة وتعطير المقصورة'],
        alt: 'سيارة رياضية بنفسجية بعد التلميع',
      },
    ],
  },

  features: {
    eyebrow: '╱ خبرتنا',
    h1: 'ثلاثة التزامات.',
    h2: 'ومعيار واحد.',
    cards: [
      { eyebrow: '01 / الباقات', heading: 'باقات واضحة', sub: 'باقتان بسعرين ثابتين', text: 'غسيل كامل بـ 150 درهم أو تلميع شامل بـ 300 درهم. السعر محدد قبل البدء، بلا مفاجآت في النهاية.' },
      { eyebrow: '02 / الغسيل', heading: 'غسيل باحترافية', sub: 'رغوة نشطة، شطف، لمعان', text: 'غسيل أولي، رغوة نشطة، غسيل يدوي بطريقة الدلوين وتجفيف بالمايكروفايبر. طريقة تحافظ على طلاء سيارتك.' },
      { eyebrow: '03 / الحجز', heading: 'احجز في 30 ثانية', sub: 'في المنزل أو في العمل', text: 'اختر اليوم والعنوان: المنزل، موقف المكتب أو الإقامة. نصل في الموعد، وتواصل أنت يومك.' },
    ],
    shuffler: [
      { tag: 'غسيل كامل', label: 'داخلي + خارجي', meta: '150 درهم' },
      { tag: 'تلميع شامل', label: 'تنظيف عميق + لمسة نهائية', meta: '300 درهم' },
      { tag: '7/7', label: 'في المنزل أو في العمل', meta: 'في منزلك' },
    ],
    wash: {
      header: 'الغسيل جارٍ',
      today: 'اليوم',
      statuses: [
        { text: 'غسيل أولي · إزالة الأوساخ', label: 'المرحلة 1', tone: 'primary' },
        { text: 'رغوة نشطة · 5 دقائق', label: 'رغوة', tone: 'accent' },
        { text: 'شطف · تجفيف بالمايكروفايبر', label: 'شطف', tone: 'primary' },
        { text: 'اللمسة الأخيرة · سيارة لامعة', label: 'انتهى', tone: 'emerald' },
      ],
    },
    scheduler: {
      week: 'الأسبوع 49 · دجنبر',
      tag: 'حجز',
      days: ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح'],
      pick: 'اختر موعدًا',
      confirmed: '✓ تم تأكيد الغسيل · 10:00',
    },
  },

  why: {
    eyebrow: 'لماذا',
    h: 'تختارنا؟',
    items: [
      { title: 'جودة عالية', text: 'منتجات احترافية متعادلة الحموضة ومايكروفايبر من أعلى جودة.' },
      { title: 'خدمة موثوقة', text: 'الموعد المؤكد موعد محترم، ونخبرك بمجرد انطلاقنا.' },
      { title: 'شركة جادة', text: 'فريق مكوَّن ومعرَّف في كل خدمة.' },
      { title: 'عرض سعر مجاني', text: 'السعر محدد قبل الحضور، بلا رسوم خفية ولا مفاجآت.' },
      { title: 'حجز عبر الإنترنت', text: 'الاستمارة أو واتساب: احجز في أقل من دقيقة.' },
      { title: 'عروض حصرية', text: 'اشتراكات وأسعار تفضيلية لزبنائنا الأوفياء.' },
    ],
  },

  pillars: {
    eyebrow: '╱ بالأرقام',
    h1: 'الأرقام وراء',
    h2: 'اللمعان.',
    intro: 'ثلاثة التزامات بسيطة نحترمها في كل موعد.',
    items: [
      { n: '01', title: 'التوفر', target: 7, suffix: '/7', label: 'أيام في الأسبوع', desc: 'أيام الأسبوع أو العطل: نأتي إليك في الوقت الذي يناسبك.' },
      { n: '02', title: 'التنقل', target: 100, suffix: '%', label: 'في منزلك', desc: 'نأتي إليك بكل المعدات. لا وقت ضائع في محطات الغسيل.' },
      { n: '03', title: 'سعر ثابت', target: 150, suffix: 'درهم', label: 'الغسيل الكامل', desc: 'داخل وخارج السيارة، في منزلك، بسعر معروف مسبقًا. التلميع الشامل بـ 300 درهم.' },
    ],
  },

  protocol: {
    eyebrow: '╱ كيف نعمل',
    h1: 'ثلاث خطوات.',
    h2: 'بدون أي تنقل.',
    badge: 'وصفتنا',
    stepWord: 'الخطوة',
    steps: [
      { num: '01', title: 'الحجز', tagline: 'رسالة واحدة تكفي.', text: 'أرسل لنا عنوانك ونوع سيارتك والموعد عبر واتساب أو الاستمارة. نؤكد لك السعر قبل الحضور.', alt: 'هاتف ذكي لحجز الغسيل', meta: 'الخطوة 1 / احجز' },
      { num: '02', title: 'الغسيل في عين المكان', tagline: 'نحن نأتي إليك.', text: 'يصل فريقنا مجهزًا بالكامل: ماء، رغوة، مكنسة ومنتجات احترافية. يتم الغسيل أمام منزلك مع احترام مساحتك.', alt: 'غسيل يدوي لسيارة مغطاة بالرغوة', meta: 'الخطوة 2 / اغسل' },
      { num: '03', title: 'المراجعة والتسليم', tagline: 'لامعة ومضمونة.', text: 'نراجع كل التفاصيل معك قبل المغادرة. إن لم يعجبك شيء، نعيده في الحال.', alt: 'سيارة دفع رباعي سوداء لامعة أمام مرآب', meta: 'الخطوة 3 / سلّم' },
    ],
  },

  gear: {
    eyebrow: 'معداتنا',
    items: ['خزان ماء مستقل', 'مولد كهربائي صامت', 'جهاز تنظيف بالبخار', 'شامبو متعادل الحموضة', 'مايكروفايبر عالي الجودة', 'شمع اللمسة النهائية', 'جهاز حقن وشفط', 'مكنسة احترافية'],
  },

  offers: {
    tag: 'جديد',
    h1: 'باقات',
    h2: 'على مدار السنة.',
    onQuote: 'حسب الطلب',
    cta: 'اعرف المزيد',
    items: [
      { title: 'اشتراك شهري', lines: ['غسيل كامل بشكل منتظم', 'يوم وساعة ثابتان', 'أولوية في الحجز', 'سعر تفضيلي'] },
      { title: 'الشركات والأساطيل', lines: ['سيارات الشركات', 'الغسيل في موقفكم', 'جدول حسب الطلب', 'فوترة شهرية'] },
    ],
    shop: {
      h: 'المتجر الإلكتروني',
      soon: 'قريبًا',
      text: 'منتجات العناية الخاصة بنا قادمة قريبًا. سجّل ليصلك الخبر.',
      placeholder: 'بريدك الإلكتروني',
      button: 'أخبرني',
      done: '✓ شكرًا، سنخبرك.',
    },
  },

  emergency: {
    h1: 'تحتاج غسلة',
    h2: 'اليوم؟',
    text: 'الخدمة متوفرة 7 أيام في الأسبوع، حتى في نهاية الأسبوع والعطل. اتصل بنا وسنجد لك موعدًا.',
    call: 'اتصل الآن',
    alt: 'سيارة بأضواء مشتعلة على طريق ضبابي',
  },

  contact: {
    eyebrow: '╱ اتصل بنا',
    h1: 'اطلب',
    h2: 'عرض السعر.',
    intro: 'املأ الاستمارة: سنتصل بك بسرعة لتأكيد السعر والموعد.',
    call: 'اتصل بنا',
    write: 'راسلنا',
    wa: 'واتساب',
    waText: 'رد سريع',
    zone: 'منطقة العمل',
    zoneText: 'الدار البيضاء وضواحيها',
    hours: 'أوقات العمل',
    hoursText: 'الإثنين – الأحد · 8:00 – 20:00',
    fields: {
      first: 'الاسم الشخصي',
      last: 'الاسم العائلي',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف / واتساب',
      make: 'العلامة',
      model: 'الطراز',
      service: 'الخدمة المطلوبة',
      area: 'الحي / العنوان',
      message: 'رسالتك',
    },
    choose: 'اختر خدمة',
    placeholder: 'اليوم والوقت المفضلان، ملاحظات حول حالة السيارة…',
    upload: 'أضف صورًا لسيارتك',
    uploadHint: 'انقر أو اسحب الملفات هنا (5 صور كحد أقصى)',
    safe: 'معلوماتك في أمان',
    send: 'إرسال الطلب',
    sending: 'جارٍ الإرسال…',
    thanks: 'تم إرسال طلبك بنجاح',
    thanksText: 'شكرًا! سنتصل بك قريبًا جدًا لتأكيد عرض السعر.',
    again: 'طلب جديد',
  },

  quote: {
    title: 'اطلب عرض سعر',
    sub: 'املأ الاستمارة وسنرد عليك بسرعة.',
    close: 'إغلاق',
  },

  footer: {
    aboutTitle: 'من نحن',
    about: 'غسيل وتلميع السيارات في منزلك. وحدتنا المتنقلة، المستقلة بالماء والكهرباء، تأتي إليك 7 أيام في الأسبوع: غسيل كامل بـ 150 درهم وتلميع شامل بـ 300 درهم.',
    services: 'الخدمات',
    quick: 'روابط سريعة',
    contact: 'اتصل بنا',
    orForm: 'أو املأ الاستمارة',
    orFormCta: 'لطلب عرض سعر',
    links: [
      { label: 'لماذا نحن', href: '#pourquoi' },
      { label: 'كيف نعمل', href: '#processus' },
      { label: 'الاشتراكات', href: '#abonnements' },
      { label: 'اتصل بنا', href: '#contact' },
    ],
    city: 'الدار البيضاء، المغرب',
    status: 'الفرق متاحة · الحجز مفتوح',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    rights: 'جميع الحقوق محفوظة.',
    back: '→ العودة إلى الرئيسية',
    top: 'أعلى الصفحة',
  },
}

const DICTS = { fr, ar }

/* ----------------------------------------------------------------
   Provider
---------------------------------------------------------------- */
const LangContext = createContext(null)

function readStoredLang() {
  try {
    const v = localStorage.getItem('mlad-lang')
    return v === 'ar' || v === 'fr' ? v : 'fr'
  } catch {
    return 'fr'
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('mlad-lang', lang)
    } catch {
      /* storage unavailable — fine */
    }
  }, [lang])

  const toggle = () => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t: DICTS[lang], rtl: lang === 'ar' }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
