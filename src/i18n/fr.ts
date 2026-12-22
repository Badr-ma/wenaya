import { BUSINESS_INFO } from "@/lib/business-info";
﻿/**
 * French translations — the primary/default language for Wenaya.
 * All UI text, SEO content, form labels, and marketing copy is defined here.
 * The `Translations` type is exported from this file and used by en.ts.
 * Structure: nav, hero, about, blog, contact, footer, products, etc.
 */
const fr = {
  nav: {
    accueil: "Accueil",
    solutions: "Corporate",
    aPropos: "À propos",
    clinique: "Clinique",
    faq: "FAQ",
    produits: "Boutique",
    seConnecter: "Se connecter",
    monCompte: "Mon compte",
    reserver: "Réserver",
    menu: "Menu",
    navPrincipale: "Navigation principale",
    navMobile: "Navigation mobile",
    menuNav: "Menu navigation",
    nosSolutions: "Nos solutions",
    solutionsAdaptees: "Solutions adaptées à chaque besoin",
    voirToutes: "Voir toutes nos solutions",
    votreSanteNotreEngagement: "Votre santé, notre engagement",
    entreprises: {
      title: "Entreprises",
      desc: "Programmes de bien-être, santé mentale et performance pour les équipes.",
      cta: "Découvrir",
    },
    cliniques: {
      title: "Cliniques",
      desc: "Plateforme de santé intégrée pour cliniques : prévention, suivi et orchestration pluridisciplinaire.",
      cta: "Découvrir",
    },
  },
  aboutUs: {
    eyebrow: "À propos",
    heading: "Qui sommes nous",
    lead: "Chez Wenaya, notre mission est d'accompagner chaque individu dans son chemin vers une santé optimale et un bien-être global.",
    paragraphs: [
      "Guidés par cette vision, nous avons créé un refuge où les expertises paramédicales et les thérapies alternatives se rejoignent, offrant des solutions personnalisées en complément de la médecine conventionnelle.",
      "Nous croyons fermement en l'importance de l'intégration holistique des soins de santé, reconnaissant que chaque personne est unique et mérite une approche individualisée. C'est pourquoi notre équipe dévouée et passionnée travaille main dans la main avec vous, vous encourageant à devenir responsable de votre santé et à prendre des mesures pour transformer votre quotidien positivement.",
      "Chez Wenaya, nous avons pris conscience que trop souvent, les symptômes sont traités sans tenir compte de leurs causes sous-jacentes. Par exemple, une personne en surpoids peut être simplement encouragée à perdre du poids, sans que l'on explore les racines psychologiques ou physiologiques de cet état. Nous croyons fermement que chaque individu doit être considéré dans sa globalité, car le corps, l'esprit et l'âme sont intrinsèquement liés.",
    ],
    facts: [
      { value: "2019", label: "année de fondation" },
      { value: "19", label: "spécialités de soin" },
      { value: "Casablanca", label: "au cœur de la ville" },
    ],
    ctaPrimary: "Découvrir Wenaya Clinic",
    ctaSecondary: "Voir les pratiques",
    ctaTertiary: "Prendre rendez-vous",
    ctaNavLabel: "Actions de la page À propos",
    imageAlt: "L'équipe soignante Wenaya à Casablanca",
  },
  hero: {
    eyebrow: "PRÉVENTION · LONGÉVITÉ · PERFORMANCE",
    heading1: "Votre santé,",
    heading2: "avec un temps d’avance.",
    sub: "Prenez soin de votre santé en toute maîtrise. Wenaya s'appuie sur vos données biologiques, physiques et cognitives pour construire un parcours personnalisé qui évolue avec vos besoins et vos objectifs.",
    cta: "Trouver mon parcours",
    ctaSecondary: "Prendre rendez-vous",
    stats: {
      therapeutesValue: "35",
      patientsValue: "+2 000",
      satisfactionValue: "99%",
      therapeutes: "thérapeutes certifiés",
      patients: "patients accompagnés",
      satisfaction: "de nos patients recommandent leur praticien",
    },
  },
  howItWorks: {
    badge: "Méthode Wenaya",
    heading1: "Comprendre · Agir ·",
    heading2: "Progresser",
    sub: "Une approche simple pour transformer vos besoins, vos objectifs et vos données de santé en actions concrètes.",
    steps: [
      {
        label: "COMPRENDRE",
        title: "Comprendre",
        short:
          "Besoins, objectifs et données de santé permettent de construire une vision globale.",
        desc: "À partir de vos besoins, de vos objectifs et, lorsque cela est pertinent, de vos données biologiques, physiques et cognitives, Wenaya construit une vision globale de votre santé. Nos bilans et évaluations permettent d\u2019identifier les priorités qui comptent pour vous en matière de prévention, de longévité et de performance.",
      },
      {
        label: "AGIR",
        title: "Agir",
        short:
          "Un parcours personnalisé associe les professionnels, soins et interventions adaptés à vos priorités.",
        desc: "Votre équipe Wenaya construit avec vous un parcours personnalisé associant les professionnels, soins et interventions adaptés à votre situation : nutrition, activité physique, mobilité, sommeil, santé mentale et cognitive, récupération ou optimisation du mode de vie.",
      },
      {
        label: "PROGRESSER",
        title: "Progresser",
        short:
          "Vos résultats et vos objectifs permettent d\u2019ajuster votre accompagnement dans le temps.",
        desc: "Nous suivons vos progrès dans le temps pour mesurer ce qui fonctionne et ajuster votre accompagnement. Vos résultats, votre ressenti et l\u2019évolution de vos objectifs permettent de faire évoluer votre parcours au fil du temps.",
      },
    ],
    visuals: {
      pane1: "Évaluation",
      pane2: "Plan d'action",
      pane3: "Suivi",
      dims: ["Santé", "Objectifs", "Habitudes", "Bilan"],
      statuses: ["Reçu", "En cours", "À planifier"],
      nodes: [
        "Nutrition",
        "Activité physique",
        "Sommeil",
        "Santé mentale",
        "Récupération",
      ],
      milestones: ["Bilan initial", "Point à 3 mois", "Ajustement"],
      recs: ["Nouveau", "En cours", "Ajusté"],
    },
  },
  diseaseMarquee: {
    badge:
      "Kinésithérapie • Ostéopathie • Psychologie • Nutrition • Orthophonie",
    heading1: "Nos spécialités,",
    heading2: "un seul centre de soins à Casablanca",
    sub: "Wenaya Clinic réunit kinésithérapeutes, ostéopathes, psychologues, neuropsychologues, nutritionnistes, orthophonistes, naturopathes et psychomotriciens pour une prise en charge pluridisciplinaire adaptée à chaque patient, enfant comme adulte.",
    specialites: [
      "Kinésithérapie",
      "Ostéopathie",
      "Psychologie",
      "Neuropsychologie",
      "Nutrition",
      "Orthophonie",
      "Naturopathie",
      "Psychomotricité",
      "Thérapies Complémentaires",
    ],
    services: [
      "Rééducation Fonctionnelle",
      "Bilans Complets",
      "Suivi Personnalisé",
      "Soins à Domicile",
      "Téléconsultation",
      "Ateliers Bien-être",
    ],
    therapies: [
      "Thérapie Manuelle",
      "Suivi Nutritionnel",
      "Accompagnement Psychologique",
      "Rééducation Cognitive",
      "Sophrologie",
      "Hypnose",
    ],
  },
  biomarkers: {
    badge: "Bilans Wenaya",
    heading1: "D\u00e9couvrez ce que votre sant\u00e9",
    heading2: "dit vraiment de vous.",
    sub: "Les Bilans Wenaya combinent des donn\u00e9es biologiques, physiques et cognitives pour mieux comprendre votre sant\u00e9 et d\u00e9finir vos priorit\u00e9s.",
    pillars: {
      prevention: {
        subheader: "DONN\u00c9ES INTERNES",
        title: "BIOLOGIQUE",
        services: [
          "Comprendre ce qui se passe \u00e0 l\u2019int\u00e9rieur.",
          "M\u00e9tabolisme, inflammation, \u00e9quilibre hormonal et statut nutritionnel.",
          "Ces donn\u00e9es permettent d\u2019identifier les priorit\u00e9s qui m\u00e9ritent votre attention.",
        ],
      },
      performance: {
        subheader: "CAPACIT\u00c9S PHYSIQUES",
        title: "PHYSIQUE",
        services: [
          "Mesurer vos capacit\u00e9s aujourd\u2019hui.",
          "Composition corporelle, force, mobilit\u00e9, \u00e9quilibre et condition cardiorespiratoire.",
          "Des rep\u00e8res objectifs permettent de suivre l\u2019\u00e9volution de votre condition physique.",
        ],
      },
      recuperation: {
        subheader: "FONCTIONS COGNITIVES",
        title: "COGNITIF",
        services: [
          "Mieux comprendre vos capacit\u00e9s cognitives.",
          "M\u00e9moire, attention, sommeil, stress et bien-\u00eatre.",
          "Ces \u00e9valuations aident \u00e0 mieux comprendre vos besoins et leur \u00e9volution dans le temps.",
        ],
      },
    },
    bottom:
      "Vos r\u00e9sultats ne sont que le d\u00e9but. L\u2019objectif n\u2019est pas d\u2019accumuler des donn\u00e9es, mais de les transformer en priorit\u00e9s claires et en actions concr\u00e8tes, avec l\u2019accompagnement des professionnels Wenaya.",
    cta: "Demander un bilan Wenaya",
  },
  quickAccess: {
    badge: "Acc\u00e8s directs",
    heading: "Vous savez d\u00e9j\u00e0 ce que vous cherchez ?",
    sub: "Acc\u00e9dez directement \u00e0 l\u2019information, au soin ou au professionnel qui correspond \u00e0 votre recherche.",
    links: [
      {
        title: "Besoins & objectifs",
        text: "Fatigue, sommeil, stress, poids, \u00e9nergie, mobilit\u00e9, m\u00e9moire, forme physique\u2026",
        cta: "Explorer",
      },
      {
        title: "Pathologies & troubles",
        text: "Recherchez une pathologie ou un trouble et consultez les contenus et accompagnements propos\u00e9s par Wenaya.",
        cta: "Rechercher",
      },
      {
        title: "Soins & sp\u00e9cialit\u00e9s",
        text: "Kin\u00e9sith\u00e9rapie, ost\u00e9opathie, nutrition, psychologie, neuropsychologie, psychomotricit\u00e9 et autres expertises.",
        cta: "D\u00e9couvrir nos soins",
      },
      {
        title: "Professionnels",
        text: "Vous connaissez d\u00e9j\u00e0 votre praticien ou souhaitez choisir le professionnel qui vous accompagnera.",
        cta: "Trouver un professionnel",
      },
    ],
  },
  testimonialsSection: {
  "eyebrow": "TÉMOIGNAGES & PREUVES",
  "heading1": "Des parcours réels.",
  "heading2": "Des résultats vécus.",
  "sub": "Chaque parcours Wenaya est différent. Les témoignages et indicateurs présentés ici doivent refléter uniquement des expériences réelles, vérifiées et autorisées.",
  "fallbackReviewCount": 148,
  "fallbackReviews": [
    { "quote": "Je suis venue pour des douleurs chroniques au dos et l'équipe de kinésithérapie et d'ostéopathie de Wenaya Clinic Casablanca m'a redonné une qualité de vie que je n'espérais plus. Le suivi coordonné entre praticiens fait toute la différence.", "name": "Fatima Z.", "rating": 5 },
    { "quote": "Mon enfant a été suivi en psychomotricité et orthophonie chez Wenaya. Les progrès en quelques mois ont dépassé nos attentes. Une équipe pluridisciplinaire remarquable à Casablanca pour la prise en charge des troubles de l'apprentissage.", "name": "Karim B.", "rating": 5 },
    { "quote": "Je consulte en psychologie et nutrition chez Wenaya depuis six mois. L'approche globale qui lie santé mentale et alimentation est exactement ce dont j'avais besoin. Les locaux sont modernes et l'accueil est chaleureux au centre de Casablanca.", "name": "Nadia R.", "rating": 5 },
    { "quote": "Les séances d'ostéopathie avec Khalid Ouazzani m'ont soulagé d'une lombalgie chronique qui durait depuis deux ans. La qualité des soins et l'écoute sont exceptionnelles. Wenaya est bien plus qu'un simple cabinet : c'est un véritable centre de santé intégré.", "name": "Youssef L.", "rating": 5 }
  ],
  "award1": {
    "stat": "99%",
    "label": "de nos patients recommandent Wenaya Clinic à leur entourage"
  },
  "award2": {
    "stat": "Avis Google",
    "label": "avis 5 étoiles — la confiance de nos patients"
  },
  "award3": {
    "stat": "Nos spécialités",
    "label": "kinésithérapie, ostéopathie, psychologie, nutrition, orthophonie et plus en un seul lieu"
  },
  "award4": {
    "stat": "6j/7",
    "label": "du lundi au samedi, de 9h à 19h à Casablanca"
  }
},
  pricing: {
    eyebrow: "Prévenir. Performer. Durer.",
    heading1: "Investissez dans",
    heading2: "votre santé",
    sub: "Des formules pensées pour chaque profil, avec ou sans mutuelle.",
    plan1: {
      name: "Bilan de prévention",
      price: "Sur devis",
      desc: "60 min avec un gestionnaire de cas Wenaya",
      features: [
        "Anamnèse complète et historique santé",
        "Bilan postural et évaluation fonctionnelle",
        "Étude de cas pluridisciplinaire",
        "Recommandations personnalisées et prise en charge",
      ],
      badge: "Recommandé",
      cta: "Prendre RDV",
    },
    plan2: {
      name: "Consultation spécialiste",
      price: "Sur devis",
      desc: "Kinésithérapie, ostéopathie, psychologie, nutrition",
      features: [
        "Consultation avec le spécialiste de votre choix",
        "Bilan initial et évaluation personnalisée",
        "Compte-rendu détaillé et plan de soins",
        "Accès à l'espace patient en ligne",
      ],
      cta: "Prendre RDV",
    },
    plan3: {
      name: "Parcours Bien-être",
      price: "Sur devis",
      desc: "Prise en charge globale coordonnée",
      features: [
        "Suivi coordonné par plusieurs spécialistes",
        "Programme personnalisé avec objectifs mesurables",
        "Accès aux ateliers et cours collectifs",
        "Téléconsultation de suivi incluse",
      ],
      cta: "Prendre RDV",
    },
  },
  careJourneys: {
    relatedEyebrow: "Pratique associée",
    detail: {
      eyebrow: "Parcours de soins",
      onThisPage: "Sur cette page",
      category: "Catégorie",
      continueExploring: "Continuer à explorer",
      exploreHeading: "Poursuivez votre découverte",
      backToHub: "Tous les parcours de soins",
      explore: "Explorer",
      explorePractice: "Découvrir la pratique",
      aboutPathway: "À propos de ce parcours",
      heroCta: "Découvrir les recommandations",
      orientationTitle: "Trouvez l'accompagnement adapté",
      orientationText:
        "Découvrez les pratiques recommandées pour ce parcours et identifiez l'accompagnement le plus adapté à vos besoins.",
      viewRecommended: "Voir les pratiques recommandées",
      getGuidance: "Être orienté(e)",
      recommendedEyebrow: "Pratiques recommandées",
      recommendedHeading: "Les pratiques qui accompagnent ce parcours",
      nextStepEyebrow: "Prochaine \u00e9tape",
      nextStepHeading: "Pr\u00eat(e) \u00e0 \u00eatre accompagn\u00e9(e) ?",
      findSpecialist: "Trouver un spécialiste",
      multiCloseHeading: "Plusieurs approches peuvent vous accompagner",
    },
  },
  coursAteliers: {
    badge: "Cours & Ateliers",
    heading1: "Des ateliers pour",
    heading2: "chaque moment de votre vie",
    cta: "Voir Plus",
    swipe: "Voir plus",
    yoga: {
      title: "Yoga Prénatal",
      desc: "Méthode de Gasquet — postures adaptées à la grossesse",
    },
    sophrologie: {
      title: "Sophrologie",
      desc: "Ateliers collectifs de relaxation et de gestion du stress",
    },
    nutrition: {
      title: "Nutrition",
      desc: "Cuisine saine et équilibrée — ateliers pratiques avec dégustation",
    },
    breathwork: {
      title: "Breathwork",
      desc: "Séances de respiration guidée et bains sonores",
    },
    jjb: {
      title: "Jiu Jitsu Brésilien",
      desc: "Art martial brésilien — cours hebdomadaires tous niveaux",
    },
    pilates: {
      title: "Pilates & Posture",
      desc: "Renforcement musculaire doux et alignement postural",
    },
  },
  footer: {
    cndpNotice: "Protection des données personnelles — Références CNDP : D 342/2020 et D 343/2020 · Loi n° 09-08",
    privacyPolicy: "Politique de confidentialité",
    desc: "Centre de santé pluridisciplinaire à Casablanca — Kinésithérapie, ostéopathie, psychologie, neuropsychologie, nutrition, orthophonie, naturopathie, psychomotricité et thérapies complémentaires. Soins physiques et santé mentale pour toute la famille.",
    navigation: {
      title: "Navigation",
      links: [
        "Clinique",
        "Spécialités",
        "Cours & Ateliers",
        "Pour les entreprises",
        "FAQ",
      ],
    },
    infosLegales: {
      title: "Infos légales",
      links: ["Politique de confidentialité", "Conditions générales"],
    },
    contact: {
      title: "Contact",
      phone: BUSINESS_INFO.phoneDisplay,
      contact: "Contact",
      address: `${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
    },
    copyright: "© {year} Wenaya. Tous droits réservés.",
    hours: BUSINESS_INFO.hours.fr,
    socials: ["LinkedIn", "Instagram", "Facebook", "TikTok"],
  },
  mauxTroubles: {
    seoTitle: "Maux & troubles — Wenaya Casablanca",
    seoDescription:
      "Découvrez les maux et troubles pris en charge par les praticiens Wenaya à Casablanca : douleurs du dos, stress & anxiété, troubles du sommeil, troubles digestifs et plus. Orientation vers les disciplines adaptées.",
    badge: "Maux & troubles",
    heading1: "Vous savez ce que vous ressentez,",
    heading2: "pas vers qui vous tourner",
    sub: "Découvrez les disciplines et les professionnels Wenaya les plus adaptés à ce que vous ressentez.",
    practicesLabel: "Pratiques recommandées",
    prosLabel: "Professionnels à consulter",
    back: "Retour aux maux & troubles",
    aboutLabel: "À propos de ce trouble",
    detailsLabel: "En savoir plus",
    discoverLabel: "Découvrir",
    causesLabel: "Causes courantes",
    prevLabel: "Trouble précédent",
    nextLabel: "Trouble suivant",
    empty: "Aucun maux ou trouble n\u2019est disponible pour le moment.",
    error:
      "Impossible de charger les maux & troubles. Merci de réessayer plus tard.",
    retry: "Réessayer",
    disclaimer:
      "Ces contenus sont fournis à titre informatif et ne remplacent pas un avis médical.",
  },
  clinic: {
    hero: {
      eyebrow: "Wenaya Clinic · Casablanca",
      word1: "Soigner.",
      word2: "Prévenir.",
      word3: "Prolonger.",
      sub: "Bilans, professionnels, parcours de soins et suivi : un accompagnement coordonné à chaque étape de la vie. Vivez votre santé !",
      audiences: ["Enfants", "Adultes", "Seniors"],
      tagline:
        "Une équipe pluridisciplinaire réunissant kinésithérapie, ostéopathie, psychologie, nutrition et thérapies complémentaires.",
      ctaBook: "Choisir un spécialiste",
      ctaDiscover: "Découvrir les pratiques",
    },
    trust: {
      badge: "Ils nous font confiance",
      note: "Praticiens diplômés et vérifiés · Proches de chez vous",
    },
    intro: {
      badge: "Notre Écosystème",
      heading1: "Votre santé,",
      heading2: "notre priorité",
      p1: "À Casablanca, Wenaya Clinic réunit des professionnels de différentes disciplines pour accompagner enfants, adultes et seniors. Selon les besoins, les bilans, consultations et interventions peuvent s’inscrire dans un parcours personnalisé, avec des objectifs clairs et un suivi adapté.",
      imageAlt: "L'équipe pluridisciplinaire Wenaya",
      paragraphs: [
        "Wenaya est un écosystème de santé intégrée qui réunit des spécialistes en kinésithérapie, ostéopathie, psychologie, neuropsychologie, nutrition, orthophonie, naturopathie, psychomotricité et thérapies complémentaires.",
        "Notre centre pluridisciplinaire à Casablanca propose des bilans complets et des prises en charge coordonnées pour soutenir votre santé physique, mentale et cognitive.",
        "Nous utilisons les dernières technologies d'évaluation, de suivi et d'analyse pour offrir un accompagnement précis, personnalisé et évolutif.",
        "Nous plaçons la longévité au cœur de notre mission, pour vous aider à atteindre un équilibre global de santé.",
        "Un environnement chaleureux et convivial, pour que chaque visite soit une expérience agréable.",
      ],
      features: [
        {
          title: "Spécialistes pluridisciplinaires",
          desc: "Kinésithérapie, ostéopathie, psychologie, neuropsychologie, nutrition, orthophonie, naturopathie, psychomotricité et thérapies complémentaires.",
        },
        {
          title: "Bilans complets",
          desc: "Évaluations approfondies et prises en charge coordonnées pour soutenir votre santé physique, mentale et cognitive.",
        },
        {
          title: "Technologies d'évaluation",
          desc: "Dernières technologies d'évaluation, de suivi et d'analyse pour un accompagnement précis, personnalisé et évolutif.",
        },
        {
          title: "Longévité",
          desc: "La longévité au cœur de notre mission — vous aider à atteindre un équilibre global de santé.",
        },
        {
          title: "Environnement chaleureux",
          desc: "Un cadre accueillant et convivial pour que chaque visite soit une expérience agréable.",
        },
      ],
      whoQuote:
        "La santé est un état de complet bien-être physique, mental et social.",
      whoSource: "OMS",
      whoCommitment:
        "Wenaya s'engage à vous offrir un accompagnement global pour vous aider à atteindre cet équilibre.",
    },
    practices: {
      badge: "Nos Pratiques",
      heading1: "Choisissez",
      heading2: "votre spécialiste",
      sub: "Chaque discipline est portée par des praticiens diplômés et vérifiés.",
      cta: "Voir toutes les pratiques",
      ctaDetail: "Découvrir cette pratique",
    },
    courses: {
      badge: "EXPÉRIENCES COLLECTIVES",
      heading1: "Des cours & ateliers",
      heading2: "adaptés à vos besoins",
      sub: "Des formats collectifs pour approfondir votre santé et votre bien-être.",
      cta: "Voir toutes les séances",
      ctaDetail: "Découvrir la séance",
      bookNow: "Réserver",
      bookNowAria: "Réserver — {title}",
      exploreAria: "Découvrir — {title}",
      galleryLabel: "Parcourir nos séances",
      prev: "Séance précédente",
      next: "Séance suivante",
      empty: "Aucune séance disponible pour le moment. Revenez bientôt.",
    },
    pathologies: {
      badge: "Ce que nous prenons en charge",
      heading1: "Explorer",
      heading2: "par pathologie",
      sub: "Des bilans dédiés à des domaines de santé spécifiques.",
      cta: "Consulter",
      ctaDetail: "Découvrir",
    },
    healthNeeds: {
      badge: "Symptômes & besoins",
      heading1: "Je sais ce que je ressens,",
      heading2: "pas vers qui aller",
      sub: "Décrivez votre besoin et découvrez les disciplines adaptées.",
      practicesLabel: "Pratiques recommandées",
      viewAll: "Voir tous les maux & troubles",
    },
    careJourneys: {
      titles: {
        "les-troubles-de-l-apprentissage": "Troubles de l'apprentissage",
        "le-vertige-positionnel": "Vertiges",
        "la-maladie-d-alzheimer": "Maladie d'Alzheimer",
        "sante-holistique": "Santé holistique",
        "tecar-therapie": "TECAR Thérapie",
        "kinesitherapie-&-avc": "Kinésithérapie & AVC",
        "grossesse-&-maternite": "Grossesse & Maternité",
      },
    },
    team: {
      badge: "Nos Spécialistes",
      heading1: "Une équipe",
      heading2: "d'exception",
      sub: "Rencontrez les praticiens qui composent l'écosystème Wenaya.",
      cta: "Rencontrer nos spécialistes",
    },
    recruitment: {
      badge: "Vous êtes praticiens ?",
      heading1: "Rejoignez l'équipe Wenaya",
      heading2: "",
      desc: "Venez enrichir notre équipe et offrez à vos patients un cadre unique, collaboratif et tourné vers leur bien-être global.",
      cta: "Nous Rejoindre",
    },
    recruitmentModal: {
      title: "Rejoignez l'équipe Wenaya",
      subtitle:
        "Indiquez-nous votre spécialité et nous vous recontacterons rapidement.",
      firstName: "Prénom",
      lastName: "Nom",
      email: "Email",
      phone: "Numéro de téléphone",
      specialty: "Spécialité",
      message: "Message",
      firstNamePh: "Votre prénom",
      lastNamePh: "Votre nom",
      emailPh: "votre@email.com",
      phonePh: "+212 6 XX XX XX XX",
      specialtyPh: "Par exemple : kinésithérapie, nutrition…",
      messagePh: "Votre message (facultatif)...",
      submit: "Envoyer",
      close: "Fermer",
      sending: "Envoi...",
      messageOptional: "Message (facultatif)",
      errorRequired: "Veuillez remplir les champs obligatoires.",
      errorEmail: "Veuillez saisir une adresse email valide.",
      errorServer: "Erreur serveur",
      errorGeneric: "Une erreur est survenue. Veuillez réessayer.",
      successTitle: "Merci !",
      successMsg:
        "Votre candidature a bien été enregistrée. Nous vous recontacterons rapidement.",
    },
    practical: {
      badge: "Soins à domicile",
      heading1: "Soins à",
      heading2: "domicile",
      servicesLabel: "Nos services",
      servicesValue: "Garde malade & soins infirmiers à domicile",
      servicesSub:
        "Suivi médical complet · Surveillance de nuit · Accompagnement des personnes âgées",
      stepLabel: "Première étape",
      stepValue: "Une évaluation initiale à domicile",
      stepSub:
        "Réalisée par notre chef d'équipe infirmier, pour adapter la prise en charge à chaque situation médicale et familiale",
      contactLabel: "Contact",
      contactValue: "Disponibilités à convenir avec notre équipe",
      contactSub: `${BUSINESS_INFO.phoneDisplay} · ${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
      name: "Wenaya Homecare Services",
      tagline: "Garde malade & infirmier à domicile",
      city: "Casablanca",
      ctaPage: "Découvrir les soins à domicile",
      ctaCall: "Appeler Wenaya Homecare",
      imageAlt: "Soins à domicile Wenaya",
    },
    news: {
      badge: "Actualités",
      heading1: "Nos dernières",
      heading2: "actualités",
      cta: "Voir toutes les actualités",
    },
  },
  expertiseSection: {
    badge: "Nos experts",
    heading1: "Une équipe",
    heading2: "pluridisciplinaire",
    subtitle: "Une équipe pour vous accompagner.",
    p1: "Kinésithérapie, ostéopathie, psychologie, nutrition, orthophonie et plus — un centre pluridisciplinaire à Casablanca pour un suivi complet et coordonné.",
    cta: "Rencontrer nos spécialistes",
  },
  entreprises: {
    hero: {
      logoAlt: "Wenaya Corporate Programs",
      badge: "Wenaya Corporate Programs",
      heading1: "Cultivez le bien-être,",
      heading2: "récoltez la performance.",
      desc: "Wenaya accompagne les entreprises avec des actions collectives, des formations et des parcours individuels de prévention adaptés aux besoins de leurs équipes. Notre démarche privilégie la continuité, l’engagement des collaborateurs et des indicateurs de suivi pertinents, dans le respect de la confidentialité.",
      bullets: [
        "Réduire absentéisme et risques psychosociaux",
        "Renforcer engagement et productivité",
        "Attirer et fidéliser les talents",
      ],
      cta1: "Échanger pendant 30 minutes",
      cta2: "Voir nos ressources",
      scrollHint: "Découvrir",
      stats: {
        therapeutes: "thérapeutes certifiés",
        collaborateurs: "collaborateurs accompagnés",
        piliers: "piliers d'intervention",
      },
    },
    programs: {
      badge: "Wenaya Corporate Programs",
      heading1: "Une approche",
      heading2: "sur mesure",
      sub: "Notre offre et nos thématiques phares.",
      tabPublics: "Nos publics",
      tabOffre: "Notre offre",
      tabThematiques: "Thématiques",
      autoRotate: "Auto · 5s",
      audiences: [
        {
          title: "PME & ETI",
          subtitle: "10 – 500 collaborateurs",
          desc: "Programmes clé en main, flexibles et adaptés à votre budget : un avantage santé sans complexité.",
        },
        {
          title: "Grands Groupes",
          subtitle: "500+ collaborateurs",
          desc: "Déploiement multi-sites, reporting consolidé et comité de pilotage dédié, avec indicateurs d'impact.",
        },
        {
          title: "Cabinets de conseil RH",
          subtitle: "Partenaires stratégiques",
          desc: "Co-construisez des programmes pour vos clients : expertise terrain, plateforme digitale et supports white-label.",
        },
      ],
      offers: [
        {
          title: "Adapté à vos horaires",
          desc: "Déjeuner, soirée ou week-end, sans perte de productivité.",
        },
        {
          title: "Modalités de confidentialité",
          desc: "Modalités d'accès et de confidentialité à définir avec l'organisation.",
        },
        {
          title: "À la carte ou en programme",
          desc: "Individuel, collectif ou en cycle complet : le format adapté.",
        },
        {
          title: "Présentiel et digital",
          desc: "Sur site et à distance : téléconsultations et suivi en ligne.",
        },
        {
          title: "Reporting d'impact",
          desc: "Indicateurs et modalités de suivi à convenir avec l'organisation.",
        },
        {
          title: "Support dédié",
          desc: "Un référent dédié, une équipe pluridisciplinaire, un support administratif.",
        },
      ],
      themes: [
        {
          title: "Prévention des TMS et ergonomie",
          desc: "Sensibilisation et ateliers pratiques pour prévenir les troubles musculo-squelettiques.",
        },
        {
          title: "Nutrition et bien-être alimentaire",
          desc: "Ateliers et suivi nutritionnel pour améliorer la santé et l'énergie des équipes.",
        },
        {
          title: "Gestion du stress et prévention du burnout",
          desc: "Cellule d'écoute, sophrologie et prévention des risques psychosociaux.",
        },
        {
          title: "Développement personnel et équilibre vie pro/perso",
          desc: "Coaching et accompagnement à la gestion du temps et des priorités.",
        },
        {
          title: "Cohésion d'équipe et leadership",
          desc: "Team building bien-être et programmes de leadership par la santé.",
        },
      ],
      ilsNousFontConfiance: "Ils nous font confiance",
      // Live Wenaya corporate page = 5 partner positions. #1-#3 identified from the
      // logo artwork itself (OCR) + Wenaya's own public posts naming PwC as a
      // partner. #4 and #5 remain UNIDENTIFIED (see TrustBandSection.tsx): they are
      // kept as unnamed positions with a neutral alt, never as guessed names.
      partners: ["PwC", "Majorel", "Webhelp", "Partner", "Partner"],
    },
    approach: {
      badge: "Comment ça marche",
      heading1: "Notre méthode",
      heading2: "en 4 étapes",
      sub: "De l'audit à l'impact, un accompagnement structuré.",
      steps: [
        {
          title: "Audit des besoins",
          desc: "Échange avec l'organisation pour préciser les besoins et les priorités.",
        },
        {
          title: "Plan personnalisé",
          desc: "Programme sur mesure selon vos enjeux et contraintes.",
        },
        {
          title: "Déploiement",
          desc: "Interventions, écoute, plateforme digitale ; adaptation continue.",
        },
        {
          title: "Suivi et reporting",
          desc: "Modalités de suivi et d'ajustement définies avec l'organisation.",
        },
      ],
      boardBadge: "Notre comité d'experts",
      boardHeading: "Des professionnels de la santé",
      boardDesc:
        "Une équipe pluridisciplinaire de thérapeutes certifiés pour couvrir l'ensemble des besoins de vos équipes.",
      experts: [
        { name: "Dr. Sarah Benali", role: "Médecine du travail" },
        { name: "Amine Laaroussi", role: "Kinésithérapie" },
        { name: "Khadija Amrani", role: "Nutrition" },
        { name: "Yasmine Ouazzani", role: "Psychologie" },
      ],
      featuredCallout: {
        title: "Programme Prévention",
        stat: "Prévention & suivi",
        desc: "Un programme complet de prévention santé qui combine bilans individuels, ateliers collectifs et suivi digital pour soutenir la prévention et le suivi.",
        longDesc:
          "Le contenu, les modalités de suivi et les indicateurs sont définis avec l'organisation selon le programme retenu.",
        link: "En savoir plus",
      },
      valueProps: [
  {
    "title": "Équipe pluridisciplinaire",
    "desc": "Des expertises complémentaires selon les besoins de vos équipes.",
    "stat": "Coordination"
  },
  {
    "title": "Suivi personnalisé",
    "desc": "Des modalités de suivi définies avec votre organisation.",
    "stat": "Sur mesure"
  },
  {
    "title": "Objectifs partagés",
    "desc": "Des objectifs et indicateurs définis au début du programme.",
    "stat": "Suivi"
  }
],
      stats: [
  {
    "number": "35+",
    "label": "thérapeutes certifiés"
  },
  {
    "number": "+2 000",
    "label": "collaborateurs accompagnés"
  },
  {
    "number": "96%",
    "label": "taux de satisfaction"
  },
  {
    "number": "7",
    "label": "années d'expérience"
  }
],
      comparison: {
        heading: "Sans WCP / Avec WCP",
        sub: "La différence d'une approche structurée de la santé.",
        without: [
          {
            label: "Absentéisme récurrent",
            desc: "Des arrêts maladie non anticipés qui désorganisent les équipes",
          },
          {
            label: "Risques psychosociaux ignorés",
            desc: "Un stress chronique et des risques de burnout sans accompagnement",
          },
          {
            label: "Turnover élevé",
            desc: "Des talents qui quittent l'entreprise faute de bien-être",
          },
          {
            label: "Productivité en baisse",
            desc: "Une perte d'engagement liée à la santé des équipes",
          },
        ],
        with: [
          {
            label: "Prévention et suivi",
            desc: "Une démarche de prévention avec des objectifs définis ensemble",
          },
          {
            label: "Santé mentale priorisée",
            desc: "Un accompagnement psychologique accessible et déstigmatisé",
          },
          {
            label: "Talents fidélisés",
            desc: "Un avantage santé qui renforce l'attractivité et la rétention",
          },
          {
            label: "Performance durable",
            desc: "Des équipes en meilleure santé, plus engagées et productives",
          },
        ],
      },
    },
    cta: {
      supportBadge: "Votre équipe dédiée",
      supportHeading: "Un support à chaque étape",
      supportDesc:
        "Nous ne déployons pas un programme — nous construisons une relation. De la conception au suivi, une équipe vous accompagne.",
      supportCards: [
        {
          title: "Accompagnement dédié",
          desc: "Un account manager référent pour votre entreprise, une équipe de thérapeutes et un support administratif réactif.",
        },
        {
          title: "Outils clés en main",
          desc: "Plateforme digitale, supports de communication, fiches de présentation et tableau de bord de suivi.",
        },
        {
          title: "Reporting & ROI",
          desc: "Indicateurs personnalisés, bilans d'étape et mesure d'impact pour piloter votre programme.",
        },
      ],
      dirigeantsBadge: "Pour vos dirigeants",
      dirigeantsHeading: "Vos leaders sont votre avantage",
      dirigeantsDesc:
        "Un accompagnement santé premium pour vos cadres et dirigeants. Bilan complet, suivi personnalisé et accès prioritaire à nos thérapeutes.",
      dirigeantsBullets: [
        "Bilan santé complet avec nos spécialistes",
        "Suivi personnalisé et confidentiel",
        "Accès prioritaire aux consultations",
      ],
      dirigeantsCta: "En savoir plus",
      imageBadge: "Programme dirigeant",
      quote:
        "« Nous déployons un programme annuel Wenaya pour plus de 900 collaborateurs. La capacité de l'équipe à adapter les formats à nos contraintes terrain — multi-sites, agendas surchargés, créneaux variables — fait toute la différence. L'adhésion dépasse nos attentes. »",
      quoteAttr: "DRH, multinationale du conseil · +900 collaborateurs",
      cta1: "Échanger pendant 30 minutes",
      cta2: "Demander un devis personnalisé",
      contact:
        `${BUSINESS_INFO.street} · ${BUSINESS_INFO.city} · ${BUSINESS_INFO.phoneDisplay}`,
      newsletter: {
        heading: "Restez informé",
        sub: "Recevez nos actualités, études de cas et conseils bien-être pour votre entreprise.",
        placeholder: "Votre adresse email",
        btn: "S'abonner",
      },
    },
    modularity: {
      title: "Une approche modulaire",
      subtitle: "Construisez le programme qui correspond à vos enjeux.",
      pillars: [
        {
          title: "Prévention & Bilans",
          desc: "Évaluations et dépistage précoce.",
        },
        {
          title: "Santé Mentale",
          desc: "Cellule d'écoute et gestion du stress.",
        },
        {
          title: "Physique & Nutrition",
          desc: "Kinésithérapie, nutrition, prévention des TMS.",
        },
        {
          title: "Performance & Leadership",
          desc: "Coaching, leadership et cohésion.",
        },
      ],
    },
    levels: {
      title: "Par où commencer ?",
      subtitle: "Trois niveaux d'accompagnement.",
      idealLabel: "Idéal pour",
      includesLabel: "Inclus",
      durationLabel: "Durée",
      pricing: "Tarif sur devis personnalisé",
      ctaQuote: "Demander un devis",
      tiers: [
  {
    "title": "Découverte",
    "subtitle": "Déclencher le changement.",
    "ideal": "Initier une démarche",
    "includes": "Conférences, ateliers, journées bien-être et expériences collectives selon vos besoins.",
    "duration": "Périmètre et fréquence sur devis"
  },
  {
    "title": "Programme Annuel",
    "subtitle": "Inscrire le bien-être dans la durée.",
    "ideal": "Construire un accompagnement suivi",
    "includes": "Bilans initiaux, accompagnement individuel et collectif, suivi et ajustements selon le périmètre convenu.",
    "duration": "Programme annuel ; fréquence et inclusions précisées au contrat"
  },
  {
    "title": "Transformation",
    "subtitle": "Faire évoluer les pratiques.",
    "ideal": "Accompagner les managers et les équipes",
    "includes": "Formation, leadership, communication, cohésion et prévention des risques psychosociaux.",
    "duration": "Durée et fréquence sur devis"
  }
],
    },
    packs: {
      title: "Des exemples concrets.",
      subtitle: "Trois packs prêts à l'emploi.",
      cta: "Demander un devis personnalisé",
      items: [
  {
    "level": "Niveau Découverte",
    "name": "Découverte",
    "pitch": "Déclencher une prise de conscience.",
    "features": [
      "Conférences et ateliers selon vos besoins",
      "Journées bien-être et expériences collectives",
      "Périmètre, durée et tarifs sur devis"
    ],
    "ideal": "Pour initier une démarche."
  },
  {
    "level": "Programme Annuel",
    "name": "Programme Annuel",
    "pitch": "Inscrire le bien-être dans la durée.",
    "features": [
      "Bilans initiaux et objectifs individuels selon le périmètre convenu",
      "Accompagnement pluridisciplinaire individuel et collectif",
      "Suivi et ajustements pendant le programme",
      "Fréquence, durée et modèle tarifaire définis sur devis"
    ],
    "ideal": "Pour construire une démarche suivie."
  },
  {
    "level": "Niveau Transformation",
    "name": "Transformation",
    "pitch": "Faire évoluer les pratiques managériales.",
    "features": [
      "Formation et leadership",
      "Communication, cohésion et prévention des risques psychosociaux",
      "Accompagnement et suivi selon les objectifs convenus",
      "Périmètre, durée et tarifs sur devis"
    ],
    "ideal": "Pour accompagner les pratiques de votre organisation."
  }
],
    },
    programmes: {
      title: "Wenaya Corporate Programs",
      subtitle: "Des méthodes éprouvées, adaptées à votre entreprise.",
      discoverLabel: "Découvrir",
      swipeLabel: "Glissez pour explorer",
      prevLabel: "Programme précédent",
      nextLabel: "Programme suivant",
      back: "Retour aux programmes",
      backEnterprise: "Retour entreprises",
      practicalLabel: "Informations pratiques",
      requestQuote: "Demander un devis",
      othersLabel: "Découvrez les autres programmes",
      othersCta: "Voir tous les programmes",
      ctaTitle: "Transformez la santé de vos équipes",
      ctaDesc: "Un échange de 30 minutes pour préciser vos besoins et les prochaines étapes.",
      ctaPrimary: "Échanger pendant 30 minutes",
      ctaNote: "Réponse sous 24h ouvrées. Sans engagement.",
      newTab: "nouvel onglet",
    },

    thematiques: {
      title: "Thématiques phares",
      subtitle: "Les sujets qui comptent pour vos équipes.",
      selectLabel: "Thématique",
      themes: [
        {
          title: "Prévention des TMS",
          desc: "Prévenir les TMS liés au travail sur écran.",
        },
        {
          title: "Nutrition & Énergie",
          desc: "Améliorer santé, énergie et concentration.",
        },
        {
          title: "Gestion du Stress",
          desc: "Cellule d'écoute, sophrologie, breathwork.",
        },
        {
          title: "Équilibre Vie Pro/Perso",
          desc: "Coaching et gestion du temps.",
        },
        {
          title: "Cohésion & Leadership",
          desc: "Cohésion et leadership par la santé.",
        },
      ],
    },
    yolo: {
      tag: "YOLO — You Only Live Once",
      title: "Un programme de prévention en entreprise",
      subtitle:
        "YOLO est un programme de prévention et d'accompagnement conçu pour les entreprises qui veulent aller plus loin.",
      pitch:
        "Un parcours qui peut associer bilans individuels, ateliers collectifs, suivi digital et accompagnement selon le programme convenu avec votre organisation.",
      collab: {
        title: "Pour les collaborateurs",
        items: [
          "Bilan initial selon le programme convenu",
          "Ateliers selon le calendrier défini avec l'organisation",
          "Modalités de suivi précisées avant le démarrage",
          "Ressources proposées selon le programme retenu",
          "Formats présentiels ou à distance selon les services disponibles",
          "Actions collectives si elles sont prévues au programme",
          "Contenu et modalités précisés dans la proposition",
        ],
      },
      rh: {
        title: "Pour les RH",
        items: [
          "Modalités de reporting définies avec l'organisation",
          "Indicateurs convenus avant le démarrage",
          "Fréquence de suivi précisée dans la proposition",
          "Coordination selon le périmètre retenu",
        ],
      },
      securite: {
        title: "Confidentialité & protection des données",
        items: [
  {
    "title": "Informations individuelles",
    "desc": "Les informations de santé individuelles ne sont pas destinées à être partagées avec l’employeur."
  },
  {
    "title": "Reporting collectif",
    "desc": "Les modalités de reporting doivent préserver la confidentialité des personnes."
  },
  {
    "title": "Information préalable",
    "desc": "Les finalités et les destinataires sont précisés avant la collecte."
  },
  {
    "title": "Vos droits",
    "desc": "Consultez notre politique de confidentialité pour les modalités de contact."
  },
  {
    "title": "Périmètre du programme",
    "desc": "Les modalités de traitement des données sont précisées dans la documentation contractuelle."
  }
],
      },
      footer:
        "Le programme YOLO est inclus dans nos formules Avancé et Premium. Contactez-nous pour un déploiement personnalisé.",
    },
    howItWorks: {
      title: "Comment ça marche",
      subtitle: "Un partenariat en 4 étapes.",
      steps: [
        { title: "Diagnostic", desc: "Audit confidentiel de vos besoins." },
        { title: "Conception", desc: "Programme sur mesure." },
        { title: "Déploiement", desc: "Sur site ou à distance." },
        { title: "Suivi", desc: "Indicateurs et ajustements." },
      ],
    },
    imageBreak: {
      quote:
        "Le bien-être des collaborateurs n'est pas une dépense, c'est un investissement.",
    },
    stickyCta: {
      cta: "Échangeons sur vos besoins",
    },
    stats: {
      title: "Des objectifs définis ensemble",
      desc: "Un suivi adapté au périmètre du programme.",
      items: [
  {
    "value": "Bilan initial",
    "label": "identifier les besoins",
    "source": "Selon le programme convenu"
  },
  {
    "value": "Accompagnement",
    "label": "associer individuel et collectif",
    "source": "Modalités définies sur devis"
  },
  {
    "value": "Suivi",
    "label": "faire le point et ajuster",
    "source": "Indicateurs définis ensemble"
  }
],
      band: "Un partenaire, plusieurs expertises, un programme adapté à vos équipes.",
    },
    testimonials: {
  "title": "Notre méthode",
  "subtitle": "Un accompagnement construit avec vous.",
  "prev": "Étape précédente",
  "next": "Étape suivante",
  "items": [
    {
      "quote": "Comprendre les besoins de votre organisation et définir les objectifs ensemble.",
      "author": "Évaluation initiale"
    },
    {
      "quote": "Associer les formats individuels et collectifs selon le périmètre convenu.",
      "author": "Accompagnement"
    },
    {
      "quote": "Faire le point sur les indicateurs convenus et ajuster le programme.",
      "author": "Suivi"
    }
  ]
},
    downloads: {
      title: "Ressources pour les directions RH",
      subtitle: "À partager en interne.",
      items: [
        {
          title: "Présentation du programme entreprise",
          desc: "Notre vision et notre méthode.",
          link: "/downloads/wenaya-presentation-entreprise.pdf",
        },
        {
          title: "Livre Blanc",
          desc: "Le coût du mal-être au travail.",
          link: "/downloads/wenaya-livre-blanc-cout-mal-etre.pdf",
        },
      ],
    },
    faq: {
      title: "Les questions des directions RH",
      items: [
  {
    "q": "Comment les données collectées sont-elles protégées ?",
    "a": "Les informations de santé individuelles ne sont pas destinées à être partagées avec l’employeur. Les modalités de reporting doivent préserver la confidentialité des personnes. Consultez notre politique de confidentialité et les conditions du programme."
  },
  {
    "q": "Comment favoriser la participation des collaborateurs ?",
    "a": "Les formats sont choisis selon les besoins et la participation reste une démarche individuelle."
  },
  {
    "q": "Quels résultats puis-je attendre, et en combien de temps ?",
    "a": "Les objectifs, les indicateurs et le calendrier de suivi sont définis au départ. Les résultats dépendent du contexte et de la participation ; aucun résultat chiffré n’est garanti."
  },
  {
    "q": "Comment s’articule l’intervention avec nos prestataires ?",
    "a": "Le périmètre et la coordination avec vos prestataires sont précisés avant le déploiement."
  },
  {
    "q": "Quelles sont les modalités de facturation ?",
    "a": "Le devis précise les prestations, la durée, la fréquence, le prix et les conditions de réajustement."
  },
  {
    "q": "Pouvez-vous intervenir sur plusieurs sites ?",
    "a": "La couverture géographique et les modalités sur site ou à distance sont confirmées avec notre équipe."
  },
  {
    "q": "Le programme peut-il évoluer ?",
    "a": "Les ajustements possibles et leurs conditions sont précisés dans le contrat."
  }
],
    },
    trustLogos: {
      title: "Ils nous font confiance",
    },
    contactSection: {
      eyebrow: "Contact",
      heading: "Discutons de votre projet bien-être",
      sub: "30 minutes pour comprendre vos enjeux. Sans engagement.",
      emailLabel: "Email",
      email: "corporate@wenaya.com",
      phoneLabel: "Téléphone",
      phone: BUSINESS_INFO.phoneDisplay,
      addressLabel: "Adresse",
      address: `${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
      bookingCta: "Échanger pendant 30 minutes",
      bookingAria: "Échanger pendant 30 minutes (nouvel onglet)",
      quoteHeading: "Demander un devis personnalisé",
      quoteSub: "Réponse sous 24h ouvrées. Sans engagement.",
      companyNameLabel: "Nom de l'entreprise",
      companyNamePlaceholder: "Nom de l'entreprise",
      firstNameLabel: "Prénom",
      firstNamePlaceholder: "Votre prénom",
      lastNameLabel: "Nom",
      lastNamePlaceholder: "Votre nom",
      emailFieldLabel: "Email",
      emailFieldPlaceholder: "vous@entreprise.ma",
      phoneFieldLabel: "Téléphone",
      phonePlaceholder: "Téléphone",
      teamSizeLabel: "Taille d'équipe",
      teamSizePlaceholder: "Sélectionnez une taille",
      teamSizeOptions: [
        { value: "less-than-50", label: "Moins de 50" },
        { value: "50-250", label: "50 à 250" },
        { value: "250-1000", label: "250 à 1 000" },
        { value: "1000-plus", label: "Plus de 1 000" },
      ],
      programmeLevelLabel: "Quel niveau vous intéresse ?",
      programmeLevelPlaceholder: "Sélectionnez un niveau",
      programmeLevelOptions: [
        { value: "undecided", label: "À déterminer ensemble" },
        { value: "discovery", label: "Découverte — événement ponctuel" },
        {
          value: "annual-programme",
          label: "Programme Annuel — démarche durable",
        },
        {
          value: "transformation",
          label: "Transformation — culture managériale",
        },
      ],
      descriptionLabel: "Votre projet",
      descriptionPlaceholder:
        "Décrivez votre projet ou vos enjeux en quelques lignes...",
      submit: "Envoyer",
      fetching: "Envoi en cours...",
      success:
        "Votre demande a bien été envoyée. Nous vous répondrons sous 24h ouvrées.",
      error: "Une erreur est survenue. Veuillez réessayer.",
    },
    consultWidget: {
      close: "Fermer",
      alt: "Bien-être en entreprise",
      heading: "Construisons un lieu de travail plus sain",
      body: "Un échange de 30 minutes pour discuter des besoins de vos équipes.",
      cta: "Échanger pendant 30 minutes",
      pillAria: "Échange de 30 minutes",
    },
    retreat: {
      badge: "Corporate Retreats",
      heading1: "Sortez du cadre.",
      heading2: "Prenez soin de l'essentiel.",
      lead: "Des expériences conçues autour de vos équipes et de vos objectifs.",
      chaptersIntro:
        "Trois directions, composées librement à partir de nos expertises existantes.",
      prev: "Retreat précédent",
      next: "Retreat suivant",
      counter: "Retreat",
      chapters: [
        {
          number: "01",
          title: "Reset & Recharge",
          theme: "Santé mentale — Récupération — Équilibre",
          desc: "Calme, ressourcement et ateliers de bien-être mental.",
          capabilities: [
            "Gestion du stress",
            "Bien-être mental",
            "Récupération & équilibre",
          ],
        },
        {
          number: "02",
          title: "Team Health & Cohesion",
          theme: "Connexion — Leadership — Énergie collective",
          desc: "Communication, intelligence émotionnelle et leadership.",
          capabilities: [
            "Communication",
            "Leadership & cohésion",
            "Ateliers PCM",
          ],
        },
        {
          number: "03",
          title: "Active Wellness",
          theme: "Mouvement — Prévention — Nutrition",
          desc: "Mobilité, prévention des TMS et nutrition.",
          capabilities: [
            "Mobilité & physique",
            "Prévention des TMS",
            "Nutrition & énergie",
          ],
        },
      ],
      design: {
        badge: "Build Your Retreat",
        title: "Aucun retreat ne devrait être standard.",
        intro:
          "Wenaya commence par vos objectifs, mobilise les expertises adaptées, définit le bon format et construit l'expérience.",
        steps: [
          {
            number: "01",
            label: "Objectif",
            desc: "Comprendre les besoins de votre équipe.",
          },
          {
            number: "02",
            label: "Expertises",
            desc: "Mobiliser les bonnes expertises.",
          },
          { number: "03", label: "Format", desc: "Définir le format." },
          {
            number: "04",
            label: "Expérience",
            desc: "Concevoir l'expérience.",
          },
        ],
      },
      preCta: "Construisons l'expérience adaptée à votre équipe.",
      cta: "Concevoir mon Corporate Retreat",
    },
    footer: {
      desc: "Centre de santé pluridisciplinaire à Casablanca, au service des entreprises.",
      solutions: { title: "Solutions", links: ["Pour les entreprises"] },
      resources: { title: "Resources", links: ["FAQ"] },
      contact: {
        title: "Contact",
        phone: BUSINESS_INFO.phoneDisplay,
        address: BUSINESS_INFO.street,
        city: `${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
        email: "contact@wenaya.com",
      },
      aPropos: {
        title: "À propos",
        links: ["Qui sommes-nous", "Nos spécialités"],
      },
      copyright: "© {year} Wenaya. Tous droits réservés.",
      hours: BUSINESS_INFO.hours.fr,
    },
  },
  faq: {
    heading1: "Foire Aux",
    heading2: "Questions",
    sub: "Tout ce que vous devez savoir sur Wenaya Clinic, nos soins, nos programmes bien-être et nos services aux entreprises.",
    q1: {
      q: "Quels types de soins sont proposés à la clinique ?",
      a: "Wenaya Clinic propose une large gamme de soins pluridisciplinaires : kinésithérapie, ostéopathie, psychologie clinique, neuropsychologie, nutrition, orthophonie, naturopathie, psychomotricité et thérapies complémentaires. Chaque patient bénéficie d'une évaluation complète pour orienter sa prise en charge vers le ou les spécialistes les plus adaptés à ses besoins.",
    },
    q2: {
      q: "Comment les données collectées sont-elles protégées ?",
      a: "Consultez notre politique de confidentialité pour connaître les finalités de traitement, les destinataires et les modalités d’exercice de vos droits. Contactez notre équipe pour toute question sur le périmètre du programme.",
    },
    q3: {
      q: "Dois-je avoir une ordonnance pour consulter ?",
      a: "Non, une ordonnance n'est pas obligatoire pour consulter nos spécialistes. Cependant, pour certaines prises en charge spécifiques ou pour un remboursement par votre mutuelle, une ordonnance médicale peut être requise. Notre équipe vous accompagne dans les démarches administratives.",
    },
    q4: {
      q: "Quels sont les délais pour obtenir un rendez-vous ?",
      a: "Les délais varient selon la spécialité et l'urgence. En moyenne, un rendez-vous est disponible sous 24 à 72 heures pour une première consultation. Les urgences sont prioritaires. Vous pouvez prendre RDV en ligne, par téléphone ou directement à l'accueil de la clinique.",
    },
    q5: {
      q: "Est-ce que les consultations sont remboursées ?",
      a: "De nombreuses mutuelles et assurances santé prennent en charge tout ou partie de nos consultations. Nous vous recommandons de vérifier auprès de votre assureur. Wenaya vous fournit toutes les pièces justificatives nécessaires (feuille de soins, facture, compte-rendu) pour faciliter votre remboursement.",
    },
    q6: {
      q: "Proposez-vous des consultations en ligne ?",
      a: "Oui, Wenaya propose des téléconsultations en psychologie, nutrition et suivi bien-être. Contactez l'équipe pour connaître les modalités disponibles. Les consultations en kinésithérapie et ostéopathie nécessitent une présence physique.",
    },
    q7: {
      q: "Comment se déroule une première consultation ?",
      a: "Votre première consultation commence par un entretien approfondi pour comprendre vos antécédents, vos symptômes et vos objectifs. Selon la spécialité, des examens cliniques ou des évaluations spécifiques peuvent être réalisés. À l'issue de cette séance, un plan de soins personnalisé vous est proposé.",
    },
    q8: {
      q: "Quels résultats puis-je attendre des soins, et en combien de temps ?",
      a: "Les résultats varient selon la pathologie, sa chronicité et votre engagement dans le parcours de soins. Certains patients ressentent une amélioration dès les premières séances, tandis que d'autres nécessitent un suivi plus long. Votre praticien établit avec vous des objectifs clairs et mesurables, réévalués régulièrement.",
    },
    q9: {
      q: "Comment garantir l'adhésion des collaborateurs en entreprise ?",
      a: "L'adhésion repose sur une approche progressive et non intrusive : communication interne engageante, respect de la confidentialité, formats flexibles (présentiel/digital), et adaptation continue basée sur les retours des collaborateurs. Nous accompagnons également les RH dans la promotion des programmes.",
    },
    q10: {
      q: "Comment s'articule l'intervention avec mon SIRH existant ?",
      a: "Les modalités de partage d'informations et d'intégration dépendent du programme défini avec l'organisation. Consultez notre politique de confidentialité et les conditions du programme pour connaître les règles applicables.",
    },
    q11: {
      q: "Pouvez-vous intervenir hors Casablanca ?",
      a: "Oui, nous intervenons dans tout le Maroc via notre plateforme digitale pour les téléconsultations et le suivi. Pour les interventions en présentiel (ateliers, bilans, conférences), notre équipe peut se déplacer sur site selon vos besoins et votre localisation.",
    },
    q12: {
      q: "Quelle est la flexibilité si nos besoins évoluent ?",
      a: "Nos programmes sont conçus pour évoluer avec vous. Modules ajustables, ajout ou retrait de services, adaptation des formats et des volumes — nous nous adaptons à vos contraintes et à l'évolution de vos besoins, sans pénalité.",
    },
    q13: {
      q: "Quelles sont les modalités de facturation pour les entreprises ?",
      a: "Nous proposons plusieurs modèles : abonnement mensuel par collaborateur, forfait annuel personnalisé ou facturation à l'acte. Un devis détaillé est établi après audit de vos besoins. Facturation électronique avec mentions légales conforme à la réglementation marocaine.",
    },
    q14: {
      q: "Où se situe Wenaya Clinic et quels sont les horaires ?",
      a: `Wenaya Clinic est située au ${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}. ${BUSINESS_INFO.hours.fr}. Un parking est disponible à proximité. La clinique est accessible en transport en commun (tramway, bus).`,
    },
  },
  blog: {
    badge: "Blog",
    heading1: "Analyses",
    heading2: "& Recherche",
    sub: "Découvrez nos articles, conseils d’experts et éclairages sur la santé, les spécialités médicales et le bien-être au quotidien.",
    subLead: "Découvrez nos articles, conseils d’experts et éclairages",
    subAccent: "sur la santé, les spécialités médicales et le bien-être au quotidien.",
    dernierArticle: "Dernier article",
    minLecture: "min de lecture",
    aucunArticle: "Aucun article pour le moment.",
    tous: "Tous",
    aucunDansCategorie: "Aucun article dans cette catégorie.",
    lireArticle: "Lire l'article",
    accueil: "Accueil",
    contenu: "Contenu",
    partager: "Partager",
    copier: "Copier",
    copie: "Copié !",
    articlesConnexes: "Articles connexes",
    retourArticles: "Retour aux articles",
    unavailableTitle: "Article momentanément indisponible",
    unavailableText:
      "Nos actualités sont temporairement inaccessibles. Cet article est peut-être toujours en ligne — merci de réessayer dans quelques instants.",
    relatedHeading: "Découvrez aussi",
    bookSession: "Réservez une séance avec {name}",
    newsletterHeading: "Restez à la pointe de la médecine préventive",
    newsletterSub:
      "Recevez nos derniers articles, recherches et protocoles directement dans votre boîte mail.",
    newsletterBadge: "Newsletter",
    newsletterPlaceholder: "Votre adresse email",
    newsletterBtn: "S'abonner",
  },
  homeBlog: {
    badge: "BLOG",
    heading1: "Nos derniers",
    heading2: "articles.",
    sub: "Retrouvez nos contenus autour de la prévention, de la longévité, de la performance et des problématiques de santé qui comptent au quotidien.",
    voirTous: "Voir tous les articles",
  },
  contact: {
    badge: "Contact",
    heading1: "Prenez",
    heading2: "rendez-vous",
    sub: `Notre équipe est à votre écoute ${BUSINESS_INFO.hours.fr.toLowerCase()}.`,
    adresse: "Adresse",
    telephone: "Téléphone",
    email: "Email",
    horaires: "Horaires",
    addressLine1: BUSINESS_INFO.street,
    addressLine2: `${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
    phone: BUSINESS_INFO.phoneDisplay,
    emailAddr: "contact@wenaya.com",
    hoursWeek: BUSINESS_INFO.hours.fr,
    hoursClosed: "Fermé le dimanche",
    formTitle: "Envoyez-nous un message",
    prenom: "Prénom",
    nom: "Nom",
    emailForm: "Email",
    telephoneForm: "Téléphone",
    message: "Message",
    prenomPlaceholder: "Votre prénom",
    nomPlaceholder: "Votre nom",
    emailPlaceholder: "votre@email.com",
    telPlaceholder: "+212 6 XX XX XX XX",
    messagePlaceholder: "Votre message...",
    envoyer: "Envoyer",
    sending: "Envoi...",
    errorRequired: "Veuillez remplir les champs obligatoires.",
    errorServer: "Erreur serveur",
    errorGeneric: "Une erreur est survenue. Veuillez réessayer.",
    successTitle: "Merci !",
    successMsg:
      "Votre message a bien été envoyé. Nous vous répondrons sous 24h.",
    sessionNotice: "Demande pour",
    sessionPrefill:
      "Bonjour, je souhaite réserver une place pour la séance de groupe :",
    slotNotice: "Créneau demandé :",
    recruitmentLabel: "Recrutement",
    recruitmentJoin: "Rejoindre l'équipe Wenaya",
    recruitmentPrefill:
      "Bonjour, je souhaite rejoindre l'équipe Wenaya en tant que praticien.",
    bookingHeading1: "Demander",
    bookingHeading2: "un rendez-vous",
    bookingSub:
      "Envoyez votre demande à notre équipe. Le rendez-vous sera confirmé après vérification des disponibilités et échange avec vous.",
    bookingFormTitle: "Votre demande",
    bookingCategory: "Quel accompagnement recherchez-vous ?",
    bookingCategoryPlaceholder: "Sélectionnez une option",
    bookingCategories: [
      { value: "assessment", label: "Un bilan Wenaya" },
      { value: "consultation", label: "Une consultation avec un spécialiste" },
      { value: "practice", label: "Une pratique / un soin" },
      { value: "group-session", label: "Une séance ou un atelier" },
      { value: "homecare", label: "Soins à domicile" },
      { value: "unsure", label: "Je ne sais pas encore" },
    ],
    assessmentPrefill: "Bonjour, je souhaite échanger avec votre équipe au sujet d’un bilan Wenaya.",
    bookingDetails: "Précisez votre besoin",
    bookingDetailsPlaceholder:
      "Indiquez la pratique, le spécialiste, la séance ou toute information utile.",
    bookingSubmit: "Envoyer ma demande",
    bookingSuccessMsg:
      "Votre demande a bien été envoyée. Notre équipe vous contactera pour vous orienter et confirmer les prochaines étapes.",
  },
  cookieConsent: {
  "close": "Fermer",
  "title": "Vos préférences de confidentialité",
  "description": "Les cookies nécessaires permettent le fonctionnement du site. La mesure d’audience reste désactivée sans votre accord.",
  "accept": "Accepter la mesure d’audience",
  "decline": "Refuser",
  "privacy": "Politique de confidentialité"
},
  conditions: {
    badge: "Légal",
    heading1: "Conditions Générales",
    heading2: "d'Utilisation",
    sections: [
      "Mentions Légales",
      "Définitions",
      "Utilisation de la Plateforme",
      "Fonctionnement et Paiement du Service",
      "Propriété Intellectuelle",
      "Contenu des CGU",
      "Traitement des Données à Caractère Personnel",
      "Adhésion aux CGU",
    ],
    lastUpdate: "Mise à jour le 20/08/2024",
    content: {
      legalNotices:
        "L'édition du site web www.wenaya.ma et de l'application mobile Wenaya (tous deux désignés ci-après « Plateforme ») ainsi que la SAAS partners.wenaya.com, l'hébergement de la Plateforme et le traitement de ses données sont assurés par la société Wenaya Technology, Société À Responsabilité Limitée, au capital social de 200.000,00 Dhs, dont le Siège Social est sis à 7 RUE AHMED TOUKI ETG 2 APT 10 20000 CASABLANCA, immatriculée au Registre de Commerce de Casablanca sous le n° 615117, dûment représentée à l'effet des présentes par son Gérant (ci-après dénommée « Wenaya Technology »).",
      definitions:
        "Les CGU ont pour objet de définir les modalités et conditions dans lesquelles Wenaya Technology met sa Plateforme à la disposition des Membres. Les présentes CGU s'appliquent à tout accès ou utilisation de la Plateforme et de ses informations par toute personne Membre ou non Membre.\n\nDans le cadre des présentes CGU, on entend par :\n\nUtilisateur(s) : Toute(s) personne(s) qui bénéficie des Services de Wenaya Technology à travers sa Plateforme, que ce soit pour son propre compte ou pour le compte d'autres personnes.\n\nBénéficiaire(s) : Toute(s) personne(s) physique proche de l'Utilisateur et qui bénéficie des Services de Wenaya Technology à travers le compte personnel de ce dernier sur la Plateforme et sous la responsabilité de celui-ci.\n\nContrat : Le Contrat d'Intermédiation en Matière de Prestations Paramédicales conclu entre Wenaya Technology et l'Utilisateur ou bien entre Wenaya Technology et le Praticien, servant de cadre juridique à la relation contractuelle entre les Parties.\n\nService(s) : Le(s) service(s) d'intermédiation en matière de prestations paramédicales rendu(s) par Wenaya Technology à l'Utilisateur et au Praticien conformément aux stipulations du Contrat.\n\nPrestation(s) Paramédicale(s) : Toutes prestations dispensées par les professionnels paramédicaux dans les conditions édictées par la loi n° 45-13 relative à l'exercice des professions de rééducation, de réadaptation et de réhabilitation fonctionnelle, ainsi que tous types de soins infirmiers dispensés par les infirmières et infirmiers dans les conditions édictées par la loi n° 43-13 relative à l'exercice des professions infirmières.\n\nPraticien(s) : Toute personne physique qui dispense les Prestations Paramédicales susvisées au profit des Utilisateurs et Bénéficiaires du Service.\n\nMembre(s) : Toute personne qui bénéficie des Services de Wenaya Technology à travers la Plateforme et conformément au Contrat, en l'occurrence les Utilisateurs, les Bénéficiaires et les Praticiens.\n\nNon Membre(s) : Toute personne qui a accès à la Plateforme et/ou utilise les Services de Wenaya Technology à travers celle-ci.\n\nPlateforme : L'application mobile WENAYA, ainsi que ses extensions, mises à jour, et portages sur tous supports, dont le fonctionnement est détaillé dans les présentes CGU et le manuel d'utilisateur.\n\nDonnées à caractère personnel : Toutes données à caractère personnel sur les Utilisateurs, les Bénéficiaires et le Praticien que Wenaya Technology sera amenée à récolter dans le cadre du Contrat et pour garantir la bonne exécution du Service tel que défini au Contrat.\n\nTarification des Services : La liste des Prestations Paramédicales objet de l'intermédiation de WENAYA, et les tarifs applicables pour chaque Prestation selon ses conditions d'exécution.",
      platformUsage:
        "Pour devenir Membre de la Plateforme, outre la conclusion du Contrat avec WENAYA, tout internaute ou mobinaute doit créer un compte sur la Plateforme afin de pouvoir y accéder. Lors de son inscription, le Membre s'engage à fournir des informations exactes, sincères et à jour. Le Membre devra en outre procéder à une vérification régulière des informations le concernant afin d'en conserver l'exactitude.\n\nLe Membre doit ainsi fournir impérativement une adresse e-mail valide, à travers laquelle Wenaya Technology lui adressera une confirmation de création de compte. Une même adresse e-mail ne peut être utilisée plusieurs fois pour créer plusieurs comptes sur la Plateforme. Toute communication réalisée par Wenaya Technology et ses partenaires à travers l'adresse e-mail précitée est en conséquence réputée avoir été réceptionnée et lue par le Membre. Ce dernier s'engage donc à consulter régulièrement les messages reçus à l'adresse e-mail communiquée et, le cas échéant, à y répondre dans un délai raisonnable.\n\nChaque Membre est entièrement responsable de la protection du mot de passe qu'il a choisi. Il est encouragé à utiliser des mots de passe complexes. En cas d'oubli de mot de passe, il a la possibilité d'en générer un nouveau. Le mot de passe constitue la garantie de la confidentialité des informations contenues dans son compte et il est interdit au Membre de le transmettre ou de le communiquer à un tiers, étant entendu que Wenaya Technology ne demandera jamais à un Membre de lui communiquer son mot de passe. À défaut, Wenaya Technology ne pourra être tenue pour responsable des accès non autorisés aux comptes de ses Membres.\n\nWenaya Technology se réserve le droit exclusif de supprimer éventuellement le compte d'un Membre dans l'un des cas suivants : Si le Membre contrevient aux stipulations des présentes CGU ; Si le compte demeure inactif pendant une durée de six (6) mois consécutifs ; Si le Contrat entre Wenaya Technology et le Membre est rompu pour quelle cause que ce soit ; Si le Membre intente toute voie de recours pour quelque motif que ce soit à l'encontre de WENAYA TECHNOLOGY. Ladite suppression ne sera pas susceptible de constituer un dommage pour le Membre exclu qui ne pourra prétendre à aucune indemnité de ce fait.\n\nChaque Membre est libre de supprimer son compte. Pour ceci, le Membre doit contacter WENAYA, via un e-mail ou autre formule de contact disponible sur la Plateforme, et lui indiquer clairement qu'il souhaite supprimer son compte. Sans préjudice des stipulations relatives à la protection des données à caractère personnel, aucune récupération par le Membre de ses données ne sera alors possible.",
      serviceAndPayment:
        "Le fonctionnement de la Plateforme dans des conditions optimales nécessite entre autres la connexion au réseau Internet, l'activation de la géolocalisation en temps réel pendant toute la durée de la connexion au compte du Membre, et la communication de certaines Données à caractère personnel. À cet effet, le Membre autorise expressément Wenaya Technology à recueillir et conserver sa géolocalisation et autres Données à caractère personnel pour assurer la qualité et la pérennité de son Service.\n\nÀ la fin de l'intervention d'un Praticien au profit de l'Utilisateur ou au profit d'un Bénéficiaire, l'Utilisateur pourra attribuer au Praticien une note relative à la qualité de l'intervention. Ladite note permettra à Wenaya Technology d'améliorer la qualité de son Service.\n\nPour le paiement de son Service à travers la Plateforme, Wenaya Technology fournit au Membre un espace sécurisé pour saisir ses coordonnées bancaires et autres données nécessaires à toute transaction. Il revient au Membre de s'assurer qu'il se connecte à la Plateforme à travers un environnement sûr.\n\nWenaya Technology prend toutes les mesures raisonnables et nécessaires pour assurer à son niveau le bon fonctionnement, la sécurité et l'accessibilité de la Plateforme à tout moment. En cas d'indisponibilité de la Plateforme, Wenaya Technology effectura toutes les diligences nécessaires afin que la Plateforme soit de nouveau opérationnelle dans les plus brefs délais. L'obligation de Wenaya Technology à cet effet est une obligation de moyen.\n\nLa responsabilité de Wenaya Technology ne peut être engagée en raison d'une indisponibilité technique de la Plateforme, qu'elle soit due notamment à un cas de force majeure, à une restriction d'accès, à une maintenance, à une mise à jour, à une intervention de l'hébergeur, à une grève, à une panne de réseau ou de la géolocalisation, à une coupure d'alimentation électrique, à une mauvaise configuration ou utilisation du périphérique du Membre, ou à tout facteur indépendant de la volonté ou du contrôle de WENAYA. Par conséquent, aucun Membre ne pourra se prévaloir d'un dommage et ne pourra prétendre à aucune indemnité.",
      intellectualProperty:
        "La structuration de la Plateforme, mais aussi les textes, graphiques, images, photographies, sons, vidéos, bases de données, code source, applications informatiques, etc. qui le composent ou qui sont accessibles via la Plateforme sont la propriété de Wenaya Technology et de leurs ayant droits respectifs et sont protégés comme tels par la législation en vigueur en matière de propriété intellectuelle.\n\nToute représentation, reproduction, adaptation ou exploitation partielle ou totale des contenus, marques déposées et services proposés par la Plateforme, par quelque procédé que ce soit, sans l'autorisation préalable, expresse et écrite de Wenaya Technology et autres ayant droits, est strictement interdite.\n\nChaque Membre se voit octroyer un droit limité d'accès, d'utilisation et d'affichage de la Plateforme et de son contenu. Ce droit est accordé à titre non exclusif, non transférable et ne peut être utilisé que dans le cadre du Contrat.\n\nIl est interdit au Membre d'introduire des données sur la Plateforme qui modifieraient ou qui seraient susceptibles d'en altérer le contenu, l'apparence, ou le fonctionnement. Wenaya Technology se réserve le droit d'employer toutes voies de recours pour faire cesser tout agissement contrevenant aux dispositions du présent article.",
      cguContent:
        "Les stipulations des présentes CGU peuvent être modifiées à tout moment à l'entière discrétion de WENAYA. Les Membres sont notifiés de chaque mise à jour des présentes CGU à travers la Plateforme et disposent dès lors d'un délai de sept (7) jours pour supprimer leur compte en cas de non adhésion à ladite mise à jour, délai durant lequel ce sont les dernières stipulations en vigueur auxquelles a adhéré le Membre qui restent en vigueur. À l'expiration du délai précité et si Wenaya Technology n'a pas reçu de réponse de la part du Membre, ce dernier sera considéré comme ayant pleinement accepté sans aucune réserve les nouvelles stipulations contractuelles.\n\nEn cas de violation des CGU par un Membre, WENAYA se réserve le droit de prendre des mesures de sanction et de réparation adaptées. WENAYA se réserve notamment le droit de refuser au Membre tout accès à la Plateforme ou à ses Services temporairement ou définitivement. Ces mesures peuvent être prises sans indication de motif et sans préavis. Elles ne peuvent pas engager la responsabilité de WENAYA ou donner lieu à une quelconque forme d'indemnisation.",
      personalData:
        "Les informations et Données à caractère personnel recueillies par Wenaya Technology à travers la Plateforme font l'objet d'un traitement destiné à assurer en tout temps le fonctionnement optimal du Service et la protection des intérêts de WENAYA, ce qui implique leur collecte, conservation, adaptation, communication, interconnexion, suppression, et de manière générale tout traitement prévu par la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, déclaré auprès et autorisé par la CNDP. Les destinataires desdites Données sont la société Wenaya Technology ainsi que ses sous-traitants.\n\nConformément à la loi n° 09-08 précitée, chaque Membre dispose d'un droit d'accès, de rectification et d'opposition au traitement des informations qui le concernent, qu'il peut exercer à tout moment en adressant un courrier électronique à support@wenaya.com, en envoyant un courrier recommandé à l'adresse de la société Wenaya Technology, ou bien en prenant contact via le formulaire de contact disponible dans la Plateforme.\n\nWenaya Technology s'engage à garder comme strictement confidentielles toutes les Données à caractère personnel collectées, et à ce que les droits de chaque Membre soient préservés conformément aux dispositions de la loi n° 09-08 en matière de protection des données personnelles.",
      cguAcceptance:
        "Le Membre reconnaît avoir pris connaissance des termes des présents CGU et du Contrat avant de créer son compte et d'utiliser la Plateforme. Il assure à Wenaya Technology avoir pris tout le temps de bien les étudier, avoir pris toutes ses dispositions afin de bien comprendre la portée des engagements et responsabilités des Parties et – s'il s'agit d'un Utilisateur – avoir mis les Bénéficiaires au même niveau d'information que lui-même. Le consentement du Membre aux stipulations des présentes est libre et éclairé et – s'il s'agit d'un Utilisateur – engage également les Bénéficiaires sous sa responsabilité.\n\nLes dispositions des présentes CGU s'appliquent également à toute personne non Membre qui accède à la Plateforme et/ou bénéficie des services de Wenaya Technology à travers celle-ci.",
    },
  },
  confidentialite: {
    "badge": "Légal",
    "heading1": "Politique",
    "heading2": "de Confidentialité",
    "sections": [
      "1. Introduction",
      "2. Collecte des données",
      "3. Utilisation des données",
      "4. Fondements du traitement",
      "5. Partage des données",
      "6. Sécurité des données",
      "7. Durée de conservation des données",
      "8. Vos droits",
      "9. Cookies et technologies similaires",
      "10. Modifications de la politique de confidentialité",
      "11. Contact"
    ],
    "lastUpdate": "Dernière mise à jour : 15 novembre 2026",
    "content": {
      "intro": "Cette politique explique les traitements de données liés au site et aux services Wenaya Technology. Les informations propres à une demande sont précisées dans le formulaire concerné. La consultation de cette page ne vaut pas consentement à des traitements facultatifs.",
      "collectedData": "Nous collectons des informations personnelles dans les cas suivants : lors de votre inscription sur notre plateforme, lors de l'utilisation de nos services (prise de rendez-vous, paiements, etc.), et lors de vos interactions avec notre équipe support. Les données collectées peuvent inclure : nom et prénom, adresse e-mail, numéro de téléphone, informations de facturation, informations sur les rendez-vous, et données de santé partagées dans le cadre des services thérapeutiques (avec votre consentement explicite).",
      "purposes": "Les informations que nous collectons sont utilisées pour : vous fournir les services demandés, gérer vos rendez-vous et interactions avec les thérapeutes, faciliter la facturation et les paiements sécurisés, améliorer l'expérience utilisateur sur notre plateforme, et vous informer des mises à jour de la plateforme, des nouveaux services ou des changements dans nos politiques.",
      "legalBasis": "Nous collectons et traitons vos données sur la base de l'exécution du contrat de services, de votre consentement explicite, de nos obligations légales, et de notre intérêt légitime à améliorer nos services.",
      "sharing": "Les informations nécessaires au traitement de votre demande peuvent être transmises à l’équipe Wenaya concernée, aux professionnels impliqués et aux prestataires intervenant dans le service demandé. Vous pouvez contacter Wenaya pour connaître les destinataires concernés par votre demande.",
      "security": "Pour connaître les mesures de protection et les conditions d’hébergement applicables à votre demande, contactez Wenaya. Les informations utiles à votre parcours peuvent être précisées avec l’équipe concernée.",
      "retention": "Nous conservons vos données personnelles aussi longtemps que nécessaire pour vous fournir nos services, et pour répondre à nos obligations légales et contractuelles.",
      "rights": "Conformément aux réglementations en vigueur, vous disposez des droits suivants : droit d'accès à vos informations, droit de rectification des données incorrectes ou incomplètes, droit à l'effacement de vos informations (sauf si celles-ci sont nécessaires à la fourniture de nos services), et droit d'opposition à l'utilisation de vos données à des fins de marketing direct.",
      "cookies": "Les cookies nécessaires assurent le fonctionnement du site. La mesure d’audience est facultative et reste désactivée tant que vous ne l’acceptez pas. Vous pouvez accepter, refuser ou modifier votre choix via « Préférences cookies » en bas de page. Le consentement à la mesure d’audience est distinct du traitement d’une demande envoyée par formulaire.",
      "contactConf": "Pour toute question ou demande concernant cette politique de confidentialité, vous pouvez nous contacter à l'adresse suivante : privacy@wenayatechnology.com",
      "policyChanges": "Cette politique peut être mise à jour pour refléter les évolutions du site ou des services. La date de mise à jour figure sur cette page."
    }
  },
  pratiques: {
    hero: {
      title1: "Nos",
      title2: "Pratiques",
      sub: "Kinésithérapie, ostéopathie, psychologie, nutrition et plus — une approche intégrée pour votre santé.",
    },
    cta: "Prendre rendez-vous",
    search: "Rechercher une pratique…",
    filters: {
      childDevelopment: "Développement de l’enfant",
      all: "Toutes",
      manualTherapies: "Santé physique & mouvement",
      mentalHealth: "Santé mentale & cognitive",
      nutrition: "Nutrition & santé métabolique",
      holisticWellness: "Performance & bien-être",
      soins: "Soins",
    },
    count: "pratiques",
    pagination: {
      loading: "Chargement…",
      loadMore: "Afficher plus",
      retry: "Réessayer",
      end: "Vous avez vu toutes les pratiques.",
      empty: "Aucune pratique n’est disponible pour le moment.",
    },
    items: [
      {
        title: "Kinésithérapie",
        desc: "Rééducation fonctionnelle, thérapie manuelle et soins post-opératoires pour retrouver votre mobilité et soulager vos douleurs.",
      },
      {
        title: "Ostéopathie",
        desc: "Approche manuelle globale pour traiter les dysfonctions musculo-squelettiques et rétablir l'équilibre du corps.",
      },
      {
        title: "Psychologie Clinique",
        desc: "Thérapies cognitivo-comportementales (TCC), gestion du stress, anxiété et accompagnement émotionnel personnalisé.",
      },
      {
        title: "Neuropsychologie",
        desc: "Bilan et rééducation cognitive pour les troubles de la mémoire, de l'attention et des fonctions exécutives.",
      },
      {
        title: "Nutrition",
        desc: "Rééquilibrage alimentaire, suivi métabolique et nutrition de précision pour une santé optimale et durable.",
      },
      {
        title: "Orthophonie",
        desc: "Prise en charge des troubles de la communication, du langage oral et écrit, et de la déglutition.",
      },
      {
        title: "Naturopathie",
        desc: "Approche holistique combinant hygiène de vie, phytothérapie et conseils en micronutrition pour renforcer vos capacités d'auto-guérison.",
      },
      {
        title: "Psychomotricité",
        desc: "Accompagnement des troubles du développement moteur et psychomoteur chez l'enfant, l'adolescent et l'adulte.",
      },
      {
        title: "Thérapies Complémentaires",
        desc: "Sophrologie, hypnose, relaxation et médecines douces pour un bien-être global et une approche préventive.",
      },
    ],
    detail: {
      eyebrow: "Pratique",
      back: "Toutes les pratiques",
      specialistsOverline: "Les spécialistes",
      specialistsTitle: "Spécialistes en {title}",
      professionalsLabel: "Professionnels pour cette pratique",
      professionalsAnchor: "Voir les professionnels en {title}",
      bookingTitle: "Besoin d'un accompagnement personnalisé ?",
      bookingSub:
        "Choisissez un spécialiste Wenaya correspondant à votre besoin et prenez rendez-vous.",
      bookingCta: "Voir les spécialistes",
      bookingCtaBook: "Prendre rendez-vous",
      bookingCtaChoose: "Choisir un spécialiste",
      relatedOverline: "Continuer l'exploration",
      relatedTitle: "Autres pratiques à découvrir",
    },
  },
  seanceDeGroupe: {
    breadcrumb: "Séances de groupe",
    hero: {
      title: "Cours & Ateliers",
      title1: "Séances de groupe chez",
      title2: "Wenaya",
      badge: "Cours & Ateliers",
      intro:
        "Wenaya propose à Casablanca des séances collectives de santé et de bien-être encadrées par ses professionnels, en complément des consultations individuelles.",
    },
    cta: "Réserver une place",
    crossToPratiques:
      "Besoin d’un accompagnement individuel ? Découvrez nos pratiques.",
    crossFromPratiques:
      "Vous préférez une expérience collective ? Découvrez nos séances de groupe.",
    list: {
      title: "Nos séances de groupe",
      sub: "Des ateliers et cours collectifs animés par nos spécialistes, pour chaque moment de votre vie.",
      cta: "Réserver une place",
      loading: "Chargement des séances…",
      unavailable: "Les séances sont momentanément indisponibles.",
      retry: "Réessayer",
      empty: "Aucune séance de groupe n’est disponible pour le moment.",
    },
    benefits: {
      title: "Pourquoi participer ?",
      sub: "Des bienfaits concrets, dans un cadre collectif encadré par des professionnels de santé.",
      items: {
        cadre: {
          title: "Encadrées par des professionnels",
          desc: "Chaque séance est animée par un spécialiste Wenaya (praticien, sophrologue, préparateur physique).",
        },
        groupe: {
          title: "La motivation du groupe",
          desc: "Pratiquer à plusieurs renforce la régularité et le plaisir de progresser ensemble.",
        },
        prevention: {
          title: "Une approche préventive",
          desc: "Gestion du stress, respiration, posture et nutrition : des habitudes qui protègent votre santé au long cours.",
        },
        access: {
          title: "Accessibles à tous les niveaux",
          desc: "Des formats adaptés aux débutants comme aux plus expérimentés, dans un cadre bienveillant.",
        },
      },
    },
    formats: {
      title: "Formats & organisation",
      items: {
        semana: {
          title: "Cours hebdomadaires",
          desc: "Jiu Jitsu Brésilien et Yoga Prénatal se déclinent en créneaux réguliers, tous niveaux.",
        },
        ateliers: {
          title: "Ateliers ponctuels",
          desc: "Sophrologie, nutrition et breathwork sont proposés sous forme d’ateliers collectifs de relaxation, de gestion du stress et de pratique.",
        },
        groupes: {
          title: "Petits groupes",
          desc: "Un encadrement de proximité qui permet à chacun de progresser à son rythme.",
        },
        enPresentiel: {
          title: "En présentiel à Casablanca",
          desc: "Les séances se déroulent au centre Wenaya et se combinent à vos consultations individuelles.",
        },
      },
    },
    booking: {
      title: "Comment réserver ?",
      sub: "Réserver une place est simple et se fait en quelques minutes.",
      items: {
        contact: {
          title: "Prendre contact",
          desc: "Appelez-nous ou écrivez-nous pour connaître les créneaux disponibles et le déroulé des séances.",
        },
        appoint: {
          title: "Planifier votre séance",
          desc: "Choisissez l’atelier ou le cours qui vous correspond et fixez votre première séance.",
        },
        guidance: {
          title: "Être accompagné",
          desc: "Notre équipe vous guide dans le choix du format le plus adapté à vos objectifs.",
        },
      },
      cta: "Prendre rendez-vous",
    },
    faq: {
      title: "Questions fréquentes",
      items: {
        q1: {
          q: "Les séances de groupe remplacent-elles les consultations individuelles ?",
          a: "Non. Les séances collectives complètent vos consultations individuelles. Elles permettent de pratiquer régulièrement dans un cadre de groupe, encadré par les professionnels Wenaya.",
        },
        q2: {
          q: "Les cours sont-ils adaptés aux débutants ?",
          a: "Oui. Les formats sont proposés tous niveaux (Yoga Prénatal, Pilates & Posture, Jiu Jitsu Brésilien) ou sont des ateliers collectifs accessibles à tous (Sophrologie, Nutrition, Breathwork).",
        },
        q3: {
          q: "Dois-je réserver à l’avance ?",
          a: "Les places en séances de groupe sont limitées pour garantir un encadrement de qualité. Nous vous recommandons de réserver à l’avance.",
        },
        q4: {
          q: "Où se déroulent les séances ?",
          a: "Les séances collectives se déroulent au centre Wenaya à Casablanca, en complément de vos soins individuels.",
        },
      },
    },
    detail: {
      back: "Retour aux séances de groupe",
      unavailableTitle: "Cette séance est momentanément indisponible.",
      unavailableMessage: "Les détails et les créneaux de réservation n'ont pas pu être chargés. Réessayez dans un instant.",
      bookCta: "Réserver une place",
      bookingNote:
        "Appelez-nous ou écrivez-nous pour connaître les créneaux disponibles et le déroulé des séances.",
      typeWeekly: "Cours collectif",
      typeWorkshop: "Atelier collectif",
      typeGeneric: "Séance de groupe",
      whatTitle: "La séance",
      audienceTitle: "Pour qui ?",
      formatTitle: "Format",
      locationTitle: "Lieu",
      coachTitle: "Coach",
      nextTitle: "Prochaine séance",
      durationTitle: "Durée",
      priceTitle: "Prix",
      priceFirstUsePrefix: "Première séance à",
      slotCountLabel: "séance(s) à venir",
      relatedTitle: "Autres séances de groupe",
      relatedSub: "Découvrez les autres ateliers et cours collectifs Wenaya.",
      ctaEyebrow: "Réserver",
      ctaHeading: "Prêt(e) à rejoindre la séance ?",
      viewAll: "Voir toutes les séances",
      panelEyebrow: "Réserver",
      panelSub: "Choisissez un créneau disponible pour cette séance de groupe.",
      dateLabel: "Date",
      timeLabel: "Horaire",
      timeHint: "Choisissez un horaire",
      datePrevAria: "Dates précédentes",
      dateNextAria: "Dates suivantes",
      selectionHint: "Sélectionnez un horaire pour continuer.",
      payLaterCta: "Réservez maintenant et payez plus tard",
      payLaterHint:
        "Demande de participation — notre équipe confirme votre place.",
      payOnlineCta: "Réserver et payer en ligne",
      payOnlineNote: "Paiement en ligne bientôt disponible.",
      noAvailability: "Aucun créneau disponible pour le moment.",
      bookingChecking: "Vérification de votre session…",
      bookingSubmitting: "Envoi de votre demande…",
      bookingRetry: "Réessayer",
      bookingErrorTitle: "La demande n'a pas pu être envoyée.",
      bookingErrorSession:
        "Votre session a expiré. Reconnectez-vous puis réessayez.",
      bookingErrorSlot:
        "Ce créneau n'est plus disponible. Choisissez-en un autre.",
      bookingErrorFeed:
        "Les créneaux sont momentanément indisponibles. Réessayez dans un instant.",
      bookingErrorGeneric: "Une erreur est survenue. Réessayez.",
      bookingErrorGroupFull: "Cette séance de groupe est complète. Veuillez choisir une autre séance.",
      bookingErrorAlreadyJoined: "Vous êtes déjà inscrit(e) à cette séance.",
      bookingErrorUncertainTitle:
        "Nous n'avons pas pu confirmer votre inscription.",
      bookingErrorUncertain:
        "Votre demande a peut-être déjà été prise en compte, mais la confirmation n'a pas abouti.",
      bookingErrorUncertainAction:
        "Vérifiez vos séances réservées ou contactez-nous avant de réessayer.",
      bookingDoneTitle: "Demande envoyée.",
      bookingDoneText:
        "Votre demande de réservation a bien été transmise. Notre équipe vous recontacte pour confirmer la séance.",
    },
  },
  produits: {
    collection: {
      eyebrow: "LA COLLECTION WENAYA",
      headingFirst: "Inspiré par la nature.",
      headingSecond: "Guidé par la science.",
      subtitle: "Une sélection dédiée à votre santé, votre bien-être et votre longévité.",
      motion: "Mouvement",
      sortLabel: "Trier les produits",
      removeFilter: "Retirer le filtre",
      cta: "Découvrir la collection",
      playVideo: "Lire la vidéo d’arrière-plan",
      pauseVideo: "Mettre la vidéo d’arrière-plan en pause",
      catalogue: "La collection",
      oneProduct: "produit",
      finishFilters: "Terminé",
      buyShort: "Acheter",
      defaultOrder: "Ordre de la collection",
    },
    hero: {
      title1: "Nos",
      title2: "Produits",
      sub: "Des produits de santé, bien-être et longévité soigneusement sélectionnés par nos spécialistes pour votre bien-être.",
    },
    search: "Rechercher un produit…",
    back: "Retour aux produits",
    filters: {
      all: "Tous",
      supplements: "Compléments",
      devices: "Appareils",
      wearables: "Objets connectés",
      skincare: "Soins",
      programs: "Programmes",
      goals: "Objectifs de santé",
      categories: "Catégories",
      topics: "Sujets",
      noOptions: "Aucune option disponible pour le moment.",
      sort: "Trier",
      clearAll: "Tout effacer",
      goalLabels: {
        longevity: "Longévité",
        sleep: "Sommeil",
        stress: "Stress",
        recovery: "Récupération",
        skin: "Peau",
        heart: "Cœur",
        energy: "Énergie",
        brain: "Cerveau",
      },
      topicLabels: {
        magnesium: "Magnésium",
        "omega-3": "Oméga-3",
        glucose: "Glucose",
        collagen: "Collagène",
        peptides: "Peptides",
        "sleep-tracking": "Suivi sommeil",
        "heart-rate": "Fréquence cardiaque",
        meditation: "Méditation",
        breathwork: "Respiration",
        vitamins: "Vitamines",
        supplements: "Compléments",
        nutrition: "Nutrition",
        antioxidants: "Antioxydants",
        fitness: "Fitness",
        protein: "Protéines",
        probiotics: "Probiotiques",
        hydration: "Hydratation",
        recovery: "Récupération",
      },
    },
    sort: {
      bestRated: "Mieux notés",
      priceLow: "Prix croissant",
      priceHigh: "Prix décroissant",
      newest: "Nouveautés",
      mostPopular: "Populaires",
    },
    count: "produits",
    cta: "En savoir plus",
    reviews: "Avis",
    visitWebsite: "Visiter le site",
    writeReview: "Écrire un avis",
    products: "Produits",
    noReviews:
      "Aucun avis pour le moment — soyez le premier à donner votre avis !",
    noProducts: "Aucun produit ne correspond à vos critères.",
    catalogueEmpty: "La boutique ne propose aucun produit pour le moment.",
    catalogueUnavailable: "La boutique est temporairement indisponible.",
    catalogueStale: "Impossible d’actualiser la boutique. Voici les derniers résultats disponibles.",
    catalogueRetry: "Réessayer",
    quickAdd: "Ajouter",
    zoomLabel: "Agrandir",
    infographicZoom: "Agrandir l’infographie",
    codShort: "Paiement en espèces à la livraison.",
    mediaUnavailable: "Image indisponible",
    filterToggle: "Filtres",
    gallery: "Photos du produit",
    previousImage: "Photo précédente",
    nextImage: "Photo suivante",
    openZoom: "Agrandir la photo",
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    closeDialog: "Fermer",
    notFound: "Produit introuvable.",
    filter: "Filtrer",
    category: "Catégorie",
    rating: "Note",
    status: "Statut",
    related: "Produits similaires",
    detail: {
      brandProducts: (brand: string) => `Produits ${brand}`,
      viewAllBrand: "Voir tous les produits",
      addToCart: "Ajouter au panier",
      addedToCart: "Ajouté au panier",
      viewCart: "Voir le panier",
      buyNow: "Acheter maintenant",
      externalLink: "Visiter le site",
      availability: {
        in_stock: "En stock",
        out_of_stock: "Rupture de stock",
        pre_order: "Précommande",
        limited: "Stock limité",
      },
      availabilityDot: {
        in_stock: "●",
        out_of_stock: "●",
        pre_order: "●",
        limited: "●",
      },
      brand: "Marque",
      quantity: "Quantité",
      decreaseQuantity: "Diminuer la quantité",
      increaseQuantity: "Augmenter la quantité",
      benefits: "Bienfaits",
      specifications: "Caractéristiques",
      ingredients: "Ingrédients",
      noCommerceInfo:
        "Informations de commande non disponibles pour le moment.",
      websiteLink: "Site officiel →",
      viewAccount: "Voir mon compte",
      continueShopping: "Continuer mes achats",
    },
    items: [
      {
        slug: "wenaya-longevity-protocol",
        title: "Protocole Longévité Wenaya",
        desc: "Un protocole personnalisé de 12 semaines basé sur votre analyse biomarqueurs, conçu pour optimiser la santé cellulaire et ralentir le vieillissement.",
        category: "programs",
        goals: ["longevity", "energy"],
        topics: ["supplements"],
        rating: 4.8,
        reviews: 24,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "tecar-therapy-device",
        title: "Appareil TECAR Thérapie",
        desc: "Appareil professionnel à transfert énergétique capacitif et résistif pour la régénération tissulaire, le soulagement de la douleur et la récupération.",
        category: "devices",
        goals: ["recovery"],
        topics: ["recovery"],
        rating: 4.9,
        reviews: 18,
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "oura-ring-gen-4",
        title: "Oura Ring Gen 4",
        desc: "Bague connectée avancée pour le suivi du sommeil, de la récupération et de l'activité. Compatible avec votre tableau de bord Wenaya.",
        category: "wearables",
        goals: ["sleep", "recovery", "energy"],
        topics: ["sleep-tracking", "heart-rate"],
        rating: 4.6,
        reviews: 42,
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "wenaya-skin-health-kit",
        title: "Kit Santé Peau Wenaya",
        desc: "Pack de soins topiques et oraux à base d'antioxydants, peptides et boosters de collagène pour une peau éclatante et jeune.",
        category: "skincare",
        goals: ["skin"],
        topics: ["collagen", "peptides"],
        rating: 4.7,
        reviews: 31,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "magnesium-glycinate-complex",
        title: "Complexe Glycinate de Magnésium",
        desc: "Supplément de magnésium hautement biodisponible pour la récupération musculaire, la réduction du stress et un sommeil profond.",
        category: "supplements",
        goals: ["sleep", "stress", "recovery"],
        topics: ["magnesium"],
        rating: 4.5,
        reviews: 87,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "wenaya-stress-recovery-program",
        title: "Programme Récupération Stress Wenaya",
        desc: "Un programme guidé de 6 semaines combinant exercices de respiration, soutien nutritionnel et coaching hebdomadaire.",
        category: "programs",
        goals: ["stress", "recovery"],
        topics: ["meditation", "breathwork"],
        rating: 4.9,
        reviews: 15,
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "continuous-glucose-monitor",
        title: "Capteur de Glucose Continu",
        desc: "Capteur de glucose en temps réel avec des analyses personnalisées. Comprenez l'impact de votre alimentation sur votre énergie et votre sommeil.",
        category: "devices",
        goals: ["energy", "heart"],
        topics: ["glucose"],
        rating: 4.4,
        reviews: 53,
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "omega-3-marine-complex",
        title: "Complexe Oméga-3 Marin",
        desc: "Oméga-3 ultra-pur issu de poissons sauvages. Soutient la santé cardiaque, la fonction cérébrale et le contrôle de l'inflammation.",
        category: "supplements",
        goals: ["heart", "brain"],
        topics: ["omega-3"],
        rating: 4.6,
        reviews: 64,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "wenaya-sleep-optimization-kit",
        title: "Kit Optimisation Sommeil Wenaya",
        desc: "Un système complet : masque lesté, lotion au magnésium, mélange adaptogène et guide de suivi du sommeil.",
        category: "skincare",
        goals: ["sleep"],
        topics: ["magnesium", "sleep-tracking"],
        rating: 4.3,
        reviews: 29,
        image:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "whoop-5-0-band",
        title: "Whoop 5.0 Band",
        desc: "Appareil connecté avancé avec suivi de l'effort, de la récupération et du sommeil. Recommandations personnalisées quotidiennes.",
        category: "wearables",
        goals: ["recovery", "sleep", "energy"],
        topics: ["heart-rate", "sleep-tracking"],
        rating: 4.7,
        reviews: 76,
        image:
          "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "now-foods",
        title: "NOW Foods",
        desc: "Compléments alimentaires familiaux depuis 1968. NOW Foods offre une large gamme de suppléments de qualité à prix abordables.",
        category: "supplements",
        goals: ["longevity", "energy"],
        topics: ["vitamins", "supplements"],
        rating: 4.8,
        reviews: 37,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "biogena",
        title: "Biogena",
        desc: "Micronutriments premium directement du fabricant, adaptés à vos besoins individuels. Des compléments basés sur la recherche scientifique.",
        category: "supplements",
        goals: ["longevity", "energy", "recovery"],
        topics: ["supplements", "vitamins"],
        rating: 4.9,
        reviews: 114,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "thorne",
        title: "Thorne",
        desc: "Compléments haut de gamme et tests de santé validés cliniquement. Utilisés par les athlètes et praticiens de santé du monde entier.",
        category: "supplements",
        goals: ["longevity", "recovery", "brain"],
        topics: ["supplements", "vitamins"],
        rating: 4.8,
        reviews: 43,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "koro",
        title: "KoRo",
        desc: "Snacking sain et durable : fruits secs, noix et super-aliments en direct des producteurs. Des ingrédients naturels sans compromis.",
        category: "supplements",
        goals: ["energy", "heart"],
        topics: ["nutrition", "antioxidants"],
        rating: 4.7,
        reviews: 20,
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "esn",
        title: "ESN",
        desc: "Nutrition sportive premium pour la performance et la longévité. Protéines, barres et suppléments pour la récupération.",
        category: "supplements",
        goals: ["recovery", "energy"],
        topics: ["protein", "fitness"],
        rating: 4.7,
        reviews: 57,
        image:
          "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "blackroll",
        title: "BLACKROLL",
        desc: "Rouleaux de massage et outils fascia professionnels pour la mobilité et la récupération musculaire.",
        category: "devices",
        goals: ["recovery"],
        topics: ["recovery", "fitness"],
        rating: 4.7,
        reviews: 55,
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "norsan",
        title: "NORSAN",
        desc: "Oméga-3 norvégiens pour la santé cardiovasculaire, la fonction cérébrale et le contrôle de l'inflammation.",
        category: "supplements",
        goals: ["heart", "brain"],
        topics: ["omega-3", "supplements"],
        rating: 4.7,
        reviews: 36,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "natugena",
        title: "NatuGena",
        desc: "Compléments alimentaires innovants alliant recherche scientifique et ingrédients naturels.",
        category: "supplements",
        goals: ["longevity", "energy"],
        topics: ["supplements", "antioxidants"],
        rating: 4.8,
        reviews: 17,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "edubily",
        title: "edubily",
        desc: "Nutrition et biochimie de pointe pour libérer votre plein potentiel. Des compléments durables et éthiques.",
        category: "supplements",
        goals: ["longevity", "brain", "energy"],
        topics: ["supplements", "nutrition"],
        rating: 4.7,
        reviews: 44,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "sunday-natural",
        title: "Sunday Natural",
        desc: "Vitamines et substances vitales naturelles pour le bien-être global. Des formules pures sans additifs.",
        category: "supplements",
        goals: ["longevity", "sleep", "stress"],
        topics: ["vitamins", "supplements", "antioxidants"],
        rating: 4.6,
        reviews: 314,
        image:
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "moleqlar",
        title: "MOLEQLAR",
        desc: "Compléments et tests de laboratoire pour la longévité cellulaire : NMN, resvératrol, spermidine.",
        category: "supplements",
        goals: ["longevity", "energy"],
        topics: ["supplements", "antioxidants"],
        rating: 4.7,
        reviews: 67,
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "apple-watch",
        title: "Apple Watch",
        desc: "Montre connectée avec suivi fitness, ECG et sommeil. Intégration parfaite avec l'écosystème Apple.",
        category: "wearables",
        goals: ["heart", "sleep", "recovery"],
        topics: ["heart-rate", "sleep-tracking"],
        rating: 4.5,
        reviews: 74,
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "garmin",
        title: "Garmin",
        desc: "Montres GPS et wearables pour le sport et la santé. Suivi cardiaque et énergie Body Battery.",
        category: "wearables",
        goals: ["heart", "recovery", "energy"],
        topics: ["heart-rate", "sleep-tracking", "fitness"],
        rating: 4.5,
        reviews: 70,
        image:
          "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "myprotein",
        title: "MyProtein",
        desc: "Leader mondial de la nutrition sportive : protéines, BCAA et créatine.",
        category: "supplements",
        goals: ["recovery", "energy"],
        topics: ["protein", "fitness", "supplements"],
        rating: 4.6,
        reviews: 17,
        image:
          "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "sportnahrung-wehle",
        title: "Sportnahrung Wehle",
        desc: "Compléments allemands : collagène, whey, créatine et vitamine D3 pour la performance.",
        category: "supplements",
        goals: ["recovery", "energy"],
        topics: ["protein", "collagen", "fitness"],
        rating: 4.6,
        reviews: 18,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "swanson-health",
        title: "Swanson Health Products",
        desc: "Vitamines et compléments pour toute la famille. Soutien osseux, cardiovasculaire et digestif.",
        category: "supplements",
        goals: ["longevity", "heart", "energy"],
        topics: ["vitamins", "supplements"],
        rating: 4.6,
        reviews: 16,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "avea",
        title: "Avea",
        desc: "Compléments longévité pour la vitalité, la concentration et la santé cellulaire.",
        category: "supplements",
        goals: ["longevity", "brain", "energy"],
        topics: ["supplements", "antioxidants"],
        rating: 4.9,
        reviews: 27,
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "aware-app",
        title: "Aware",
        desc: "Application de suivi santé analysant vitamine D, glucose et cholestérol en temps réel.",
        category: "programs",
        goals: ["energy", "heart"],
        topics: ["glucose", "vitamins"],
        rating: 4.4,
        reviews: 31,
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "bulk",
        title: "Bulk",
        desc: "Nutrition sportive : protéines et compléments pour les athlètes.",
        category: "supplements",
        goals: ["recovery", "energy"],
        topics: ["protein", "fitness", "supplements"],
        rating: 4.3,
        reviews: 29,
        image:
          "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "natural-elements",
        title: "Natural Elements",
        desc: "Compléments naturels pour la beauté, l'immunité et l'énergie.",
        category: "supplements",
        goals: ["skin", "energy", "recovery"],
        topics: ["vitamins", "collagen", "antioxidants"],
        rating: 4.3,
        reviews: 22,
        image:
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "polar",
        title: "Polar",
        desc: "Montres cardio et trackers fitness pour suivre votre progression sportive.",
        category: "wearables",
        goals: ["heart", "recovery", "energy"],
        topics: ["heart-rate", "fitness", "sleep-tracking"],
        rating: 4.3,
        reviews: 22,
        image:
          "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "life-extension",
        title: "Life Extension",
        desc: "Compléments pour la santé et la longévité. Des formulations scientifiquement prouvées.",
        category: "supplements",
        goals: ["longevity", "heart", "brain"],
        topics: ["supplements", "antioxidants", "vitamins"],
        rating: 4.7,
        reviews: 15,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "vetain",
        title: "Vetain",
        desc: "Compléments cliniquement validés pour l'énergie et le vieillissement en bonne santé.",
        category: "supplements",
        goals: ["longevity", "energy"],
        topics: ["supplements", "protein"],
        rating: 4.5,
        reviews: 12,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "evage",
        title: "Evage",
        desc: "Longévité sportive : compléments pour l'endurance et la santé cellulaire.",
        category: "supplements",
        goals: ["longevity", "energy", "recovery"],
        topics: ["supplements", "fitness"],
        rating: 4.4,
        reviews: 8,
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "hyperice",
        title: "Hyperice",
        desc: "Appareils de massage : Theragun, Normatec et Hypervolt pour la récupération.",
        category: "devices",
        goals: ["recovery"],
        topics: ["recovery", "fitness"],
        rating: 4.6,
        reviews: 48,
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "eight-sleep",
        title: "Eight Sleep",
        desc: "Matelas connecté à régulation thermique pour un sommeil optimal.",
        category: "devices",
        goals: ["sleep", "recovery"],
        topics: ["sleep-tracking", "heart-rate"],
        rating: 4.5,
        reviews: 33,
        image:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "muse-headband",
        title: "Muse",
        desc: "Bandeau de méditation EEG pour un retour en temps réel sur l'activité cérébrale.",
        category: "devices",
        goals: ["stress", "brain"],
        topics: ["meditation", "heart-rate"],
        rating: 4.3,
        reviews: 41,
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "headspace",
        title: "Headspace",
        desc: "Application de méditation guidée pour réduire le stress et mieux dormir.",
        category: "programs",
        goals: ["stress", "sleep"],
        topics: ["meditation", "breathwork"],
        rating: 4.7,
        reviews: 89,
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "calm-app",
        title: "Calm",
        desc: "Application de relaxation et sommeil avec des histoires apaisantes.",
        category: "programs",
        goals: ["stress", "sleep"],
        topics: ["meditation", "breathwork"],
        rating: 4.6,
        reviews: 72,
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "levels-health",
        title: "Levels",
        desc: "Programme basé sur le suivi du glucose en continu pour la santé métabolique.",
        category: "programs",
        goals: ["energy", "heart"],
        topics: ["glucose", "nutrition"],
        rating: 4.5,
        reviews: 28,
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "insidetracker",
        title: "InsideTracker",
        desc: "Analyse sanguine avec recommandations personnalisées selon vos biomarqueurs.",
        category: "devices",
        goals: ["longevity", "energy", "heart"],
        topics: ["supplements", "vitamins", "nutrition"],
        rating: 4.4,
        reviews: 23,
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "viome",
        title: "Viome",
        desc: "Tests du microbiome intestinal avec compléments ciblés.",
        category: "devices",
        goals: ["energy", "recovery"],
        topics: ["probiotics", "nutrition", "supplements"],
        rating: 4.3,
        reviews: 35,
        image:
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "ritual",
        title: "Ritual",
        desc: "Compléments journaliers transparents aux ingrédients traçables.",
        category: "supplements",
        goals: ["longevity", "energy", "brain"],
        topics: ["vitamins", "supplements"],
        rating: 4.5,
        reviews: 53,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "careof",
        title: "Care/of",
        desc: "Compléments personnalisés en sachets quotidiens livrés chez vous.",
        category: "supplements",
        goals: ["longevity", "energy"],
        topics: ["vitamins", "supplements"],
        rating: 4.4,
        reviews: 46,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "persona",
        title: "Persona",
        desc: "Nutrition personnalisée selon votre âge et vos objectifs de santé.",
        category: "supplements",
        goals: ["longevity", "energy", "stress"],
        topics: ["vitamins", "supplements"],
        rating: 4.3,
        reviews: 19,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "fitbit",
        title: "Fitbit",
        desc: "Trackers d'activité pour le suivi fitness, du sommeil et de la santé cardiaque.",
        category: "wearables",
        goals: ["heart", "sleep", "recovery"],
        topics: ["heart-rate", "sleep-tracking", "fitness"],
        rating: 4.4,
        reviews: 88,
        image:
          "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "withings",
        title: "Withings",
        desc: "Balances connectées et montres santé pour un suivi complet.",
        category: "wearables",
        goals: ["heart", "recovery"],
        topics: ["heart-rate", "fitness"],
        rating: 4.5,
        reviews: 37,
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "larq",
        title: "LARQ",
        desc: "Gourde connectée avec purification UV intégrée.",
        category: "devices",
        goals: ["energy", "recovery"],
        topics: ["hydration"],
        rating: 4.4,
        reviews: 26,
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "four-sigmatic",
        title: "Four Sigmatic",
        desc: "Champignons fonctionnels et adaptogènes en boissons.",
        category: "supplements",
        goals: ["brain", "energy", "stress"],
        topics: ["antioxidants", "nutrition"],
        rating: 4.5,
        reviews: 31,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "cheongkwanjang",
        title: "CheongKwanJang",
        desc: "Ginseng rouge coréen pour l'énergie et la performance cognitive.",
        category: "supplements",
        goals: ["energy", "brain", "longevity"],
        topics: ["antioxidants", "supplements"],
        rating: 4.6,
        reviews: 22,
        image:
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "nordic-naturals",
        title: "Nordic Naturals",
        desc: "Oméga-3 norvégiens premium pour la santé cardiaque et cérébrale.",
        category: "supplements",
        goals: ["heart", "brain"],
        topics: ["omega-3", "supplements"],
        rating: 4.7,
        reviews: 45,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "vital-proteins",
        title: "Vital Proteins",
        desc: "Collagène bovin pour la peau, les articulations et les os.",
        category: "supplements",
        goals: ["skin", "recovery"],
        topics: ["collagen", "protein"],
        rating: 4.6,
        reviews: 67,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "garden-of-life",
        title: "Garden of Life",
        desc: "Probiotiques bio pour la santé digestive et l'immunité.",
        category: "supplements",
        goals: ["energy", "longevity"],
        topics: ["probiotics", "vitamins", "nutrition"],
        rating: 4.5,
        reviews: 39,
        image:
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "orgain",
        title: "Orgain",
        desc: "Protéines végétales bio et nutrition propre à base de plantes.",
        category: "supplements",
        goals: ["energy", "recovery"],
        topics: ["protein", "nutrition"],
        rating: 4.4,
        reviews: 28,
        image:
          "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "bulletproof",
        title: "Bulletproof",
        desc: "Café et compléments pour la performance mentale et physique.",
        category: "supplements",
        goals: ["brain", "energy"],
        topics: ["nutrition", "antioxidants"],
        rating: 4.3,
        reviews: 52,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "ancient-nutrition",
        title: "Ancient Nutrition",
        desc: "Compléments à base d'os riches en collagène et protéines.",
        category: "supplements",
        goals: ["recovery", "skin", "longevity"],
        topics: ["collagen", "protein", "supplements"],
        rating: 4.4,
        reviews: 21,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "needed",
        title: "Needed",
        desc: "Nutrition prénatale et postnatale pour la fertilité et la grossesse.",
        category: "supplements",
        goals: ["energy", "longevity"],
        topics: ["vitamins", "nutrition", "supplements"],
        rating: 4.7,
        reviews: 14,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "movano-health",
        title: "Movano Health",
        desc: "Bague connectée pour le suivi de la santé et de l'oxygénation.",
        category: "wearables",
        goals: ["heart", "sleep"],
        topics: ["heart-rate", "sleep-tracking"],
        rating: 4.2,
        reviews: 11,
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "siim-land",
        title: "Siim Land",
        desc: "Programmes de biohacking pour la longévité et la performance.",
        category: "programs",
        goals: ["longevity", "brain", "energy"],
        topics: ["nutrition", "fitness", "supplements"],
        rating: 4.5,
        reviews: 9,
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80&auto=format&fit=crop",
      },
      {
        slug: "tim-ferriss",
        title: "Tim Ferriss",
        desc: "Protocoles de performance pour la santé et la productivité.",
        category: "programs",
        goals: ["longevity", "brain", "energy"],
        topics: ["supplements", "nutrition", "fitness"],
        rating: 4.6,
        reviews: 24,
        image:
          "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&auto=format&fit=crop",
      },
    ],
  },
  panier: {
    title: "Mon Panier",
    empty: "Votre panier est vide.",
    emptyDesc: "Découvrez nos produits et ajoutez-les à votre panier.",
    continueShopping: "Continuer mes achats",
    product: "Produit",
    price: "Prix",
    quantity: "Quantité",
    total: "Total",
    subtotal: "Sous-total",
    remove: "Supprimer",
    clearCart: "Vider le panier",
    checkout: "Passer la commande",
    checkoutNote:
      "La finalisation de la commande sera disponible prochainement.",
    perUnit: "le produit",
  },
  loadingAddresses: "Chargement des adresses…",
  checkout: {
    heading: "Finaliser ma commande",
    title: "Paiement",
    back: "Retour au panier",
    shippingInfo: "Informations de livraison",
    firstName: "Prénom",
    lastName: "Nom",
    email: "Email",
    phone: "Téléphone",
    address: "Adresse",
    city: "Ville",
    postalCode: "Code postal",
    country: "Pays",
    paymentMethod: "Méthode de paiement",
    comingSoon:
      "Le paiement en ligne sera disponible prochainement. Pour le moment, vous pouvez nous contacter pour finaliser votre commande.",
    contactUs: "Nous contacter",
    orderSummary: "Résumé de la commande",
    placeOrder: "Passer la commande",
    codLabel: "Paiement à la livraison (COD)",
    codDescription:
      "Réglez votre commande en espèces à la livraison. Aucun paiement en ligne n'est requis.",
    deliveryAddress: "Adresse de livraison",
    addAddress: "Ajouter une adresse",
    noAddress: "Aucune adresse enregistrée. Ajoutez-en une pour continuer.",
    defaultAddress: "Adresse par défaut",
    addressName: "Nom de l'adresse (optionnel)",
    street1: "Adresse ligne 1",
    street2: "Adresse ligne 2 (optionnel)",
    phoneDelivery: "Téléphone de contact (optionnel)",
    locationNote: "La localisation sera précisée à la confirmation de la commande.",
    saving: "Enregistrement…",
    saveAddress: "Enregistrer l'adresse",
    cancelAdd: "Annuler",
    placingOrder: "Commande en cours…",
    orderError: "Une erreur est survenue lors de la commande. Veuillez réessayer.",
    readOnlyCatalogue: "Vous pouvez consulter le panier et le formulaire. Les commandes sont désactivées pendant l’utilisation du catalogue de production.",
    orderStatusUnknown: "Nous ne pouvons pas confirmer le statut de votre commande. Contactez Wenaya avant de réessayer pour éviter un doublon.",
    orderSuccessTitle: "Commande confirmée",
    orderSuccessCod: "Votre commande a bien été enregistrée. Vous paierez à la livraison.",
    orderNumber: "Commande n° {num}",
    addressInvalid:
      "Veuillez saisir une adresse complète avec rue, code postal et ville.",
    addressSaveError: "Impossible d'enregistrer l'adresse. Veuillez réessayer.",
    needAddress: "Veuillez sélectionner ou ajouter une adresse de livraison.",
    guestInfo: "Vos informations",
    guestName: "Nom complet",
    guestAddress: "Adresse de livraison",
    guestInfoInvalid:
      "Veuillez saisir votre nom, votre téléphone et une adresse complète.",
  },
  shop: {
    comingSoon: {
      eyebrow: "Boutique Wenaya",
      title: "Bientôt disponible",
      body: "Notre boutique arrive bientôt. Nous finalisons actuellement cette expérience pour vous proposer une sélection de produits et un parcours d’achat fiable.",
      button: "Continuer à découvrir",
      close: "Fermer",
      ariaLabel: "Boutique bientôt disponible",
    },
    landing: {
      eyebrow: "Boutique Wenaya",
      title: "La boutique Wenaya arrive bientôt.",
      body: "Nous préparons une sélection de produits soigneusement choisis pour accompagner votre santé et votre bien-être au quotidien.",
      secondary:
        "Encore un peu de patience — nous finalisons l’expérience pour vous proposer une boutique simple, fiable et pensée par Wenaya.",
      cta: "Découvrir Wenaya",
      ctaSecondary: "Découvrir nos pratiques",
      imageAlt: "Soin et bien-être — la boutique Wenaya arrive bientôt",
    },
  },
  configurator: {
    eyebrow: "Configurateur santé Wenaya",
    title: "Votre parcours santé personnalisé arrive bientôt.",
    body: "Nous préparons un configurateur simple et intelligent pour vous aider à mieux comprendre vos besoins et vous orienter vers les parcours, bilans et pratiques Wenaya les plus adaptés.",
    secondary:
      "Encore un peu de patience — cette expérience est en cours de finalisation.",
    cta: "Retour à l\u2019accueil",
    ctaSecondary: "Découvrir nos pratiques",
    imageAlt: "Parcours de santé personnalisé Wenaya — bientôt disponible",
  },
  waitingList: {
    shopPrompt: "Restez informé dès l’ouverture de notre boutique.",
    configuratorPrompt:
      "Restez informé dès que notre configurateur sera disponible.",
    emailLabel: "Adresse email",
    emailPlaceholder: "vous@email.com",
    consent: "J’accepte d’être informé(e) lors du lancement.",
    privacy: "Politique de confidentialité",
    submit: "Rejoindre la liste d’attente",
    submitting: "Envoi en cours…",
    successTitle: "Merci !",
    success:
      "Votre email est bien enregistré. Nous vous tiendrons informés de l’ouverture.",
    errorInvalidEmail: "Veuillez saisir une adresse email valide.",
    errorConsent: "Veuillez accepter d’être informé(e) pour continuer.",
    errorGeneric: "Une erreur est survenue. Veuillez réessayer.",
    errorStorage:
      "La liste d’attente est momentanément indisponible. Réessayez dans quelques instants.",
  },
  login: {
    eyebrow: "Espace patient",
    heading: "Wenaya pour les patients",
    subtitle: "Connectez-vous pour réserver et gérer vos rendez-vous.",
    email: "Adresse email",
    emailPlaceholder: "vous@email.com",
    password: "Mot de passe",
    passwordPlaceholder: "Votre mot de passe",
    continue: "Continuer",
    submitting: "Connexion…",
    unavailable: "La connexion à l'espace patient sera bientôt disponible.",
    successHeading: "Connexion réussie",
    successBody:
      "Vous êtes maintenant connecté(e) à votre espace patient Wenaya.",
    backHome: "Retour à l’accueil",
    invalidCredentials: "Adresse email ou mot de passe incorrect.",
    errorGeneric: "Une erreur est survenue. Veuillez réessayer.",
    noAccount: "Pas encore de compte ?",
    createAccount: "Créer un compte",
    terms: "Termes et conditions",
    privacy: "Politique de confidentialité",
    footer: "Espace réservé aux patients et praticiens Wenaya",
  },
  compte: {
    bookings: {
      title: "Mes rendez-vous", subtitle: "Retrouvez vos consultations, soins et inscriptions aux séances de groupe.",
      appointments: "Consultations et soins", groups: "Séances de groupe", today: "Aujourd’hui", upcoming: "À venir", past: "Passés",
      allGroups: "Vos séances de groupe à venir, de la plus proche à la plus éloignée.",
      loading: "Chargement de vos rendez-vous…", error: "Vos rendez-vous sont momentanément indisponibles.",
      empty: "Aucun rendez-vous dans cette liste.", expired: "Votre session a expiré. Reconnectez-vous pour consulter vos rendez-vous.",
      login: "Se connecter", retry: "Réessayer", appointment: "Consultation ou soin", group: "Séance de groupe",
      unknownDate: "Date non disponible", with: "Avec", location: "Lieu", bookingStatus: "Statut du rendez-vous", eventStatus: "Statut de la séance",
      reference: "Référence", details: "Voir les détails", previous: "Précédent", next: "Suivant", page: "Page", of: "sur",
      statuses: { pending: "En attente", confirmed: "Confirmé", cancelled: "Annulé", canceled: "Annulé", completed: "Terminé", active: "Active", finished: "Terminée" },
    },
    eyebrow: "Mon espace",
    heading: "Bonjour 👋",
    welcomeBack: "Ravi de vous revoir.",
    manage:
      "Gérez vos rendez-vous, vos informations personnelles et vos préférences.",
    loading: "Chargement de votre espace patient…",
    patientLabel: "Patient",
    anonymousName: "Votre espace patient",
    logout: "Se déconnecter",
    logoutAria: "Se déconnecter de mon espace patient",
    loggingOut: "Déconnexion…",
    backHome: "Retour à l’accueil",
    notEnabled: "L’espace patient n’est pas encore disponible.",
    notLoggedIn: "Vous n’êtes pas connecté(e) à votre espace patient.",
    goLogin: "Se connecter",
    error: "Une erreur est survenue. Veuillez réessayer.",
    backendUnavailable:
      "L’espace patient est momentanément indisponible. Veuillez réessayer dans quelques instants.",
    retry: "Réessayer",
    personalInfo: "Informations personnelles",
    security: "Sécurité",
    firstName: "Prénom",
    lastName: "Nom",
    email: "Adresse email",
    phone: "Téléphone",
    gender: "Genre",
    birthDate: "Date de naissance",
    city: "Ville",
    memberSince: "Membre depuis",
    password: "Mot de passe",
    maskedPassword: "••••••••••••",
    securityNote:
      "Le changement de mot de passe ne sera disponible que dans une prochaine version de votre espace patient.",
  },
  signup: {
    eyebrow: "Espace patient",
    heading: "Créer votre compte patient",
    subtitle: "Rejoignez Wenaya pour réserver et gérer vos rendez-vous.",
    firstName: "Prénom",
    firstNamePlaceholder: "Votre prénom",
    lastName: "Nom",
    lastNamePlaceholder: "Votre nom",
    email: "Adresse email",
    emailPlaceholder: "vous@email.com",
    phone: "Téléphone",
    phonePlaceholder: "+212 6 00 00 00 00",
    password: "Mot de passe",
    passwordPlaceholder: "Choisissez un mot de passe",
    continue: "Créer mon compte",
    unavailable: "La création de compte patient sera bientôt disponible.",
    hasAccount: "Vous avez déjà un compte ?",
    signIn: "Se connecter",
    terms: "Termes et conditions",
    privacy: "Politique de confidentialité",
    footer: "Espace réservé aux patients et praticiens Wenaya",
    successHeading: "Bienvenue sur Wenaya",
    successBody:
      "Votre compte patient a été créé. Vous êtes maintenant connecté(e) à votre espace patient.",
    backHome: "Retour à l’accueil",
    errors: {
      firstName: "Votre prénom est requis.",
      lastName: "Votre nom est requis.",
      email: "Cette adresse n’a pas été acceptée. Vérifiez son format ou connectez-vous si vous avez déjà un compte.",
      password: "Un mot de passe est requis.",
      phone: "Un numéro de téléphone est requis.",
      generic: "Une erreur est survenue. Veuillez réessayer.",
    },
  },
  specialistes: {
    back: "Retour aux spécialistes",
    book: "Prendre rendez-vous",
    qualifications: "Qualifications",
    services: "Services",
    list: {
      eyebrow: "Wenaya Clinic",
      heading: "Les personnes derrière votre bien-être.",
      desc: "Explorez le réseau de professionnels de santé et de bien-être de Wenaya, découvrez leur expertise et trouvez le spécialiste qui correspond à vos besoins.",
      searchPlaceholder: "Que recherchez-vous ?",
      searchHint: "Recherchez par spécialiste, spécialité ou service…",
      allLabel: "Tous les Spécialistes",
      specialty: "Spécialité",
      location: "Localisation",
      availability: "Disponibilité",
      serviceType: "Type de service",
      presentiel: "En présentiel",
      ligne: "En ligne",
      viewProfile: "Voir le profil",
      findRightSpecialist: "Trouvez le spécialiste qu'il vous faut",
      specialistsAt: "Spécialistes à cette adresse",
      viewSpecialists: "Voir les spécialistes",
      noResults: "Aucun professionnel ne correspond à vos critères.",
      resetFilters: "Réinitialiser les filtres",
      resultCount: (n: number) => `${n} ${n === 1 ? "résultat" : "résultats"}`,
    },
    detail: {
      backLink: "Tous les spécialistes",
      verified: "Vérifié",
      yearsExp: (n: number) => `${n} ans d'expérience`,
      reviews: (n: number) => `(${n} avis)`,
      about: "À propos",
      appointmentInfo: "Informations de rendez-vous",
      servicesTitle: "Services & tarifs",
      packsTitle: "Packs",
      specialties: "Spécialités",
      certifications: "Diplômes & certifications",
      availability: "Disponibilités",
      consultationType: "Type de consultation",
      chooseSlot: "Choisissez un créneau et un service",
      bookTime: (time: string) => `Réserver ${time}`,
      location: "Localisation",
      patientReviews: "Avis patients",
      reviewsRecent: "Récents",
      reviewsTop: "Meilleurs",
      viaWenaya: "Via Wenaya",
      mobileBook: "Réserver",
      practicesOverline: "Pratiques",
      practicesTitle: "Pratiques proposées",
    },
    booking: {
      title: "Réservation",
      stepSlot: "Créneau",
      stepInfo: "Informations",
      stepConfirm: "Confirmation",
      prevMonth: "Mois précédent",
      nextMonth: "Mois suivant",
      selectDate: "Sélectionnez une date pour afficher les créneaux",
      noSlotsDay: "Aucun créneau disponible ce jour.",
      availableSlots: "Créneaux disponibles",
      consultationType: "Type de consultation",
      yourInfo: "Vos informations",
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom",
      emailLabel: "Email",
      emailPlaceholder: "vous@email.com",
      phoneLabel: "Téléphone",
      phonePlaceholder: "+212 6 00 00 00",
      messageLabel: "Message (optionnel)",
      messagePlaceholder: "Décrivez brièvement votre besoin...",
      birthDateLabel: "Date de naissance",
      specialtyLabel: "Spécialité",
      specialtyPlaceholder: "Sélectionner une spécialité",
      professionalLabel: "Professionnel",
      professionalPlaceholder: "Sélectionner un professionnel",
      dontKnow: "Je ne sais pas",
      motifLabel: "Motif de consultation",
      motifPlaceholder: "Décrivez la raison de votre consultation",
      summary: "Résumé",
      continue: "Continuer",
      back: "Retour",
      confirm: "Confirmer le rendez-vous",
      confirmNote:
        "La durée et l'heure définitive de votre rendez-vous vous seront communiquées dès confirmation par le thérapeute.",
      termsNote:
        "En confirmant ce rendez-vous, vous acceptez nos conditions générales et notre politique de confidentialité.",
      close: "Fermer",
      pendingTitle: "Demande en attente de confirmation",
      pendingDesc:
        "Votre demande de rendez-vous est en attente de confirmation par le thérapeute.",
      pendingNote:
        "Votre demande est en attente de confirmation par le thérapeute. Vous allez recevoir un message avec tous les détails.",
      cardNote:
        "La durée et l'heure définitive de votre RDV vous seront communiquées dès la confirmation par le thérapeute.",
      pendingLocalOnly:
        "Démo : l'envoi de la demande n'est pas encore actif. Aucune réservation n'a été enregistrée pour le moment.",
      loadingDates: "Chargement des disponibilités…",
      loadingSlots: "Chargement des créneaux…",
      closedDay: "Complet ce jour-là.",
      nextDayHint: "Prochaine date disponible :",
      noWorkHours: "Ce professionnel n'a pas encore de créneaux en ligne.",
      ghostMode:
        "Ce professionnel est actuellement indisponible pour les réservations en ligne.",
      homeCareRestricted:
        "Les rendez-vous à domicile ne peuvent pas être réservés en ligne pour le moment.",
      requestFailure:
        "Impossible de charger les disponibilités. Merci de réessayer plus tard.",
      errorNameRequired: "Votre nom est requis.",
      errorEmailRequired: "Votre adresse email est requise.",
      errorEmailInvalid: "Adresse email invalide.",
      errorPhoneRequired: "Votre numéro de téléphone est requis.",
      errorPhoneInvalid: "Numéro de téléphone invalide.",
      errorBirthDateInvalid: "Date de naissance invalide.",
      submitting: "Envoi…",
      submitError:
        "Une erreur est survenue lors de l'envoi de votre demande. Merci de réessayer.",
      retry: "Réessayer",
      pendingSuccess:
        "Votre demande a bien été envoyée. Vous allez recevoir un message avec tous les détails.",
      serviceNotePrefix: "Prestation",
    },
  },
};

export default fr;
export type Translations = typeof fr;
