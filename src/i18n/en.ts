import { BUSINESS_INFO } from "@/lib/business-info";
﻿/**
 * English translations — secondary language for Wenaya.
 * Mirrors the French structure exactly; any missing keys fall back to French.
 */
import type { Translations } from "./fr";

const en: Translations = {
  nav: {
    accueil: "Home",
    solutions: "Corporate",
    aPropos: "About Us",
    clinique: "Clinic",
    faq: "FAQ",
    produits: "Shop",
    seConnecter: "Log in",
    monCompte: "My account",
    reserver: "Book",
    menu: "Menu",
    navPrincipale: "Main navigation",
    navMobile: "Mobile navigation",
    menuNav: "Navigation menu",
    nosSolutions: "Our solutions",
    solutionsAdaptees: "Solutions tailored to every need",
    voirToutes: "View all solutions",
    votreSanteNotreEngagement: "Your health, our commitment",
    entreprises: {
      title: "Companies",
      desc: "Wellness, mental health and performance programs for teams.",
      cta: "Discover",
    },
    cliniques: {
      title: "Clinics",
      desc: "Integrated health platform for clinics: prevention, monitoring and multidisciplinary orchestration.",
      cta: "Discover",
    },
  },
  aboutUs: {
    eyebrow: "About Us",
    heading: "Who we are",
    lead: "At Wenaya, our mission is to guide each individual along their path to optimal health and overall wellbeing.",
    paragraphs: [
      "Guided by this vision, we built a sanctuary where paramedical expertise and alternative therapies come together, offering personalized solutions alongside conventional medicine.",
      "We firmly believe in the importance of holistic integration of healthcare, recognizing that each person is unique and deserves an individualized approach. That is why our dedicated and passionate team works hand in hand with you, encouraging you to take ownership of your health and take steps to positively transform your daily life.",
      "At Wenaya, we realized that too often symptoms are treated without considering their underlying causes. For example, a person who is overweight may simply be encouraged to lose weight, without exploring the psychological or physiological roots of this state. We firmly believe that each individual must be considered in their entirety, because body, mind and soul are intrinsically connected.",
    ],
    facts: [
      { value: "2019", label: "year of foundation" },
      { value: "19", label: "care specialties" },
      { value: "Casablanca", label: "at the heart of the city" },
    ],
    ctaPrimary: "Discover Wenaya Clinic",
    ctaSecondary: "View the practices",
    ctaTertiary: "Book an appointment",
    ctaNavLabel: "About page actions",
    imageAlt: "The Wenaya care team in Casablanca",
  },
  hero: {
    eyebrow: "PREVENTION · LONGEVITY · PERFORMANCE",
    heading1: "Your health,",
    heading2: "with a head start.",
    sub: "Take charge of your health. Wenaya draws on your biological, physical and cognitive data to build a personalized journey that evolves with your needs and goals.",
    cta: "Find my path",
    ctaSecondary: "Book an appointment",
    stats: {
      therapeutes: "complementary expertise",
      patients: "personalized pathways",
      satisfaction: "coordinated follow-up",
    },
  },
  howItWorks: {
    badge: "Wenaya Method",
    heading1: "Understand · Act ·",
    heading2: "Progress",
    sub: "A simple approach to transform your needs, your goals and your health data into concrete actions.",
    steps: [
      {
        label: "UNDERSTAND",
        title: "Understand",
        short: "Your needs, goals, and health data build a complete picture.",
        desc: "Based on your needs, goals, and \u2014 when relevant \u2014 your biological, physical, and cognitive data, Wenaya builds a global picture of your health. Our assessments and evaluations identify the priorities that matter to you in terms of prevention, longevity, and performance.",
      },
      {
        label: "ACT",
        title: "Act",
        short:
          "A tailored pathway brings together the right professionals, treatments, and actions for your priorities.",
        desc: "Your Wenaya team builds a tailored pathway bringing together the right professionals, treatments, and actions for your situation: nutrition, physical activity, mobility, sleep, mental and cognitive health, recovery, or lifestyle optimisation.",
      },
      {
        label: "PROGRESS",
        title: "Progress",
        short:
          "Your results and your goals allow you to adjust your support over time.",
        desc: "We track your progress over time to measure what works and adjust your support. Your results, how you feel, and the evolution of your goals allow your journey to evolve over time.",
      },
    ],
    visuals: {
      pane1: "Assessment",
      pane2: "Action plan",
      pane3: "Follow-up",
      dims: ["Health", "Goals", "Habits", "Check-up"],
      statuses: ["Received", "In progress", "To plan"],
      nodes: [
        "Nutrition",
        "Physical activity",
        "Sleep",
        "Mental health",
        "Recovery",
      ],
      milestones: ["Initial check-up", "3-month review", "Adjustment"],
      recs: ["New", "In progress", "Adjusted"],
    },
  },
  diseaseMarquee: {
    badge:
      "Physiotherapy • Osteopathy • Psychology • Nutrition • Speech Therapy",
    heading1: "9 specialties,",
    heading2: "one care center in Casablanca",
    sub: "Wenaya Clinic brings together physiotherapists, osteopaths, psychologists, neuropsychologists, nutritionists, speech therapists, naturopaths and psychomotor therapists for multidisciplinary care adapted to every patient, child and adult alike.",
    specialites: [
      "Physiotherapy",
      "Osteopathy",
      "Psychology",
      "Neuropsychology",
      "Nutrition",
      "Speech Therapy",
      "Naturopathy",
      "Psychomotricity",
      "Complementary Therapies",
    ],
    services: [
      "Functional Rehabilitation",
      "Complete Assessments",
      "Personalized Follow-up",
      "Home Care",
      "Teleconsultation",
      "Wellness Workshops",
    ],
    therapies: [
      "Manual Therapy",
      "Nutritional Monitoring",
      "Psychological Support",
      "Cognitive Rehabilitation",
      "Sophrology",
      "Hypnosis",
    ],
  },
  biomarkers: {
    badge: "Wenaya Assessments",
    heading1: "Discover what your health",
    heading2: "really says about you.",
    sub: "Wenaya Assessments combine biological, physical and cognitive data to better understand your health and define your priorities.",
    pillars: {
      prevention: {
        subheader: "INTERNAL DATA",
        title: "BIOLOGICAL",
        services: [
          "Understand what is happening inside.",
          "Metabolism, inflammation, hormonal balance and nutritional status.",
          "This data helps identify the priorities that deserve your attention.",
        ],
      },
      performance: {
        subheader: "PHYSICAL CAPABILITIES",
        title: "PHYSICAL",
        services: [
          "Measure your capabilities today.",
          "Body composition, strength, mobility, balance and cardiorespiratory fitness.",
          "Objective benchmarks help track the evolution of your physical condition.",
        ],
      },
      recuperation: {
        subheader: "COGNITIVE FUNCTIONS",
        title: "COGNITIVE",
        services: [
          "Better understand your cognitive abilities.",
          "Memory, attention, sleep, stress and well-being.",
          "These assessments help better understand your needs and how they evolve over time.",
        ],
      },
    },
    bottom:
      "Your results are only the beginning. The goal is not to accumulate data, but to transform it into clear priorities and concrete actions, with the support of Wenaya professionals.",
    cta: "Request a Wenaya assessment",
  },
  quickAccess: {
    badge: "Quick Access",
    heading: "Do you already know what you're looking for?",
    sub: "Go straight to the information, the care or the professional that matches your search.",
    links: [
      {
        title: "Needs & goals",
        text: "Fatigue, sleep, stress, weight, energy, mobility, memory, physical fitness\u2026",
        cta: "Explore",
      },
      {
        title: "Pathologies & conditions",
        text: "Search for a pathology or condition and consult the content and support offered by Wenaya.",
        cta: "Search",
      },
      {
        title: "Care & specialties",
        text: "Physiotherapy, osteopathy, nutrition, psychology, neuropsychology, psychomotricity and other expertise.",
        cta: "Discover our care",
      },
      {
        title: "Professionals",
        text: "You already know your practitioner or want to choose the professional who will support you.",
        cta: "Find a professional",
      },
    ],
  },
  testimonialsSection: {
  "eyebrow": "YOUR PATHWAY",
  "heading1": "Understand your needs.",
  "heading2": "Move forward together.",
  "sub": "Steps adapted to your situation, with the professionals involved.",
  "testimonial1": {
    "quote": "An initial conversation helps clarify your needs and the next steps.",
    "name": "Understand"
  },
  "award1": {
    "stat": "Assess",
    "label": "review your needs"
  },
  "testimonial2": {
    "quote": "Assessments are proposed according to your situation and the professional’s indications.",
    "name": "Assess"
  },
  "award2": {
    "stat": "Guide",
    "label": "choose an appropriate professional"
  },
  "testimonial3": {
    "quote": "Your pathway brings together relevant expertise based on your goals and professional recommendations.",
    "name": "Support"
  },
  "award3": {
    "stat": "Coordinate",
    "label": "connect complementary expertise"
  },
  "testimonial4": {
    "quote": "Follow-up provides an opportunity to discuss progress and adjust support where needed.",
    "name": "Follow up"
  },
  "award4": {
    "stat": "Talk",
    "label": "contact our team for availability"
  }
},
  pricing: {
    eyebrow: "Prevent. Perform. Last.",
    heading1: "Invest in",
    heading2: "your health",
    sub: "Plans designed for every profile, with or without insurance.",
    plan1: {
      name: "Preventive Assessment",
      price: "On quote",
      desc: "60 min with a Wenaya case manager",
      features: [
        "Complete anamnesis and health history",
        "Postural assessment and functional evaluation",
        "Multidisciplinary case study",
        "Personalized recommendations and care plan",
      ],
      badge: "Recommended",
      cta: "Book an appointment",
    },
    plan2: {
      name: "Specialist Consultation",
      price: "On quote",
      desc: "Physiotherapy, osteopathy, psychology, nutrition",
      features: [
        "Consultation with your specialist of choice",
        "Initial assessment and personalized evaluation",
        "Detailed report and care plan",
        "Access to online patient portal",
      ],
      cta: "Book an appointment",
    },
    plan3: {
      name: "Wellness Program",
      price: "On quote",
      desc: "Coordinated comprehensive care",
      features: [
        "Coordinated follow-up by multiple specialists",
        "Personalized program with measurable goals",
        "Access to workshops and group classes",
        "Follow-up teleconsultation included",
      ],
      cta: "Book an appointment",
    },
  },
  careJourneys: {
    relatedEyebrow: "Related practice",
    detail: {
      eyebrow: "Care pathway",
      onThisPage: "On this page",
      category: "Category",
      continueExploring: "Continue exploring",
      exploreHeading: "Keep exploring our care pathways",
      backToHub: "All care journeys",
      explore: "Explore",
      explorePractice: "Explore this practice",
      aboutPathway: "About this pathway",
      heroCta: "Explore recommendations",
      orientationTitle: "Find the right support",
      orientationText:
        "Explore the practices recommended for this journey and identify the support best suited to your needs.",
      viewRecommended: "View recommended practices",
      getGuidance: "Get guidance",
      recommendedEyebrow: "Recommended practices",
      recommendedHeading: "The practices that support this journey",
      nextStepEyebrow: "Next step",
      // PENDING APPROVED COPY - authored placeholder, not yet signed off.
      // Keep the key so the band renders, but do NOT ship as final EN copy:
      // replace once approved. Do not invent another translation meanwhile.
      nextStepHeading: "Ready to be supported?",
      findSpecialist: "Find a specialist",
      multiCloseHeading: "Several approaches may support you",
    },
  },
  coursAteliers: {
    badge: "Courses & Workshops",
    heading1: "Workshops for",
    heading2: "every chapter of your life",
    cta: "See More",
    swipe: "See More",
    yoga: {
      title: "Prenatal Yoga",
      desc: "De Gasquet method — postures adapted to pregnancy",
    },
    sophrologie: {
      title: "Sophrology",
      desc: "Group relaxation and stress management workshops",
    },
    nutrition: {
      title: "Nutrition",
      desc: "Healthy and balanced cooking — hands-on workshops with tasting",
    },
    breathwork: {
      title: "Breathwork",
      desc: "Guided breathing sessions and sound baths",
    },
    jjb: {
      title: "Brazilian Jiu-Jitsu",
      desc: "Brazilian martial art — weekly classes all levels",
    },
    pilates: {
      title: "Pilates & Posture",
      desc: "Gentle strength training and postural alignment",
    },
  },
  footer: {
    desc: "Multidisciplinary health center in Casablanca — Physiotherapy, osteopathy, psychology, neuropsychology, nutrition, speech therapy, naturopathy, psychomotricity and complementary therapies. Physical care and mental health for the whole family.",
    navigation: {
      title: "Navigation",
      links: [
        "Clinic",
        "Specialties",
        "Courses & Workshops",
        "For companies",
        "FAQ",
      ],
    },
    infosLegales: {
      title: "Legal",
      links: ["Privacy Policy", "Terms & Conditions"],
    },
    contact: {
      title: "Contact",
      phone: BUSINESS_INFO.phoneDisplay,
      contact: "Contact",
      address: `${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
    },
    copyright: "© {year} Wenaya. All rights reserved.",
    hours: BUSINESS_INFO.hours.en,
    socials: ["LinkedIn", "Instagram", "Facebook", "TikTok"],
  },
  mauxTroubles: {
    seoTitle: "Health Needs — Wenaya Casablanca",
    seoDescription:
      "Explore the aches and conditions treated by Wenaya practitioners in Casablanca: back pain, stress & anxiety, sleep issues, digestive discomfort and more. Guided towards the right disciplines.",
    badge: "Health Needs",
    heading1: "You know what you feel,",
    heading2: "not who to see",
    sub: "Discover the Wenaya disciplines and professionals best suited to what you're feeling.",
    practicesLabel: "Recommended practices",
    prosLabel: "Professionals to see",
    back: "Back to health needs",
    aboutLabel: "About this condition",
    detailsLabel: "Learn more",
    discoverLabel: "Discover",
    causesLabel: "Common causes",
    prevLabel: "Previous health need",
    nextLabel: "Next health need",
    empty: "No health needs are available right now.",
    error: "We couldn't load health needs. Please try again later.",
    retry: "Try again",
    disclaimer:
      "This content is provided for guidance only and does not replace medical advice.",
  },
  clinic: {
    hero: {
      eyebrow: "Wenaya Clinic · Casablanca",
      word1: "Heal.",
      word2: "Prevent.",
      word3: "Prolong.",
      sub: "Assessments, professionals, care pathways and follow-up: coordinated support at every stage of life. Live your health!",
      audiences: ["Children", "Adults", "Seniors"],
      tagline:
        "A multidisciplinary team bringing together physiotherapy, osteopathy, psychology, nutrition and complementary therapies.",
      ctaBook: "Choose a specialist",
      ctaDiscover: "Discover our practices",
    },
    trust: {
      badge: "Trusted by patients",
      note: "Qualified and verified practitioners · Close to you",
    },
    intro: {
      badge: "Our Ecosystem",
      heading1: "Your health,",
      heading2: "our priority",
      p1: "Wenaya is more than just a care center:",
      imageAlt: "The multidisciplinary Wenaya team",
      paragraphs: [
        "Wenaya is an integrated health ecosystem that brings together specialists in physiotherapy, osteopathy, psychology, neuropsychology, nutrition, speech therapy, naturopathy, psychomotor therapy and complementary therapies.",
        "Our multidisciplinary center in Casablanca offers comprehensive assessments and coordinated care to support your physical, mental and cognitive health.",
        "We use the latest assessment, monitoring and analysis technologies to provide precise, personalized and evolving support.",
        "Longevity is at the heart of our mission, helping you reach an overall health balance.",
        "A warm, welcoming environment, so that every visit is a pleasant experience.",
      ],
      features: [
        {
          title: "Multidisciplinary specialists",
          desc: "Physiotherapy, osteopathy, psychology, neuropsychology, nutrition, speech therapy, naturopathy, psychomotor therapy and complementary therapies.",
        },
        {
          title: "Complete assessments",
          desc: "In-depth evaluations and coordinated care to support your physical, mental and cognitive health.",
        },
        {
          title: "Assessment technologies",
          desc: "Latest evaluation, monitoring and analysis technologies for precise, personalized and evolving support.",
        },
        {
          title: "Longevity",
          desc: "Longevity at the heart of our mission — helping you reach an overall health balance.",
        },
        {
          title: "Warm environment",
          desc: "A welcoming and friendly setting so every visit is a pleasant experience.",
        },
      ],
      whoQuote:
        "Health is a state of complete physical, mental and social well-being.",
      whoSource: "WHO",
      whoCommitment:
        "Wenaya is committed to offering you comprehensive support to help you achieve this balance.",
    },
    practices: {
      badge: "Our Practices",
      heading1: "Choose",
      heading2: "your specialist",
      sub: "Each discipline is led by qualified and verified practitioners.",
      cta: "View all practices",
      ctaDetail: "Explore this practice",
    },
    courses: {
      badge: "GROUP EXPERIENCES",
      heading1: "Classes & workshops",
      heading2: "tailored to your needs",
      sub: "Group formats to go deeper on your health and well-being.",
      cta: "View all sessions",
      ctaDetail: "Explore session",
      bookNow: "Book Now",
      bookNowAria: "Book — {title}",
      exploreAria: "Explore — {title}",
      galleryLabel: "Browse our sessions",
      prev: "Previous session",
      next: "Next session",
      empty: "No sessions are available right now. Check back soon.",
    },
    pathologies: {
      badge: "What we treat",
      heading1: "Explore",
      heading2: "by condition",
      sub: "Dedicated assessments for specific health domains.",
      cta: "Learn more",
      ctaDetail: "Explore",
    },
    healthNeeds: {
      badge: "Symptoms & needs",
      heading1: "I know what I feel,",
      heading2: "not who to see",
      sub: "Describe your need and discover the right disciplines.",
      practicesLabel: "Suggested practices",
      viewAll: "Explore all health needs",
    },
    careJourneys: {
      titles: {
        "les-troubles-de-l-apprentissage": "Learning Difficulties",
        "le-vertige-positionnel": "Vertigo",
        "la-maladie-d-alzheimer": "Alzheimer's Disease",
        "sante-holistique": "Holistic Health",
        "tecar-therapie": "TECAR Therapy",
        "kinesitherapie-&-avc": "Physiotherapy & Stroke",
        "grossesse-&-maternite": "Pregnancy & Motherhood",
      },
    },
    team: {
      badge: "Our Specialists",
      heading1: "An exceptional",
      heading2: "team",
      sub: "Meet the practitioners who make up the Wenaya ecosystem.",
      cta: "Meet our specialists",
    },
    recruitment: {
      badge: "Are you a practitioner?",
      heading1: "Join the Wenaya team",
      heading2: "",
      desc: "Come enrich our team and offer your patients a unique, collaborative setting focused on their overall well-being.",
      cta: "Join us",
    },
    recruitmentModal: {
      title: "Join the Wenaya team",
      subtitle: "Tell us your specialty and we'll get back to you shortly.",
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone number",
      specialty: "Specialty",
      message: "Message",
      firstNamePh: "Your first name",
      lastNamePh: "Your last name",
      emailPh: "your@email.com",
      phonePh: "+212 6 XX XX XX XX",
      specialtyPh: "e.g. physiotherapy, nutrition…",
      messagePh: "Your message (optional)...",
      submit: "Submit",
      close: "Close",
      sending: "Sending...",
      messageOptional: "Message (optional)",
      errorRequired: "Please fill in the required fields.",
      errorEmail: "Please enter a valid email address.",
      errorServer: "Server error",
      errorGeneric: "Something went wrong. Please try again.",
      successTitle: "Thank you!",
      successMsg:
        "Your application has been received. We'll get back to you shortly.",
    },
    practical: {
      badge: "Homecare services",
      heading1: "Home care",
      heading2: "services",
      servicesLabel: "Our services",
      servicesValue: "Care assistance & nursing care at home",
      servicesSub:
        "Full medical follow-up · Overnight monitoring · Support for elderly people",
      stepLabel: "First step",
      stepValue: "An initial assessment at home",
      stepSub:
        "Carried out by our nursing team leader, to tailor the care to each medical and family situation",
      contactLabel: "Contact",
      contactValue: "Contact our team to arrange availability",
      contactSub: `${BUSINESS_INFO.phoneDisplay} · ${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
      name: "Wenaya Homecare Services",
      tagline: "Care assistance & nursing care at home",
      city: "Casablanca",
      ctaPage: "Discover our homecare services",
      ctaCall: "Call Wenaya Homecare",
      imageAlt: "Wenaya homecare services",
    },
    news: {
      badge: "News",
      heading1: "Our latest",
      heading2: "news",
      cta: "View all articles",
    },
  },
  expertiseSection: {
    badge: "Our Experts",
    heading1: "A multidisciplinary",
    heading2: "team",
    subtitle: "A team to support you.",
    p1: "Physiotherapy, osteopathy, psychology, nutrition, speech therapy and more — a multidisciplinary center in Casablanca for complete, coordinated care.",
    cta: "Meet our specialists",
  },
  entreprises: {
    hero: {
      logoAlt: "Wenaya Corporate Programs",
      badge: "Wenaya Corporate Programs",
      heading1: "Cultivate well-being.",
      heading2: "Reap performance.",
      desc: "A health partner for your teams and your HR challenges.",
      bullets: [
        "Reduce absenteeism and psychosocial risks",
        "Boost engagement and productivity",
        "Attract and retain talent",
      ],
      cta1: "Schedule a 30-minute conversation",
      cta2: "Browse our resources",
      scrollHint: "Explore",
      stats: {
        therapeutes: "certified therapists",
        collaborateurs: "employees supported",
        piliers: "intervention pillars",
      },
    },
    programs: {
      badge: "Wenaya Corporate Programs",
      heading1: "A tailored",
      heading2: "approach",
      sub: "Our offer and our key themes.",
      tabPublics: "Our audiences",
      tabOffre: "Our offer",
      tabThematiques: "Themes",
      autoRotate: "Auto · 5s",
      audiences: [
        {
          title: "SMEs & Mid-caps",
          subtitle: "10 – 500 employees",
          desc: "Turnkey, flexible programs adapted to your budget: a health benefit without complexity.",
        },
        {
          title: "Large Groups",
          subtitle: "500+ employees",
          desc: "Multi-site deployment, consolidated reporting and a dedicated steering committee, with impact indicators.",
        },
        {
          title: "HR Consulting Firms",
          subtitle: "Strategic partners",
          desc: "Co-build programs for your clients: field expertise, digital platform and white-label support.",
        },
      ],
      offers: [
        {
          title: "Adapted to your schedule",
          desc: "Lunch breaks, evenings or weekends, without lost productivity.",
        },
        {
          title: "Anonymous and confidential",
          desc: "A private space per employee; anonymized, secure data.",
        },
        {
          title: "A la carte or program",
          desc: "Individual, group or full cycles: the format that fits.",
        },
        {
          title: "In-person and digital",
          desc: "On-site and remote: teleconsultations and online follow-up.",
        },
        {
          title: "Impact reporting",
          desc: "Anonymized indicators and quarterly reports to measure ROI.",
        },
        {
          title: "Dedicated support",
          desc: "A dedicated account manager, a multidisciplinary team, administrative support.",
        },
      ],
      themes: [
        {
          title: "MSD prevention and ergonomics",
          desc: "Awareness and practical workshops to prevent musculoskeletal disorders.",
        },
        {
          title: "Nutrition and dietary wellness",
          desc: "Workshops and nutritional follow-up to improve employee health and energy.",
        },
        {
          title: "Stress management and burnout prevention",
          desc: "Listening unit, sophrology and psychosocial risk prevention.",
        },
        {
          title: "Personal development and work/life balance",
          desc: "Coaching and guidance on time and priority management.",
        },
        {
          title: "Team cohesion and leadership",
          desc: "Wellness team building and health-driven leadership programs.",
        },
      ],
      ilsNousFontConfiance: "They trust us",
      // Live Wenaya corporate page = 5 partner positions. #1-#3 identified from the
      // logo artwork itself (OCR) + Wenaya's own public posts naming PwC as a
      // partner. #4 and #5 remain UNIDENTIFIED (see TrustBandSection.tsx): they are
      // kept as unnamed positions with a neutral alt, never as guessed names.
      partners: ["PwC", "Majorel", "Webhelp", "Partner", "Partner"],
    },
    approach: {
      badge: "How it works",
      heading1: "Our method",
      heading2: "in 4 steps",
      sub: "From audit to impact, a structured approach.",
      steps: [
        {
          title: "Needs audit",
          desc: "Confidential diagnosis via anonymous questionnaire and HR discussion.",
        },
        {
          title: "Custom plan",
          desc: "Program tailored to your challenges and constraints.",
        },
        {
          title: "Deployment",
          desc: "Interventions, listening cells, digital platform; continuous adaptation.",
        },
        {
          title: "Monitoring and reporting",
          desc: "Anonymized indicators, quarterly report and plan adjustment.",
        },
      ],
      boardBadge: "Our expert committee",
      boardHeading: "Health professionals",
      boardDesc:
        "A multidisciplinary team of certified therapists to cover all your teams' needs.",
      experts: [
        { name: "Dr. Sarah Benali", role: "Occupational Medicine" },
        { name: "Amine Laaroussi", role: "Physiotherapy" },
        { name: "Khadija Amrani", role: "Nutrition" },
        { name: "Yasmine Ouazzani", role: "Psychology" },
      ],
      featuredCallout: {
        title: "Prevention Program",
        stat: "Prevention & follow-up",
        desc: "A complete prevention program combining individual assessments, group workshops and digital follow-up to sustainably reduce absenteeism.",
        longDesc:
          "Each employee receives a confidential initial assessment (physical, mental, nutritional), followed by a personalized roadmap of individual sessions, group workshops, and digital support — with anonymized HR impact reports every quarter.",
        link: "Learn more",
      },
      valueProps: [
  {
    "title": "Multidisciplinary team",
    "desc": "Complementary expertise tailored to your teams’ needs.",
    "stat": "Coordination"
  },
  {
    "title": "Personalized follow-up",
    "desc": "Follow-up arrangements agreed with your organization.",
    "stat": "Tailored"
  },
  {
    "title": "Shared objectives",
    "desc": "Objectives and indicators agreed at the start of the program.",
    "stat": "Follow-up"
  }
],
      stats: [
  {
    "number": "Listen",
    "label": "understand your needs"
  },
  {
    "number": "Assess",
    "label": "define priorities"
  },
  {
    "number": "Support",
    "label": "tailor the pathway"
  },
  {
    "number": "Follow up",
    "label": "adjust over time"
  }
],
      comparison: {
        heading: "Without WCP / With WCP",
        sub: "The difference a structured approach makes.",
        without: [
          {
            label: "Recurrent absenteeism",
            desc: "Unexpected sick leave that disrupts teams",
          },
          {
            label: "Ignored psychosocial risks",
            desc: "Chronic stress and burnout risks without support",
          },
          {
            label: "High turnover",
            desc: "Talents leaving due to lack of recognition and well-being",
          },
          {
            label: "Declining productivity",
            desc: "Loss of engagement and performance linked to employee health",
          },
        ],
        with: [
          {
            label: "Prevention and follow-up",
            desc: "Proactive prevention that measurably reduces sick leave",
          },
          {
            label: "Prioritized mental health",
            desc: "Accessible, destigmatized psychological support for all",
          },
          {
            label: "Retained talent",
            desc: "A health benefit that boosts attractiveness and retention",
          },
          {
            label: "Sustainable performance",
            desc: "Healthier, more engaged and more productive teams",
          },
        ],
      },
    },
    cta: {
      supportBadge: "Your dedicated team",
      supportHeading: "Support at every stage",
      supportDesc:
        "We don't just deploy a program — we build a relationship. From design to follow-up, a team supports you.",
      supportCards: [
        {
          title: "Dedicated support",
          desc: "A dedicated account manager for your company, a team of therapists and responsive administrative support.",
        },
        {
          title: "Turnkey tools",
          desc: "Digital platform, communication materials, presentation sheets and monitoring dashboard.",
        },
        {
          title: "Reporting & ROI",
          desc: "Customized indicators, progress reports and impact measurement to steer your program.",
        },
      ],
      dirigeantsBadge: "For your leaders",
      dirigeantsHeading: "Your leaders are your advantage",
      dirigeantsDesc:
        "Premium health support for your executives and leaders. Complete check-up, personalized follow-up and priority access to our therapists.",
      dirigeantsBullets: [
        "Complete health check-up with our specialists",
        "Personalized and confidential follow-up",
        "Priority access to consultations",
      ],
      dirigeantsCta: "Learn more",
      imageBadge: "Executive program",
      quote:
        "« We deploy an annual Wenaya program for over 900 employees. The team's ability to adapt formats to our field constraints — multi-site, overloaded schedules, variable time slots — makes all the difference. Adoption exceeds our expectations. »",
      quoteAttr: "HR Director, multinational consulting firm · +900 employees",
      cta1: "Schedule a 30-minute conversation",
      cta2: "Request a custom quote",
      contact:
        `${BUSINESS_INFO.street} · ${BUSINESS_INFO.city} · ${BUSINESS_INFO.phoneDisplay}`,
      newsletter: {
        heading: "Stay informed",
        sub: "Receive our news, case studies and wellness tips for your company.",
        placeholder: "Your email address",
        btn: "Subscribe",
      },
    },
    modularity: {
      title: "A modular approach",
      subtitle: "Build the program that matches your challenges.",
      pillars: [
        {
          title: "Prevention & Assessments",
          desc: "Assessments and early screening.",
        },
        {
          title: "Mental Health",
          desc: "Listening unit and stress management.",
        },
        {
          title: "Physical & Nutrition",
          desc: "Physiotherapy, nutrition, MSD prevention.",
        },
        {
          title: "Performance & Leadership",
          desc: "Coaching, leadership and cohesion.",
        },
      ],
    },
    levels: {
      title: "Where to start?",
      subtitle: "Three levels of support.",
      idealLabel: "Ideal for",
      includesLabel: "Includes",
      durationLabel: "Duration",
      pricing: "Tailored pricing on request",
      ctaQuote: "Request a quote",
      tiers: [
  {
    "title": "Discovery",
    "subtitle": "Spark the change.",
    "ideal": "Initiate a well-being approach",
    "includes": "Talks, workshops, well-being days and shared experiences according to your needs.",
    "duration": "Scope and frequency by quotation"
  },
  {
    "title": "Annual Program",
    "subtitle": "Make well-being last.",
    "ideal": "Build ongoing support",
    "includes": "Initial assessments, individual and group support, follow-up and adjustments within the agreed scope.",
    "duration": "Annual program; frequency and inclusions specified in the contract"
  },
  {
    "title": "Transformation",
    "subtitle": "Evolve management practices.",
    "ideal": "Support managers and teams",
    "includes": "Training, leadership, communication, team cohesion and psychosocial risk prevention.",
    "duration": "Duration and frequency by quotation"
  }
],
    },
    packs: {
      title: "Concrete examples.",
      subtitle: "Three ready-to-use packs.",
      cta: "Request a personalized quote",
      items: [
  {
    "level": "Discovery",
    "name": "Discovery",
    "pitch": "Spark the change.",
    "features": [
      "Talks and workshops tailored to your needs",
      "Well-being days and shared experiences",
      "Scope, duration and prices by quotation"
    ],
    "ideal": "To initiate a well-being approach."
  },
  {
    "level": "Annual Program",
    "name": "Annual Program",
    "pitch": "Make well-being last.",
    "features": [
      "Initial assessments and individual goals within the agreed scope",
      "Individual and group multidisciplinary support",
      "Follow-up and adjustments throughout the program",
      "Frequency, duration and pricing model agreed in the proposal"
    ],
    "ideal": "To build ongoing support."
  },
  {
    "level": "Transformation",
    "name": "Transformation",
    "pitch": "Evolve management practices.",
    "features": [
      "Training and leadership",
      "Communication, team cohesion and psychosocial risk prevention",
      "Support and follow-up based on agreed objectives",
      "Scope, duration and prices by quotation"
    ],
    "ideal": "To support organizational practices."
  }
],
    },
    programmes: {
      title: "Wenaya Corporate Programs",
      subtitle: "Proven methods adapted to your company.",
      discoverLabel: "Discover",
      swipeLabel: "Swipe to explore",
      prevLabel: "Previous program",
      nextLabel: "Next program",
      back: "Back to programs",
      backEnterprise: "Back to enterprise",
      practicalLabel: "Practical information",
      requestQuote: "Request a quote",
      othersLabel: "Explore our other programs",
      othersCta: "View all programs",
      ctaTitle: "Transform the health of your teams",
      ctaDesc: "A 30-minute conversation to discuss your needs and next steps.",
      ctaPrimary: "Schedule a 30-minute conversation",
      ctaNote: "Response within 24 working hours. No commitment.",
      newTab: "opens in a new tab",
    },

    thematiques: {
      title: "Key themes",
      subtitle: "The topics that matter to your teams.",
      selectLabel: "Theme",
      themes: [
        { title: "MSD Prevention", desc: "Prevent screen-related MSDs." },
        {
          title: "Nutrition & Energy",
          desc: "Boost health, energy and focus.",
        },
        {
          title: "Stress Management",
          desc: "Listening service, sophrology, breathwork.",
        },
        { title: "Work/Life Balance", desc: "Coaching and time management." },
        {
          title: "Cohesion & Leadership",
          desc: "Cohesion and leadership through health.",
        },
      ],
    },
    yolo: {
      tag: "YOLO — You Only Live Once",
      title: "A unique program in Morocco",
      subtitle:
        "YOLO is a prevention and support program designed for companies that want to go further.",
      pitch:
        "An immersive journey combining individual assessments, group workshops, digital follow-up and personalized support to sustainably transform your employees' health.",
      collab: {
        title: "For employees",
        items: [
          "Complete confidential health check-up",
          "Monthly wellness workshops",
          "Personalized follow-up with a dedicated therapist",
          "Digital platform with resources and challenges",
          "In-person and teleconsultation options",
          "Wellness referral program",
          "Exclusive YOLO community",
        ],
      },
      rh: {
        title: "For HR",
        items: [
          "Anonymized dashboard with key indicators",
          "Proactive alerts and recommendations",
          "Quarterly impact reports",
          "Dedicated health steering committee",
        ],
      },
      securite: {
        title: "Confidentiality & data protection",
        items: [
  {
    "title": "Individual information",
    "desc": "Individual health information is not intended to be shared with employers."
  },
  {
    "title": "Group reporting",
    "desc": "Reporting arrangements must preserve individuals’ confidentiality."
  },
  {
    "title": "Prior information",
    "desc": "Purposes and recipients are specified before collection."
  },
  {
    "title": "Your rights",
    "desc": "See our privacy policy for contact information."
  },
  {
    "title": "Program scope",
    "desc": "Data processing arrangements are set out in the contractual documentation."
  }
],
      },
      footer:
        "The YOLO program is included in our Advanced and Premium plans. Contact us for a customized deployment.",
    },
    howItWorks: {
      title: "How it works",
      subtitle: "A partnership in 4 steps.",
      steps: [
        { title: "Diagnostic", desc: "A confidential audit of your needs." },
        { title: "Design", desc: "A custom program." },
        { title: "Deployment", desc: "On-site or remote." },
        { title: "Monitoring", desc: "Indicators and adjustments." },
      ],
    },
    imageBreak: {
      quote: "Employee well-being is not an expense, it's an investment.",
    },
    stickyCta: {
      cta: "Discuss your team’s needs",
    },
    stats: {
      title: "Objectives agreed together",
      desc: "Follow-up tailored to the scope of the program.",
      items: [
  {
    "value": "Initial assessment",
    "label": "identify needs",
    "source": "As agreed in the program"
  },
  {
    "value": "Support",
    "label": "combine individual and group formats",
    "source": "Scope defined in the proposal"
  },
  {
    "value": "Follow-up",
    "label": "review and adjust",
    "source": "Indicators agreed together"
  }
],
      band: "One partner, complementary expertise, a program tailored to your teams.",
    },
    testimonials: {
  "title": "Our method",
  "subtitle": "Support built together.",
  "prev": "Previous step",
  "next": "Next step",
  "items": [
    {
      "quote": "Understand your organization’s needs and agree on objectives together.",
      "author": "Initial assessment"
    },
    {
      "quote": "Combine individual and group formats within the agreed scope.",
      "author": "Support"
    },
    {
      "quote": "Review the agreed indicators and adjust the program.",
      "author": "Follow-up"
    }
  ]
},
    downloads: {
      title: "Resources for HR departments",
      subtitle: "Share internally.",
      items: [
        {
          title: "Company program presentation",
          desc: "Our vision and method.",
          link: "https://www.wenaya.com/downloads/wenaya-presentation-entreprise.pdf",
        },
        {
          title: "White Paper",
          desc: "The real cost of unhappiness at work.",
          link: "https://www.wenaya.com/downloads/wenaya-livre-blanc-cout-mal-etre.pdf",
        },
      ],
    },
    faq: {
      title: "Questions from HR departments",
      items: [
  {
    "q": "How is collected data protected?",
    "a": "Individual health information is not intended to be shared with employers. Reporting arrangements must preserve individuals’ confidentiality. See our privacy policy and program terms."
  },
  {
    "q": "How do you encourage participation?",
    "a": "Formats are selected according to needs, and participation remains an individual choice."
  },
  {
    "q": "What results can I expect, and when?",
    "a": "Objectives, indicators and review dates are agreed at the outset. Results depend on context and participation; no numerical outcome is guaranteed."
  },
  {
    "q": "How do you work with our existing providers?",
    "a": "Scope and coordination are agreed before deployment."
  },
  {
    "q": "What are the billing terms?",
    "a": "The proposal specifies services, duration, frequency, price and adjustment terms."
  },
  {
    "q": "Can you work across multiple sites?",
    "a": "Geographic coverage and on-site or remote arrangements are confirmed with our team."
  },
  {
    "q": "Can the program evolve?",
    "a": "Available adjustments and their terms are specified in the contract."
  }
],
    },
    trustLogos: {
      title: "They trust us",
    },
    contactSection: {
      eyebrow: "Contact",
      heading: "Let's discuss your workplace wellbeing project",
      sub: "30 minutes to understand your challenges. No obligation.",
      emailLabel: "Email",
      email: "corporate@wenaya.com",
      phoneLabel: "Phone",
      phone: BUSINESS_INFO.phoneDisplay,
      addressLabel: "Address",
      address: `${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
      bookingCta: "Schedule a 30-minute conversation",
      bookingAria: "Schedule a 30-minute conversation (new tab)",
      quoteHeading: "Request a tailored quote",
      quoteSub: "We'll get back to you within one business day. No commitment.",
      companyNameLabel: "Company name",
      companyNamePlaceholder: "Company name",
      firstNameLabel: "First name",
      firstNamePlaceholder: "Your first name",
      lastNameLabel: "Last name",
      lastNamePlaceholder: "Your last name",
      emailFieldLabel: "Email",
      emailFieldPlaceholder: "you@company.co",
      phoneFieldLabel: "Phone",
      phonePlaceholder: "Phone",
      teamSizeLabel: "Team size",
      teamSizePlaceholder: "Select team size",
      teamSizeOptions: [
        { value: "less-than-50", label: "Fewer than 50" },
        { value: "50-250", label: "50 to 250" },
        { value: "250-1000", label: "250 to 1,000" },
        { value: "1000-plus", label: "More than 1,000" },
      ],
      programmeLevelLabel: "Which level are you interested in?",
      programmeLevelPlaceholder: "Select a level",
      programmeLevelOptions: [
        { value: "undecided", label: "To be determined together" },
        { value: "discovery", label: "Discovery — one-off event" },
        {
          value: "annual-programme",
          label: "Annual Program — long-term approach",
        },
        {
          value: "transformation",
          label: "Transformation — management culture",
        },
      ],
      descriptionLabel: "Your project",
      descriptionPlaceholder:
        "Describe your project or your challenges in a few lines...",
      submit: "Send",
      fetching: "Sending...",
      success:
        "Your request has been sent successfully. We'll get back to you within one business day.",
      error: "An error occurred. Please try again.",
    },
    consultWidget: {
      close: "Close",
      alt: "Corporate wellness",
      heading: "Let's Build a Healthier Workplace",
      body: "A 30-minute conversation to discuss your teams’ needs.",
      cta: "Schedule a 30-minute conversation",
      pillAria: "30-minute conversation",
    },
    retreat: {
      badge: "Corporate Retreats",
      heading1: "Step outside the routine.",
      heading2: "Focus on what matters.",
      lead: "Experiences designed around your teams and your objectives.",
      chaptersIntro:
        "Three directions, freely composed from our existing expertise.",
      prev: "Previous retreat",
      next: "Next retreat",
      counter: "Retreat",
      chapters: [
        {
          number: "01",
          title: "Reset & Recharge",
          theme: "Mental health — Recovery — Balance",
          desc: "Calm, recovery and mental wellbeing workshops.",
          capabilities: [
            "Stress management",
            "Mental wellbeing",
            "Recovery & balance",
          ],
        },
        {
          number: "02",
          title: "Team Health & Cohesion",
          theme: "Connection — Leadership — Collective energy",
          desc: "Communication, emotional intelligence and leadership.",
          capabilities: [
            "Communication",
            "Leadership & cohesion",
            "PCM workshops",
          ],
        },
        {
          number: "03",
          title: "Active Wellness",
          theme: "Movement — Prevention — Nutrition",
          desc: "Mobility, TMS prevention and nutrition.",
          capabilities: [
            "Mobility & physical",
            "TMS prevention",
            "Nutrition & energy",
          ],
        },
      ],
      design: {
        badge: "Build Your Retreat",
        title: "No retreat should be one-size-fits-all.",
        intro:
          "Wenaya starts with your objectives, brings in the right expertise, defines the right format, and shapes the experience.",
        steps: [
          {
            number: "01",
            label: "Objective",
            desc: "Understand your team's needs.",
          },
          {
            number: "02",
            label: "Expertise",
            desc: "Bring in the right expertise.",
          },
          { number: "03", label: "Format", desc: "Define the format." },
          { number: "04", label: "Experience", desc: "Shape the experience." },
        ],
      },
      preCta: "Let's build the right experience for your team.",
      cta: "Design my Corporate Retreat",
    },
    footer: {
      desc: "Multidisciplinary health center in Casablanca, serving companies.",
      solutions: { title: "Solutions", links: ["For companies"] },
      resources: { title: "Resources", links: ["FAQ"] },
      contact: {
        title: "Contact",
        phone: BUSINESS_INFO.phoneDisplay,
        address: BUSINESS_INFO.street,
        city: `${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
        email: "contact@wenaya.com",
      },
      aPropos: { title: "About", links: ["About us", "Our specialties"] },
      copyright: "© {year} Wenaya. All rights reserved.",
      hours: BUSINESS_INFO.hours.en,
    },
  },
  faq: {
    heading1: "Frequently Asked",
    heading2: "Questions",
    sub: "Everything you need to know about Wenaya Clinic, our care, our wellness programs and our corporate services.",
    q1: {
      q: "What types of care are offered at the clinic?",
      a: "Wenaya Clinic offers a wide range of multidisciplinary care: physiotherapy, osteopathy, clinical psychology, neuropsychology, nutrition, speech therapy, naturopathy, psychomotricity and complementary therapies. Each patient receives a complete assessment to direct their care to the specialist(s) best suited to their needs.",
    },
    q2: {
      q: "How is the collected data protected?",
      a: "See our privacy policy for processing purposes, recipients and how to exercise your rights. Contact our team with questions about the scope of your program.",
    },
    q3: {
      q: "Do I need a prescription to consult?",
      a: "No, a prescription is not required to consult our specialists. However, for certain specific treatments or reimbursement by your insurance, a medical prescription may be required. Our team assists you with administrative procedures.",
    },
    q4: {
      q: "How long does it take to get an appointment?",
      a: "Wait times vary by specialty and urgency. On average, an appointment is available within 24 to 72 hours for a first consultation. Urgent cases are prioritized. You can book online, by phone or directly at the clinic reception.",
    },
    q5: {
      q: "Are consultations reimbursed?",
      a: "Many mutual insurance companies and health insurers cover all or part of our consultations. We recommend checking with your insurer. Wenaya provides all necessary supporting documents (treatment sheet, invoice, report) to facilitate your reimbursement.",
    },
    q6: {
      q: "Do you offer online consultations?",
      a: "Yes, Wenaya offers teleconsultations in psychology, nutrition and wellness follow-up. These consultations take place on a secure platform, accessible from your patient portal. Physiotherapy and osteopathy consultations require physical presence.",
    },
    q7: {
      q: "How does a first consultation work?",
      a: "Your first consultation begins with an in-depth interview to understand your history, symptoms and goals. Depending on the specialty, clinical exams or specific assessments may be conducted. Following this session, a personalized care plan is proposed to you.",
    },
    q8: {
      q: "What results can I expect from the care, and how long does it take?",
      a: "Results vary depending on the condition, its chronicity and your commitment to the care plan. Some patients feel improvement from the first sessions, while others require longer follow-up. Your practitioner establishes clear, measurable goals with you, reassessed regularly.",
    },
    q9: {
      q: "How do you ensure employee engagement in corporate programs?",
      a: "Engagement relies on a progressive, non-intrusive approach: engaging internal communication, respect for confidentiality, flexible formats (in-person/digital), and continuous adaptation based on employee feedback. We also support HR in program promotion.",
    },
    q10: {
      q: "How does the intervention work with my existing HRIS?",
      a: "Wenaya integrates alongside your existing HR tools. We provide anonymized aggregated reports that can be exported to your systems. No individual health data is shared with the employer. Technical integration is simple and fast.",
    },
    q11: {
      q: "Can you intervene outside Casablanca?",
      a: "Yes, we work throughout Morocco via our digital platform for teleconsultations and follow-up. For in-person interventions (workshops, assessments, conferences), our team can travel on-site based on your needs and location.",
    },
    q12: {
      q: "How flexible is the program if our needs change?",
      a: "Our programs are designed to evolve with you. Adjustable modules, addition or removal of services, adaptation of formats and volumes — we adapt to your constraints and evolving needs, without penalty.",
    },
    q13: {
      q: "What are the billing terms for companies?",
      a: "We offer several models: monthly subscription per employee, customized annual package or per-service billing. A detailed quote is prepared after auditing your needs. Electronic billing with legal mentions compliant with Moroccan regulations.",
    },
    q14: {
      q: "Where is Wenaya Clinic located and what are the hours?",
      a: `Wenaya Clinic is located at ${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}. Opening hours: ${BUSINESS_INFO.hours.en}. Parking is available nearby. The clinic is accessible by public transport (tram, bus).`,
    },
  },
  blog: {
    badge: "Blog",
    heading1: "Insights",
    heading2: "& Research",
    sub: "Discover our articles, expert advice, and insights on healthcare, medical specialties, and everyday wellbeing.",
    subLead: "Discover our articles, expert advice, and insights",
    subAccent: "on healthcare, medical specialties, and everyday wellbeing.",
    dernierArticle: "Latest article",
    minLecture: "min read",
    aucunArticle: "No articles yet.",
    tous: "All",
    aucunDansCategorie: "No articles in this category.",
    lireArticle: "Read article",
    accueil: "Home",
    contenu: "Content",
    partager: "Share",
    copier: "Copy",
    copie: "Copied!",
    articlesConnexes: "Related articles",
    retourArticles: "Back to articles",
    unavailableTitle: "Article temporarily unavailable",
    unavailableText:
      "Our blog feed is temporarily unreachable. This article may still be online — please try again in a few moments.",
    relatedHeading: "Keep reading",
    bookSession: "Book a session with {name}",
    newsletterHeading: "Stay at the forefront of preventive medicine",
    newsletterSub:
      "Receive our latest articles, research and protocols directly in your inbox.",
    newsletterBadge: "Newsletter",
    newsletterPlaceholder: "Your email address",
    newsletterBtn: "Subscribe",
  },
  homeBlog: {
    badge: "BLOG",
    heading1: "Our latest",
    heading2: "articles.",
    sub: "Find our content on prevention, longevity, performance, and the health issues that matter in everyday life.",
    voirTous: "View all articles",
  },
  contact: {
    badge: "Contact",
    heading1: "Book an",
    heading2: "appointment",
    sub: `Our team is available ${BUSINESS_INFO.hours.en}.`,
    adresse: "Address",
    telephone: "Phone",
    email: "Email",
    horaires: "Hours",
    addressLine1: BUSINESS_INFO.street,
    addressLine2: `${BUSINESS_INFO.city} ${BUSINESS_INFO.postalCode}`,
    phone: BUSINESS_INFO.phoneDisplay,
    emailAddr: "contact@wenaya.com",
    hoursWeek: BUSINESS_INFO.hours.en,
    hoursClosed: "Closed on Sunday",
    formTitle: "Send us a message",
    prenom: "First name",
    nom: "Last name",
    emailForm: "Email",
    telephoneForm: "Phone",
    message: "Message",
    prenomPlaceholder: "Your first name",
    nomPlaceholder: "Your last name",
    emailPlaceholder: "your@email.com",
    telPlaceholder: "+212 6 XX XX XX XX",
    messagePlaceholder: "Your message...",
    envoyer: "Send",
    sending: "Sending...",
    errorRequired: "Please fill in the required fields.",
    errorServer: "Server error",
    errorGeneric: "An error occurred. Please try again.",
    successTitle: "Thank you!",
    successMsg:
      "Your message has been sent successfully. We will reply within 24 hours.",
    sessionNotice: "Inquiry for",
    sessionPrefill: "Hello, I would like to book a spot for the group session:",
    slotNotice: "Requested slot:",
    recruitmentLabel: "Recruitment",
    recruitmentJoin: "Join the Wenaya team",
    recruitmentPrefill:
      "Hello, I would like to join the Wenaya team as a practitioner.",
    bookingHeading1: "Request",
    bookingHeading2: "an appointment",
    bookingSub:
      "Send your request to our team. Your appointment will be confirmed after we check availability and discuss the details with you.",
    bookingFormTitle: "Your request",
    bookingCategory: "What support are you looking for?",
    bookingCategoryPlaceholder: "Select an option",
    bookingCategories: [
      { value: "assessment", label: "A Wenaya assessment" },
      { value: "consultation", label: "A consultation with a specialist" },
      { value: "practice", label: "A practice / treatment" },
      { value: "group-session", label: "A session or workshop" },
      { value: "homecare", label: "Homecare services" },
      { value: "unsure", label: "I'm not sure yet" },
    ],
    assessmentPrefill: "Hello, I would like to discuss a Wenaya assessment with your team.",
    bookingDetails: "Tell us what you need",
    bookingDetailsPlaceholder:
      "Tell us the practice, specialist, session, or any useful details.",
    bookingSubmit: "Send my request",
    bookingSuccessMsg:
      "Your request has been sent. Our team will contact you to guide you and confirm the next steps.",
  },
  cookieConsent: {
  "close": "Close",
  "title": "Your privacy preferences",
  "description": "Necessary cookies keep the site working. Audience measurement stays disabled unless you agree.",
  "accept": "Accept analytics",
  "decline": "Decline",
  "privacy": "Privacy policy"
},
  conditions: {
    badge: "Legal",
    heading1: "Terms",
    heading2: "& Conditions",
    sections: [
      "Legal Notices",
      "Definitions",
      "Platform Usage",
      "Service Operation and Payment",
      "Intellectual Property",
      "Terms Content",
      "Personal Data Processing",
      "Acceptance of Terms",
    ],
    lastUpdate: "Updated on 20/08/2024",
    content: {
      legalNotices:
        'The publisher of the website www.wenaya.ma and the Wenaya mobile application (both hereinafter referred to as the "Platform"), as well as the SAAS partners.wenaya.com, the hosting of the Platform and the processing of its data are provided by Wenaya Technology, a Limited Liability Company with a share capital of 200,000.00 MAD, whose registered office is located at 7 RUE AHMED TOUKI ETG 2 APT 10 20000 CASABLANCA, registered with the Trade Register of Casablanca under number 615117, duly represented for the purposes hereof by its Manager (hereinafter referred to as "Wenaya Technology").',
      definitions:
        "These Terms aim to define the terms and conditions under which Wenaya Technology makes its Platform available to Members. These Terms apply to any access to or use of the Platform and its information by any person, whether a Member or Non-Member.\n\nFor the purposes of these Terms, the following definitions apply:\n\nUser(s): Any person who benefits from Wenaya Technology's Services through its Platform, whether for their own account or for the account of others.\n\nBeneficiary(ies): Any natural person close to the User who benefits from Wenaya Technology's Services through the User's personal account on the Platform and under the User's responsibility.\n\nContract: The Intermediation Contract for Paramedical Services concluded between Wenaya Technology and the User or between Wenaya Technology and the Practitioner, serving as the legal framework for the contractual relationship between the Parties.\n\nService(s): The intermediation service(s) in paramedical care provided by Wenaya Technology to the User and the Practitioner in accordance with the provisions of the Contract.\n\nParamedical Service(s): All services provided by paramedical professionals under the conditions set by Law No. 45-13 on the practice of rehabilitation, readaptation, and functional reintegration professions, as well as all types of nursing care provided by nurses under the conditions set by Law No. 43-13 on the practice of nursing professions.\n\nPractitioner(s): Any natural person who provides the above-mentioned Paramedical Services to Users and Beneficiaries of the Service.\n\nMember(s): Any person who benefits from Wenaya Technology's Services through the Platform and in accordance with the Contract, namely Users, Beneficiaries, and Practitioners.\n\nNon-Member(s): Any person who accesses the Platform and/or uses Wenaya Technology's Services through it.\n\nPlatform: The WENAYA mobile application, as well as its extensions, updates, and ports to all platforms, the operation of which is detailed in these Terms and the user manual.\n\nPersonal Data: All personal data on Users, Beneficiaries, and Practitioners that Wenaya Technology may collect under the Contract and to ensure proper execution of the Service as defined in the Contract.\n\nService Pricing: The list of Paramedical Services subject to WENAYA's intermediation, and the applicable tariffs for each Service according to its conditions of execution.",
      platformUsage:
        "To become a Member of the Platform, in addition to entering into the Contract with WENAYA, any internet or mobile user must create an account on the Platform to access it. Upon registration, the Member undertakes to provide accurate, sincere, and up-to-date information. The Member must also regularly verify the information concerning them in order to maintain its accuracy.\n\nThe Member must provide a valid email address, through which Wenaya Technology will send an account creation confirmation. The same email address cannot be used multiple times to create several accounts on the Platform. Any communication made by Wenaya Technology and its partners through the aforementioned email address is therefore deemed to have been received and read by the Member. The latter therefore undertakes to regularly consult the messages received at the communicated email address and, if necessary, to respond within a reasonable time.\n\nEach Member is entirely responsible for protecting their chosen password. They are encouraged to use complex passwords. In case of forgotten password, they have the possibility to generate a new one. The password guarantees the confidentiality of the information contained in their account and the Member is prohibited from transmitting or communicating it to a third party, it being understood that Wenaya Technology will never ask a Member to communicate their password. Otherwise, Wenaya Technology cannot be held responsible for unauthorized access to its Members' accounts.\n\nWenaya Technology reserves the exclusive right to possibly delete a Member's account in the following cases: If the Member violates these Terms; If the account remains inactive for six (6) consecutive months; If the Contract between Wenaya Technology and the Member is terminated for any reason whatsoever; If the Member initiates any legal action against WENAYA TECHNOLOGY for any reason whatsoever. Such deletion shall not constitute damage for the excluded Member who cannot claim any compensation thereof.\n\nEach Member is free to delete their account. To do so, the Member must contact WENAYA via email or other contact form available on the Platform, and clearly indicate that they wish to delete their account. Without prejudice to the provisions relating to personal data protection, no recovery of the Member's data will be possible.",
      serviceAndPayment:
        "The optimal functioning of the Platform requires, among other things, an Internet connection, the activation of real-time geolocation for the entire duration of the Member's account connection, and the communication of certain Personal Data. To this end, the Member expressly authorizes Wenaya Technology to collect and store their geolocation and other Personal Data to ensure the quality and sustainability of their Service.\n\nAt the end of a Practitioner's intervention for the benefit of the User or a Beneficiary, the User may rate the Practitioner on the quality of the intervention. This rating will enable Wenaya Technology to improve the quality of its Service.\n\nFor payment of their Service through the Platform, Wenaya Technology provides the Member with a secure area to enter their bank details and other data necessary for any transaction. It is the Member's responsibility to ensure they connect to the Platform through a safe environment.\n\nWenaya Technology takes all reasonable and necessary measures to ensure, at its level, the proper functioning, security, and accessibility of the Platform at all times. In the event of Platform unavailability, Wenaya Technology will take all necessary steps to make the Platform operational again as quickly as possible. Wenaya Technology's obligation in this regard is an obligation of means.\n\nWenaya Technology's liability cannot be engaged due to technical unavailability of the Platform, whether due in particular to force majeure, access restrictions, maintenance, updates, host intervention, strikes, network or geolocation outages, power cuts, incorrect configuration or use of the Member's device, or any factor beyond WENAYA's will or control. Consequently, no Member may claim any damage or compensation.",
      intellectualProperty:
        "The structure of the Platform, as well as the texts, graphics, images, photographs, sounds, videos, databases, source code, computer applications, etc. that compose it or are accessible via the Platform are the property of Wenaya Technology and their respective rights holders and are protected as such by current legislation on intellectual property.\n\nAny representation, reproduction, adaptation, or partial or total exploitation of the content, registered trademarks, and services offered by the Platform, by any means whatsoever, without the prior, express, and written authorization of Wenaya Technology and other rights holders, is strictly prohibited.\n\nEach Member is granted a limited right of access, use, and display of the Platform and its content. This right is granted on a non-exclusive, non-transferable basis and can only be used within the framework of the Contract.\n\nIt is prohibited for the Member to introduce data on the Platform that would modify or be likely to alter its content, appearance, or operation. Wenaya Technology reserves the right to use all legal remedies to put an end to any action contrary to the provisions of this article.",
      cguContent:
        "The provisions of these Terms may be modified at any time at the sole discretion of WENAYA. Members are notified of each update of these Terms through the Platform and have a period of seven (7) days to delete their account in case of non-acceptance of said update, during which period the latest terms in force to which the Member has adhered remain in effect. Upon expiration of said period and if Wenaya Technology has not received a response from the Member, the latter shall be deemed to have fully accepted without reservation the new contractual provisions.\n\nIn the event of a violation of the Terms by a Member, WENAYA reserves the right to take appropriate sanction and compensation measures. WENAYA notably reserves the right to refuse the Member any access to the Platform or its Services temporarily or permanently. These measures may be taken without indication of reason and without prior notice. They cannot engage WENAYA's liability or give rise to any form of compensation.",
      personalData:
        "The information and Personal Data collected by Wenaya Technology through the Platform are subject to processing aimed at ensuring at all times the optimal functioning of the Service and the protection of WENAYA's interests, which implies their collection, retention, adaptation, communication, interconnection, deletion, and generally any processing provided for by Law No. 09-08 on the protection of natural persons with regard to the processing of personal data, declared to and authorized by the CNDP. The recipients of said Data are Wenaya Technology and its subcontractors.\n\nIn accordance with the aforementioned Law No. 09-08, each Member has the right of access, rectification, and opposition to the processing of information concerning them, which they may exercise at any time by sending an email to support@wenaya.com, by sending a registered letter to the address of Wenaya Technology, or by contacting via the contact form available on the Platform.\n\nWenaya Technology undertakes to keep all Personal Data collected strictly confidential, and to ensure that the rights of each Member are preserved in accordance with the provisions of Law No. 09-08 on personal data protection.",
      cguAcceptance:
        "The Member acknowledges having read the terms of these Terms and the Contract before creating their account and using the Platform. They assure Wenaya Technology of having taken all the time to study them thoroughly, having made all arrangements to fully understand the scope of the commitments and responsibilities of the Parties and – if they are a User – having informed the Beneficiaries to the same level. The Member's consent to these provisions is free and informed and – if they are a User – also engages the Beneficiaries under their responsibility.\n\nThe provisions of these Terms also apply to any non-Member person who accesses the Platform and/or benefits from Wenaya Technology's services through it.",
    },
  },
  confidentialite: {
    "badge": "Legal",
    "heading1": "Privacy",
    "heading2": "Policy",
    "sections": [
      "1. Introduction",
      "2. Data Collection",
      "3. Data Usage",
      "4. Basis for Processing",
      "5. Data Sharing",
      "6. Data Security",
      "7. Data Retention",
      "8. Your Rights",
      "9. Cookies and Similar Technologies",
      "10. Changes to This Policy",
      "11. Contact"
    ],
    "lastUpdate": "Last updated: November 15, 2026",
    "content": {
      "intro": "This policy explains data processing associated with the Wenaya Technology website and services. Information specific to a request is provided in the relevant form. Reading this page does not constitute consent to optional processing.",
      "collectedData": "We collect personal information in the following cases: when you register on our platform, when you use our services (appointment scheduling, payments, etc.), and when you interact with our support team. Data collected may include: first and last name, email address, phone number, billing information, appointment information, and health data shared as part of therapeutic services (with your explicit consent).",
      "purposes": "The information we collect is used to: provide you with the requested services, manage your appointments and interactions with therapists, facilitate billing and secure payments, improve the user experience on our platform, and inform you about platform updates, new services, or changes to our policies.",
      "legalBasis": "We collect and process your data based on: the execution of the service contract, your explicit consent, our legal obligations, and our legitimate interest in improving our services.",
      "sharing": "Information needed to handle your request may be shared with the relevant Wenaya team, involved professionals and providers supporting the requested service. Contact Wenaya to learn which recipients are involved in your request.",
      "security": "Contact Wenaya for information about the protection measures and hosting arrangements applicable to your request. The relevant team can provide details for your pathway.",
      "retention": "We retain your personal data for as long as necessary to provide you with our services, and to meet our legal and contractual obligations.",
      "rights": "In accordance with current regulations, you have the following rights regarding your personal data: right of access to your information, right to rectification of incorrect or incomplete data, right to erasure of your information (unless necessary for the provision of our services), and right to object to the use of your data for direct marketing purposes.",
      "cookies": "Necessary cookies support website functionality. Audience measurement is optional and remains disabled until you accept it. You can accept, reject or change your choice using “Cookie preferences” at the bottom of the page. Analytics consent is separate from processing a request submitted through a form.",
      "contactConf": "For any questions or requests regarding this privacy policy, you can contact us at: privacy@wenayatechnology.com",
      "policyChanges": "This policy may be updated to reflect changes to the website or services. The update date is shown on this page."
    }
  },
  pratiques: {
    hero: {
      title1: "Our",
      title2: "Practices",
      sub: "Physiotherapy, osteopathy, psychology, nutrition and more — an integrated approach to your health.",
    },
    cta: "Book an appointment",
    search: "Search practices…",
    filters: {
      childDevelopment: "Child development",
      all: "All",
      manualTherapies: "Physical health & movement",
      mentalHealth: "Mental & cognitive health",
      nutrition: "Nutrition & metabolic health",
      holisticWellness: "Performance & well-being",
      soins: "Nursing",
    },
    count: "practices",
    pagination: {
      loading: "Loading…",
      loadMore: "Load more",
      retry: "Try again",
      end: "You've seen all practices.",
      empty: "No practices are available right now.",
    },
    items: [
      {
        title: "Physiotherapy",
        desc: "Functional rehabilitation, manual therapy and post-operative care to restore mobility and relieve pain.",
      },
      {
        title: "Osteopathy",
        desc: "Global manual approach to treat musculoskeletal dysfunctions and restore the body's balance.",
      },
      {
        title: "Clinical Psychology",
        desc: "Cognitive-behavioral therapy (CBT), stress management, anxiety and personalized emotional support.",
      },
      {
        title: "Neuropsychology",
        desc: "Cognitive assessment and rehabilitation for memory, attention and executive function disorders.",
      },
      {
        title: "Nutrition",
        desc: "Dietary rebalancing, metabolic monitoring and precision nutrition for optimal, lasting health.",
      },
      {
        title: "Speech Therapy",
        desc: "Management of communication disorders, oral and written language, and swallowing difficulties.",
      },
      {
        title: "Naturopathy",
        desc: "Holistic approach combining lifestyle, herbal medicine and micronutrition advice to strengthen self-healing abilities.",
      },
      {
        title: "Psychomotricity",
        desc: "Support for motor and psychomotor development disorders in children, adolescents and adults.",
      },
      {
        title: "Complementary Therapies",
        desc: "Sophrology, hypnosis, relaxation and gentle medicine for global well-being and a preventive approach.",
      },
    ],
    detail: {
      eyebrow: "Practice",
      back: "All practices",
      specialistsOverline: "Our specialists",
      specialistsTitle: "Specialists in {title}",
      professionalsLabel: "Professionals for this practice",
      professionalsAnchor: "View professionals in {title}",
      bookingTitle: "Need personalized support?",
      bookingSub:
        "Choose a Wenaya specialist matching your needs and book an appointment.",
      bookingCta: "View specialists",
      bookingCtaBook: "Book an appointment",
      bookingCtaChoose: "Choose a specialist",
      relatedOverline: "Keep exploring",
      relatedTitle: "More practices to discover",
    },
  },
  seanceDeGroupe: {
    breadcrumb: "Group sessions",
    hero: {
      title: "Courses & Workshops",
      title1: "Group sessions at",
      title2: "Wenaya",
      badge: "Courses & Workshops",
      intro:
        "Wenaya offers professional group health and wellbeing sessions in Casablanca, complementing individual consultations.",
    },
    cta: "Book a spot",
    crossToPratiques: "Need individual support? Discover our practices.",
    crossFromPratiques:
      "Prefer a collective experience? Discover our group sessions.",
    list: {
      title: "Our group sessions",
      sub: "Group workshops and classes led by our specialists, for every chapter of your life.",
      cta: "Book a spot",
      loading: "Loading sessions…",
      unavailable: "Sessions are temporarily unavailable.",
      retry: "Try again",
      empty: "No group sessions are available right now.",
    },
    benefits: {
      title: "Why take part?",
      sub: "Concrete benefits, in a group setting supervised by healthcare professionals.",
      items: {
        cadre: {
          title: "Led by professionals",
          desc: "Each session is run by a Wenaya specialist (practitioner, sophrologist, physical coach).",
        },
        groupe: {
          title: "The power of the group",
          desc: "Practising together reinforces regularity and the pleasure of progressing as a team.",
        },
        prevention: {
          title: "A preventive approach",
          desc: "Stress management, breathing, posture and nutrition: habits that protect your long-term health.",
        },
        access: {
          title: "Suitable for all levels",
          desc: "Formats adapted to beginners and experienced participants alike, in a supportive setting.",
        },
      },
    },
    formats: {
      title: "Formats & organisation",
      items: {
        semana: {
          title: "Weekly classes",
          desc: "Brazilian Jiu-Jitsu and Prenatal Yoga run on regular slots, all levels.",
        },
        ateliers: {
          title: "One-off workshops",
          desc: "Sophrology, nutrition and breathwork are offered as group relaxation, stress management and practice workshops.",
        },
        groupes: {
          title: "Small groups",
          desc: "Close supervision that lets everyone progress at their own pace.",
        },
        enPresentiel: {
          title: "In person in Casablanca",
          desc: "Sessions take place at the Wenaya centre and combine with your individual consultations.",
        },
      },
    },
    booking: {
      title: "How to book?",
      sub: "Booking a spot is easy and takes just a few minutes.",
      items: {
        contact: {
          title: "Get in touch",
          desc: "Call or write to us to find out about available slots and how sessions are run.",
        },
        appoint: {
          title: "Plan your session",
          desc: "Choose the workshop or class that suits you and book your first session.",
        },
        guidance: {
          title: "Get guidance",
          desc: "Our team helps you pick the format best suited to your goals.",
        },
      },
      cta: "Book an appointment",
    },
    faq: {
      title: "Frequently asked questions",
      items: {
        q1: {
          q: "Do group sessions replace individual consultations?",
          a: "No. Group sessions complement your individual consultations. They let you practise regularly in a group setting, supervised by Wenaya professionals.",
        },
        q2: {
          q: "Are the classes suitable for beginners?",
          a: "Yes. Formats are offered for all levels (Prenatal Yoga, Pilates & Posture, Brazilian Jiu-Jitsu) or are group workshops open to everyone (Sophrology, Nutrition, Breathwork).",
        },
        q3: {
          q: "Do I need to book in advance?",
          a: "Places in group sessions are limited to guarantee quality supervision. We recommend booking in advance.",
        },
        q4: {
          q: "Where do the sessions take place?",
          a: "Group sessions take place at the Wenaya centre in Casablanca, alongside your individual care.",
        },
      },
    },
    detail: {
      back: "Back to group sessions",
      bookCta: "Book a spot",
      bookingNote:
        "Call or write to us to find out about available slots and how sessions are run.",
      typeWeekly: "Group course",
      typeWorkshop: "Group workshop",
      typeGeneric: "Group session",
      whatTitle: "About this session",
      audienceTitle: "Who is it for?",
      formatTitle: "Format",
      locationTitle: "Location",
      coachTitle: "Coach",
      nextTitle: "Next session",
      durationTitle: "Duration",
      priceTitle: "Price",
      priceFirstUsePrefix: "First session at",
      slotCountLabel: "upcoming session(s)",
      relatedTitle: "Other group sessions",
      relatedSub: "Explore our other group workshops and courses.",
      ctaEyebrow: "Book",
      ctaHeading: "Ready to join the session?",
      viewAll: "View all sessions",
      panelEyebrow: "Book",
      panelSub: "Choose an available slot for this group session.",
      dateLabel: "Date",
      timeLabel: "Time",
      timeHint: "Choose a time",
      datePrevAria: "Previous dates",
      dateNextAria: "Next dates",
      selectionHint: "Select a time to continue.",
      payLaterCta: "Book now and pay later",
      payLaterHint: "Participation request — our team confirms your spot.",
      payOnlineCta: "Book Now And Pay Online",
      payOnlineNote: "Online payment coming soon.",
      noAvailability: "No slots available right now.",
      bookingChecking: "Checking your session…",
      bookingSubmitting: "Sending your request…",
      bookingRetry: "Try again",
      bookingErrorTitle: "The request could not be sent.",
      bookingErrorSession:
        "Your session has expired. Please sign in again and retry.",
      bookingErrorSlot:
        "This slot is no longer available. Please choose another one.",
      bookingErrorFeed:
        "Slots are temporarily unavailable. Please try again in a moment.",
      bookingErrorGeneric: "Something went wrong. Please try again.",
      bookingErrorGroupFull: "This group session is full. Please choose another session.",
      bookingErrorAlreadyJoined: "You are already registered for this session.",
      bookingErrorUncertainTitle: "We could not confirm your registration.",
      bookingErrorUncertain:
        "Your request may already have been recorded, but the confirmation did not complete.",
      bookingErrorUncertainAction:
        "Check your booked sessions or contact us before trying again.",
      bookingDoneTitle: "Request sent.",
      bookingDoneText:
        "Your booking request has been sent. Our team will contact you to confirm the session.",
    },
  },
  produits: {
    hero: {
      title1: "Our",
      title2: "Products",
      sub: "Curated health, wellness and longevity products — selected by our specialists for your well-being.",
    },
    search: "Search products…",
    back: "Back to products",
    filters: {
      all: "All",
      supplements: "Supplements",
      devices: "Devices",
      wearables: "Wearables",
      skincare: "Skin Care",
      programs: "Programs",
      goals: "Goals",
      categories: "Categories",
      topics: "Topics",
      sort: "Sort",
      clearAll: "Clear all",
      goalLabels: {
        longevity: "Longevity",
        sleep: "Sleep",
        stress: "Stress",
        recovery: "Recovery",
        skin: "Skin",
        heart: "Heart",
        energy: "Energy",
        brain: "Brain",
      },
      topicLabels: {
        magnesium: "Magnesium",
        "omega-3": "Omega-3",
        glucose: "Glucose",
        collagen: "Collagen",
        peptides: "Peptides",
        "sleep-tracking": "Sleep tracking",
        "heart-rate": "Heart rate",
        meditation: "Meditation",
        breathwork: "Breathwork",
        vitamins: "Vitamins",
        supplements: "Supplements",
        nutrition: "Nutrition",
        antioxidants: "Antioxidants",
        fitness: "Fitness",
        protein: "Protein",
        probiotics: "Probiotics",
        hydration: "Hydration",
        recovery: "Recovery",
      },
    },
    sort: {
      bestRated: "Best rated",
      newest: "Newest",
      mostPopular: "Most popular",
    },
    count: "products",
    cta: "Learn more",
    reviews: "Reviews",
    visitWebsite: "Visit Website",
    writeReview: "Write a review",
    products: "Products",
    noReviews: "No reviews yet — be the first to review!",
    noProducts: "No products match your criteria.",
    notFound: "Product not found.",
    filter: "Filter",
    category: "Category",
    rating: "Rating",
    status: "Status",
    related: "Related products",
    detail: {
      brandProducts: (brand: string) => `Products by ${brand}`,
      viewAllBrand: "View all products",
      addToCart: "Add to basket",
      addedToCart: "Added to basket",
      viewCart: "View basket",
      buyNow: "Buy now",
      externalLink: "Visit website",
      availability: {
        in_stock: "In stock",
        out_of_stock: "Out of stock",
        pre_order: "Pre-order",
        limited: "Limited stock",
      },
      availabilityDot: {
        in_stock: "●",
        out_of_stock: "●",
        pre_order: "●",
        limited: "●",
      },
      brand: "Brand",
      quantity: "Quantity",
      decreaseQuantity: "Decrease quantity",
      increaseQuantity: "Increase quantity",
      benefits: "Benefits",
      specifications: "Specifications",
      ingredients: "Ingredients",
      noCommerceInfo: "Order information is not available at this time.",
      websiteLink: "Official website →",
      viewAccount: "View my account",
      continueShopping: "Continue shopping",
    },
    items: [
      {
        slug: "wenaya-longevity-protocol",
        title: "Wenaya Longevity Protocol",
        desc: "A 12-week personalized supplement protocol based on your biomarker analysis, designed to optimize cellular health and slow biological aging.",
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
        title: "TECAR Therapy Device",
        desc: "Professional capacitive and resistive energy transfer device for deep tissue regeneration, pain relief and accelerated recovery.",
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
        desc: "Advanced smart ring for sleep tracking, recovery monitoring and activity insights. Compatible with your Wenaya health dashboard.",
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
        title: "Wenaya Skin Health Kit",
        desc: "Science-backed topical and oral skincare bundle featuring antioxidants, peptides and collagen boosters for radiant, youthful skin.",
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
        title: "Magnesium Glycinate Complex",
        desc: "Highly bioavailable magnesium supplement for muscle recovery, stress reduction and deep sleep. Third-party tested for purity.",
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
        title: "Wenaya Stress Recovery Program",
        desc: "A 6-week guided program combining breathwork sessions, nutritional support and weekly coaching calls to restore your nervous system.",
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
        title: "Continuous Glucose Monitor",
        desc: "Real-time glucose tracking sensor with personalized insights. Understand how your diet affects your energy, sleep and metabolic health.",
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
        title: "Omega-3 Marine Complex",
        desc: "Ultra-pure omega-3 supplement derived from wild-caught fish. Supports heart health, brain function and inflammation control.",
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
        title: "Wenaya Sleep Optimization Kit",
        desc: "A complete sleep system: weighted eye mask, magnesium lotion, adaptogenic herbal blend and sleep tracking guide.",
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
        desc: "Advanced fitness and recovery wearable with strain, recovery and sleep tracking. Daily personalized health recommendations.",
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
        desc: "Family-owned natural products manufacturer since 1968, offering dietary supplements and organic foods.",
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
        desc: "Premium micronutrient supplements tailored to individual health needs, based on scientific research for optimal wellness.",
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
        desc: "High-quality supplements and health tests backed by clinical research, trusted by athletes and healthcare professionals worldwide.",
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
        desc: "Innovative online retailer specializing in healthy snacks, dried fruits and nuts sourced directly from farms.",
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
        desc: "Premium sports nutrition for performance and longevity. Proteins, bars and supplements for muscle growth and recovery.",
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
        desc: "Professional foam rollers and fascia tools for mobility, recovery and injury prevention.",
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
        desc: "Norwegian Omega-3 for cardiovascular health, brain function and inflammation control.",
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
        desc: "Innovative dietary supplements combining scientific research with natural ingredients for optimal health.",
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
        desc: "Cutting-edge nutrition and biochemistry to unlock your potential with sustainable supplements.",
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
        desc: "Natural vitamins and vital substances for overall well-being. Pure formulas without unnecessary additives.",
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
        desc: "Lab-tested supplements for cellular longevity: NMN, resveratrol, spermidine for cellular health support.",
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
        desc: "Advanced smartwatch with fitness tracking, ECG and sleep monitoring. Seamless Apple ecosystem integration.",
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
        desc: "GPS watches and advanced wearables for sport and health. Heart rate and Body Battery energy tracking.",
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
        desc: "Global leader in online sports nutrition: proteins, BCAA and creatine for all fitness goals.",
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
        desc: "German supplements: collagen, whey protein, creatine and vitamin D3 for athletic performance.",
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
        desc: "Vitamins and supplements for the whole family. Bone, cardiovascular and digestive support.",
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
        desc: "Longevity supplements for vitality, focus and cellular health. A scientific approach to healthy aging.",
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
        desc: "Health tracking app analyzing vitamin D, glucose and cholesterol with personalized insights.",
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
        desc: "Sports nutrition: proteins and supplements for athletes and fitness enthusiasts.",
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
        desc: "Natural supplements for beauty, immunity, joint mobility and overall well-being.",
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
        desc: "Heart rate monitors and fitness trackers for precise training and progress tracking.",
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
        desc: "Dietary supplements to promote health and longevity with science-based formulations.",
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
        desc: "Clinically backed supplements for energy, strength and healthy aging.",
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
        desc: "Athletic longevity: supplements targeting endurance, focus and cellular health.",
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
        desc: "Premium recovery devices: Theragun, Normatec and Hypervolt for muscle recovery.",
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
        desc: "Smart mattress with active temperature regulation for optimal sleep and recovery.",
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
        desc: "EEG meditation headband for real-time brain activity feedback during meditation.",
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
        desc: "Guided meditation app to reduce stress, improve sleep and build mindfulness.",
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
        desc: "Relaxation and sleep app with soothing stories and guided meditation sessions.",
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
        desc: "Health program based on continuous glucose monitoring for metabolic health insights.",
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
        desc: "Advanced blood analysis with personalized recommendations based on your biomarkers.",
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
        desc: "Gut microbiome testing with targeted supplements for digestive health.",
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
        desc: "Transparent daily supplements with traceable ingredients and plant-based capsules.",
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
        desc: "Personalized daily supplement packs delivered monthly based on your health profile.",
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
        desc: "Personalized nutrition based on your age, gender and specific health goals.",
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
        desc: "Activity trackers for fitness, sleep and heart health tracking with daily challenges.",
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
        desc: "Connected scales and health watches for complete weight, body composition and activity tracking.",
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
        desc: "Self-cleaning water bottle with UV purification for healthy hydration.",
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
        desc: "Functional mushrooms and adaptogens in drink form for focus and immunity.",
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
        desc: "Premium Korean red ginseng for vital energy, immunity and cognitive performance.",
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
        desc: "Premium Norwegian Omega-3 for heart, brain and immune health.",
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
        desc: "Bovine collagen for skin beauty, joint health and bone strength.",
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
        desc: "Organic probiotics and whole food supplements for digestive and immune health.",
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
        desc: "Plant-based protein and clean organic nutrition from natural ingredients.",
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
        desc: "Coffee and supplements for mental and physical performance and sustained energy.",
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
        desc: "Bone broth-based supplements rich in collagen for digestive and joint health.",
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
        desc: "Premium prenatal and postnatal nutrition for fertility, pregnancy and breastfeeding.",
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
        desc: "Elegant smart ring for health tracking including heart rate and blood oxygen.",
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
        desc: "Biohacking programs for longevity optimization and cognitive performance.",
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
        desc: "Performance protocols to optimize health, productivity and longevity.",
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
    title: "My Basket",
    empty: "Your basket is empty.",
    emptyDesc: "Browse our products and add them to your basket.",
    continueShopping: "Continue shopping",
    product: "Product",
    price: "Price",
    quantity: "Quantity",
    total: "Total",
    subtotal: "Subtotal",
    remove: "Remove",
    clearCart: "Clear basket",
    checkout: "Proceed to checkout",
    checkoutNote: "Checkout will be available soon.",
    perUnit: "per item",
  },
  loadingAddresses: "Loading addresses…",
  checkout: {
    title: "Checkout",
    back: "Back to basket",
    shippingInfo: "Shipping information",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    address: "Address",
    city: "City",
    postalCode: "Postal code",
    country: "Country",
    paymentMethod: "Payment method",
    comingSoon:
      "Online payment will be available soon. In the meantime, you can contact us to finalize your order.",
    contactUs: "Contact us",
    orderSummary: "Order summary",
    placeOrder: "Place order",
    codLabel: "Cash on delivery (COD)",
    codDescription:
      "Pay for your order in cash when it is delivered. No online payment required.",
    deliveryAddress: "Delivery address",
    addAddress: "Add an address",
    noAddress: "No saved addresses. Add one to continue.",
    defaultAddress: "Default address",
    addressName: "Address name (optional)",
    street1: "Address line 1",
    street2: "Address line 2 (optional)",
    phoneDelivery: "Contact phone (optional)",
    locationNote: "Location details will be confirmed when the order is processed.",
    saving: "Saving…",
    saveAddress: "Save address",
    cancelAdd: "Cancel",
    placingOrder: "Placing order…",
    orderError: "An error occurred while placing your order. Please try again.",
    orderSuccessTitle: "Order confirmed",
    orderSuccessCod: "Your order has been placed. You will pay on delivery.",
    orderNumber: "Order #{num}",
    addressInvalid:
      "Please enter a complete address with street, postal code and city.",
    addressSaveError: "Could not save the address. Please try again.",
    needAddress: "Please select or add a delivery address.",
    guestInfo: "Your information",
    guestName: "Full name",
    guestAddress: "Delivery address",
    guestInfoInvalid:
      "Please enter your name, phone number and a complete address.",
  },
  shop: {
    comingSoon: {
      eyebrow: "Wenaya Shop",
      title: "Coming soon",
      body: "Our shop is coming soon. We’re currently finalizing the experience so we can offer a carefully selected range of products and a reliable purchasing journey.",
      button: "Continue browsing",
      close: "Close",
      ariaLabel: "Shop coming soon",
    },
    landing: {
      eyebrow: "Wenaya Shop",
      title: "The Wenaya Shop is coming soon.",
      body: "We're preparing a carefully selected range of products to support your health and wellbeing every day.",
      secondary:
        "Just a little longer — we're finalizing the experience to bring you a simple, reliable shop designed by Wenaya.",
      cta: "Explore Wenaya",
      ctaSecondary: "Explore our practices",
      imageAlt: "Wellness and relaxation — the Wenaya Shop is coming soon",
    },
  },
  configurator: {
    eyebrow: "Wenaya Health Configurator",
    title: "Your personalized health journey is coming soon.",
    body: "We're building a simple, intelligent configurator to help you understand your needs and guide you toward the most relevant Wenaya journeys, assessments and practices.",
    secondary:
      "Just a little longer — this experience is currently being finalized.",
    cta: "Back to home",
    ctaSecondary: "Explore our practices",
    imageAlt: "Wenaya personalized health journey — coming soon",
  },
  waitingList: {
    shopPrompt: "Stay informed about our shop opening.",
    configuratorPrompt: "Stay informed when our configurator is ready.",
    emailLabel: "Email address",
    emailPlaceholder: "you@email.com",
    consent: "I agree to be notified when it launches.",
    privacy: "Privacy policy",
    submit: "Join the waiting list",
    submitting: "Sending…",
    successTitle: "Thank you!",
    success: "Your email has been saved. We'll keep you posted on the opening.",
    errorInvalidEmail: "Please enter a valid email address.",
    errorConsent: "Please accept to be notified before continuing.",
    errorGeneric: "Something went wrong. Please try again.",
    errorStorage:
      "The waiting list is temporarily unavailable. Please try again in a moment.",
  },
  login: {
    eyebrow: "Patient space",
    heading: "Wenaya for patients",
    subtitle: "Log in to book and manage your appointments.",
    email: "Email address",
    emailPlaceholder: "you@email.com",
    password: "Password",
    passwordPlaceholder: "Your password",
    continue: "Continue",
    submitting: "Signing in…",
    unavailable: "Patient sign-in will be available soon.",
    successHeading: "Signed in",
    successBody: "You are now signed in to your Wenaya patient space.",
    backHome: "Back to home",
    errorGeneric: "Something went wrong. Please try again.",
    noAccount: "No account yet?",
    createAccount: "Create an account",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    footer: "Space reserved for Wenaya patients and practitioners",
  },
  compte: {
    bookings: {
      title: "My bookings", subtitle: "View your appointments, treatments and group-session registrations.",
      appointments: "Appointments and treatments", groups: "Group sessions", today: "Today", upcoming: "Upcoming", past: "Past",
      allGroups: "Your upcoming group sessions, with the next session first.",
      loading: "Loading your bookings…", error: "Your bookings are temporarily unavailable.",
      empty: "No bookings in this list.", expired: "Your session has expired. Sign in again to view your bookings.",
      login: "Sign in", retry: "Retry", appointment: "Appointment or treatment", group: "Group session",
      unknownDate: "Date unavailable", with: "With", location: "Location", bookingStatus: "Booking status", eventStatus: "Session status",
      reference: "Reference", details: "View details", previous: "Previous", next: "Next", page: "Page", of: "of",
      statuses: { pending: "Pending", confirmed: "Confirmed", cancelled: "Cancelled", canceled: "Cancelled", completed: "Completed", active: "Active", finished: "Finished" },
    },
    eyebrow: "My space",
    heading: "Hello 👋",
    welcomeBack: "Great to see you again.",
    manage: "Manage your appointments, personal information and preferences.",
    loading: "Loading your patient space…",
    patientLabel: "Patient",
    anonymousName: "Your patient space",
    logout: "Log out",
    logoutAria: "Log out of my patient space",
    loggingOut: "Signing out…",
    backHome: "Back to home",
    notEnabled: "The patient space is not available yet.",
    notLoggedIn: "You are not signed in to your patient space.",
    goLogin: "Sign in",
    error: "An error occurred. Please try again.",
    backendUnavailable:
      "The patient space is temporarily unavailable. Please try again in a few moments.",
    retry: "Try again",
    personalInfo: "Personal information",
    security: "Security",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    phone: "Phone",
    gender: "Gender",
    birthDate: "Date of birth",
    city: "City",
    memberSince: "Member since",
    password: "Password",
    maskedPassword: "••••••••••••",
    securityNote:
      "Changing your password will be available in an upcoming version of your patient space.",
  },
  signup: {
    eyebrow: "Patient space",
    heading: "Create your patient account",
    subtitle: "Join Wenaya to book and manage your appointments.",
    firstName: "First name",
    firstNamePlaceholder: "Your first name",
    lastName: "Last name",
    lastNamePlaceholder: "Your last name",
    email: "Email address",
    emailPlaceholder: "you@email.com",
    phone: "Phone number",
    phonePlaceholder: "+212 6 00 00 00 00",
    password: "Password",
    passwordPlaceholder: "Choose a password",
    continue: "Create my account",
    unavailable: "Patient account creation will be available soon.",
    hasAccount: "Already have an account?",
    signIn: "Sign in",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    footer: "Space reserved for Wenaya patients and practitioners",
    successHeading: "Welcome to Wenaya",
    successBody:
      "Your patient account has been created. You are now signed in to your patient space.",
    backHome: "Back to home",
    errors: {
      firstName: "Your first name is required.",
      lastName: "Your last name is required.",
      email: "A valid email address is required.",
      password: "A password is required.",
      phone: "A phone number is required.",
      generic: "Something went wrong. Please try again.",
    },
  },
  specialistes: {
    back: "Back to specialists",
    book: "Book an appointment",
    qualifications: "Qualifications",
    services: "Services",
    list: {
      eyebrow: "Wenaya Clinic",
      heading: "Meet the people behind your wellbeing.",
      desc: "Explore Wenaya's network of healthcare and wellness professionals, discover their expertise, and find the right specialist for your needs.",
      searchPlaceholder: "What are you looking for?",
      searchHint: "Search by specialist, specialty, or service…",
      allLabel: "All Specialists",
      specialty: "Specialty",
      location: "Location",
      availability: "Availability",
      serviceType: "Service Type",
      presentiel: "In-person",
      ligne: "Online",
      viewProfile: "View Profile",
      findRightSpecialist: "Find the right specialist for you",
      specialistsAt: "Specialists at this location",
      viewSpecialists: "View Specialists",
      noResults: "No professionals match your criteria.",
      resetFilters: "Clear filters",
      resultCount: (n: number) => `${n} ${n === 1 ? "result" : "results"}`,
    },
    detail: {
      backLink: "All specialists",
      verified: "Verified",
      yearsExp: (n: number) => `${n} years of experience`,
      reviews: (n: number) => `(${n} reviews)`,
      about: "About",
      appointmentInfo: "Appointment information",
      servicesTitle: "Services & pricing",
      packsTitle: "Packages",
      specialties: "Specialties",
      certifications: "Degrees & certifications",
      availability: "Availability",
      consultationType: "Consultation type",
      chooseSlot: "Choose a time slot and service",
      bookTime: (time: string) => `Book ${time}`,
      location: "Location",
      patientReviews: "Patient reviews",
      reviewsRecent: "Recent",
      reviewsTop: "Top",
      viaWenaya: "Via Wenaya",
      mobileBook: "Book",
      practicesOverline: "Practices",
      practicesTitle: "Practices offered",
    },
    booking: {
      title: "Booking",
      stepSlot: "Slot",
      stepInfo: "Details",
      stepConfirm: "Confirmation",
      prevMonth: "Previous month",
      nextMonth: "Next month",
      selectDate: "Select a date to see available slots",
      noSlotsDay: "No appointment available on this day.",
      availableSlots: "Available slots",
      consultationType: "Consultation type",
      yourInfo: "Your details",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      phoneLabel: "Phone",
      phonePlaceholder: "+212 6 00 00 00",
      messageLabel: "Message (optional)",
      messagePlaceholder: "Briefly describe your needs...",
      birthDateLabel: "Date of birth",
      specialtyLabel: "Specialty",
      specialtyPlaceholder: "Select a specialty",
      professionalLabel: "Professional",
      professionalPlaceholder: "Select a professional",
      dontKnow: "I don't know",
      motifLabel: "Reason for consultation",
      motifPlaceholder: "Describe the reason for your consultation",
      summary: "Summary",
      continue: "Continue",
      back: "Back",
      confirm: "Confirm appointment",
      confirmNote:
        "The final duration and time of your appointment will be communicated to you once confirmed by the therapist.",
      termsNote:
        "By confirming this appointment, you accept our terms & conditions and our privacy policy.",
      close: "Close",
      pendingTitle: "Request awaiting confirmation",
      pendingDesc:
        "Your appointment request is awaiting confirmation by the therapist.",
      pendingNote:
        "Your request is awaiting confirmation by the therapist. You will receive a message with all the details.",
      cardNote:
        "The final duration and time of your appointment will be communicated to you once confirmed by the therapist.",
      pendingLocalOnly:
        "Demo: the request is not actually submitted yet. No booking has been recorded at this point.",
      loadingDates: "Loading availability…",
      loadingSlots: "Loading available times…",
      closedDay: "Fully booked on this day.",
      nextDayHint: "Next available date:",
      noWorkHours: "This practitioner does not have online slots yet.",
      ghostMode:
        "This practitioner is currently unavailable for online bookings.",
      homeCareRestricted:
        "Home appointments cannot be booked online at the moment.",
      requestFailure: "Couldn't load availability. Please try again later.",
      errorNameRequired: "Your name is required.",
      errorEmailRequired: "Your email address is required.",
      errorEmailInvalid: "Invalid email address.",
      errorPhoneRequired: "Your phone number is required.",
      errorPhoneInvalid: "Invalid phone number.",
      errorBirthDateInvalid: "Invalid date of birth.",
      submitting: "Sending…",
      submitError:
        "Something went wrong while sending your request. Please try again.",
      retry: "Retry",
      pendingSuccess:
        "Your request has been sent successfully. You will receive a message with all the details.",
      serviceNotePrefix: "Service",
    },
  },
};

export default en;
