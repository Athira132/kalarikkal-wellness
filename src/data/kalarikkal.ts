export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.kalarikkalpainreliefclinic.com";

export const BUSINESS_INFO = {
  name: "Kalarikkal",
  fullName: "Kalarikkal Wellness & Therapy Centre",
  tagline: "Committed to Wellness. Focused on Better Living.",
  addressLines: [
    "Potammal, Kattukulangara,",
    "Nellikode P.O., Calicut,",
    "Kozhikode, Kerala – 673016, India",
  ],
  fullAddress:
    "Potammal, Kattukulangara, Nellikode P.O., Calicut, Kozhikode, Kerala – 673016, India",
  phoneDisplay: "+91 97472 46344",
  phoneHref: "tel:+919747246344",
  whatsappHref:
    "https://wa.me/919747246344?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20the%20wellness%20services%20available%20at%20Kalarikkal.",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Potammal%2C+Kattukulangara%2C+Nellikode+P.O.%2C+Calicut%2C+Kozhikode%2C+Kerala+673016%2C+India",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Potammal%2C%20Kattukulangara%2C%20Nellikode%20P.O.%2C%20Calicut%2C%20Kozhikode%2C%20Kerala%20673016%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed",
  digitalCardUrl: "https://www.vkard.pro/kalarikkal",
};

export type ServiceCategoryId =
  | "ayurvedic-marma"
  | "muscular-alignment"
  | "fitness-training"
  | "counselling-mental-wellness"
  | "yoga-meditation";

export interface ServiceCategoryMeta {
  id: ServiceCategoryId;
  eyebrow: string;
  title: string;
  shortLabel: string;
}

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: "ayurvedic-marma",
    eyebrow: "Traditional Ayurveda",
    title: "Ayurvedic Therapy & Marma Therapy",
    shortLabel: "Ayurveda & Marma",
  },
  {
    id: "muscular-alignment",
    eyebrow: "Body & Posture Care",
    title: "Muscular Wellness & Body Alignment",
    shortLabel: "Muscular & Alignment",
  },
  {
    id: "fitness-training",
    eyebrow: "Movement & Strength",
    title: "Fitness Consultation & Training",
    shortLabel: "Fitness Training",
  },
  {
    id: "counselling-mental-wellness",
    eyebrow: "Mind & Emotional Support",
    title: "Psychological Counselling & Mental Wellness",
    shortLabel: "Counselling",
  },
  {
    id: "yoga-meditation",
    eyebrow: "Mindfulness & Balance",
    title: "Yoga & Meditation",
    shortLabel: "Yoga & Meditation",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: ServiceCategoryId;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "ayurvedic-therapy",
    title: "Ayurvedic Therapy",
    description:
      "Traditional Ayurvedic therapy in Calicut focused on relaxation, physical comfort and overall well-being.",
    image: "/images/services/ayurvedic-therapy.jpg",
    imageAlt: "Traditional Ayurvedic therapy session at Kalarikkal in Calicut",
    category: "ayurvedic-marma",
    featured: true,
  },
  {
    id: "marma-therapy",
    title: "Marma Therapy",
    description:
      "Traditional Marma therapy and Marma Chikitsa in Kozhikode involving vital points of the body to encourage relaxation and well-being.",
    image: "/images/services/marma-therapy.jpg",
    imageAlt: "Marma therapy practitioner applying gentle vital point care at Kalarikkal Kozhikode",
    category: "ayurvedic-marma",
    featured: true,
  },
  {
    id: "ayurvedic-panchakarma-wellness",
    title: "Ayurvedic Panchakarma & Wellness",
    description:
      "Traditional Panchakarma therapy in Calicut selected according to individual wellness needs.",
    image: "/images/sections/therapy-ayurveda.jpg",
    imageAlt: "Traditional Ayurvedic Panchakarma and wellness therapy room at Kalarikkal",
    category: "ayurvedic-marma",
  },
  {
    id: "ayurvedic-neuro-muscular-therapy",
    title: "Ayurvedic Neuro-Muscular Therapy",
    description:
      "Ayurvedic neuro-muscular therapy in Calicut focused on muscular relaxation, flexibility and physical mobility.",
    image: "/images/services/neuro-muscular.jpg",
    imageAlt: "Ayurvedic neuro-muscular shoulder relaxation care at Kalarikkal Calicut",
    category: "muscular-alignment",
    featured: true,
  },
  {
    id: "bone-alignment-therapy",
    title: "Bone Alignment Therapy",
    description:
      "Bone alignment therapy in Calicut supporting healthy posture, body mechanics and comfortable movement.",
    image: "/images/services/bone-alignment.jpg",
    imageAlt: "Bone alignment therapy session supporting posture and mobility",
    category: "muscular-alignment",
  },
  {
    id: "bone-correction-techniques",
    title: "Bone Correction Techniques (BCT)",
    description:
      "Traditional bone correction therapy in Calicut focused on posture, body awareness and balanced physical movement.",
    image: "/images/services/bone-correction.jpg",
    imageAlt: "Manual body alignment and bone correction technique session",
    category: "muscular-alignment",
  },
  {
    id: "musculoskeletal-wellness",
    title: "Musculoskeletal Wellness",
    description:
      "Muscular therapy in Kozhikode focused on muscular comfort, flexibility and joint mobility.",
    image: "/images/services/musculoskeletal.jpg",
    imageAlt: "Musculoskeletal wellness and gentle neck relaxation care in Kozhikode",
    category: "muscular-alignment",
  },
  {
    id: "fitness-consultant",
    title: "Fitness Consultant & Trainer",
    description:
      "Personalized therapeutic fitness training in Calicut focused on strength, flexibility, functional movement and physical well-being.",
    image: "/images/services/fitness-consultant.jpg",
    imageAlt: "Fitness consultant guiding functional movement training at Kalarikkal Calicut",
    category: "fitness-training",
    featured: true,
  },
  {
    id: "personal-individual-counselling",
    title: "Personal & Individual Counselling",
    description:
      "Supportive psychological counselling in Calicut for personal and emotional challenges.",
    image: "/images/sections/counselling-calm.jpg",
    imageAlt: "Calm personal and individual counselling room at Kalarikkal Nellikode",
    category: "counselling-mental-wellness",
    featured: true,
  },
  {
    id: "mental-wellness-counselling",
    title: "Mental Wellness Counselling",
    description:
      "Mental wellness counselling in Calicut focused on emotional balance and everyday mental well-being.",
    image: "/images/services/mental-wellness.jpg",
    imageAlt: "Mental wellness counselling space with natural indoor greenery",
    category: "counselling-mental-wellness",
  },
  {
    id: "stress-management",
    title: "Stress Management",
    description:
      "Practical stress management counselling in Calicut for managing everyday stress and emotional pressure.",
    image: "/images/sections/therapy-marma.jpg",
    imageAlt: "Quiet wellness studio for stress management and relaxation guidance",
    category: "counselling-mental-wellness",
  },
  {
    id: "family-relationship-counselling",
    title: "Family & Relationship Counselling",
    description:
      "Supportive family counselling in Kozhikode and relationship counselling in Calicut for interpersonal concerns.",
    image: "/images/sections/hero-team.jpg",
    imageAlt: "Private and welcoming room for family and relationship counselling in Kozhikode",
    category: "counselling-mental-wellness",
  },
  {
    id: "emotional-wellbeing-personal-development",
    title: "Emotional Well-being & Personal Development",
    description:
      "Supportive guidance focused on emotional awareness, confidence and personal growth.",
    image: "/images/sections/about-wellness.jpg",
    imageAlt: "Serene environment for emotional well-being and personal development at Kalarikkal",
    category: "counselling-mental-wellness",
  },
  {
    id: "yoga-meditation",
    title: "Yoga & Meditation",
    description:
      "Traditional yoga and meditation in Kozhikode supporting flexibility, mindfulness and relaxation.",
    image: "/images/sections/yoga-meditation.jpg",
    imageAlt: "Yoga and meditation practice space at Kalarikkal in Kozhikode",
    category: "yoga-meditation",
    featured: true,
  },
  {
    id: "mindfulness-relaxation",
    title: "Mindfulness & Relaxation",
    description:
      "Practices focused on mental relaxation, mindful breathing, awareness and emotional balance.",
    image: "/images/services/mindfulness-relaxation.jpg",
    imageAlt: "Peaceful green garden setting for mindfulness and relaxation",
    category: "yoga-meditation",
  },
];

export interface TeamMember {
  id: string;
  name: string;
  qualifications: string[];
  designation: string;
  subRole?: string;
  experience?: string;
  registrationNo?: string;
  photo?: string;
  photoAlt?: string;
  shortBio: string;
  detailedBio: string;
  specializations?: string[];
  quote?: string;
  serviceAnchor?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "dr-narayana-prakash",
    name: "Dr. Narayana Prakash",
    qualifications: ["BAM", "DAT", "DYMT", "MD"],
    designation: "Retd. Govt. Medical Officer",
    subRole: "Deputy Medical Superintendent, Govt. Kerala",
    photo: "/images/team/dr-narayana-prakas.jpg",
    photoAlt:
      "Dr. Narayana Prakash – Retd. Govt. Medical Officer (BAM, DAT, DYMT, MD) at Kalarikkal Wellness Centre",
    shortBio:
      "Professional therapeutic and wellness services focused on physical comfort, muscle relaxation, mobility and personalized care.",
    detailedBio:
      "Retd. Govt. Medical Officer and former Deputy Medical Superintendent, Govt. Kerala, offering professional therapeutic and wellness services focused on physical comfort, muscle relaxation, mobility and personalized care.",
    serviceAnchor: "/services#ayurvedic-marma",
  },
  {
    id: "renjith-pn",
    name: "Renjith P.N.",
    qualifications: ["PDFT", "AMPT", "BAT", "BCT"],
    designation: "Ayurvedic Neuro-Muscular & Marma Therapy Professional",
    subRole: "Professional Therapist & Fitness Consultant",
    experience: "28 Years of Traditional Experience",
    registrationNo: "6375",
    photo: "/images/team/renjith-pn.jpg",
    photoAlt:
      "Renjith P.N. – Ayurvedic therapy professional and fitness consultant at Kalarikkal",
    shortBio:
      "With 28 years of traditional experience, Renjith P.N. focuses on traditional body care, functional fitness and individualized wellness approaches.",
    detailedBio:
      "With 28 years of traditional experience in therapeutic practices and holistic wellness, Renjith P.N. focuses on traditional body care, functional fitness and individualized wellness approaches in Calicut.",
    specializations: [
      "Traditional Ayurvedic Panchakarma Therapy",
      "Ayurvedic Neuro-Muscular Therapy",
      "Bone Alignment Therapy",
      "Bone Correction Techniques",
      "Marma Therapy",
      "Musculoskeletal Wellness",
      "Fitness Consultation & Training",
    ],
    serviceAnchor: "/services#muscular-alignment",
  },
  {
    id: "mini-k",
    name: "Mini K.",
    qualifications: [
      "Postgraduate in Psychology",
      "Diploma in Yoga & Meditation",
    ],
    designation:
      "Psychology & Mental Wellness Counselling | Yoga & Meditation Guidance",
    photo: "/images/team/mini-k.jpg",
    photoAlt:
      "Mini K. – Psychology and mental wellness counselling professional",
    shortBio:
      "Mini K. is dedicated to promoting mental wellness, emotional balance and holistic well-being through compassionate counselling, yoga and meditation.",
    detailedBio:
      "Mini K. is dedicated to promoting mental wellness, emotional balance and holistic well-being in Calicut through compassionate counselling, supportive guidance, yoga and meditation.",
    specializations: [
      "Personal & Individual Counselling",
      "Mental Wellness Counselling",
      "Stress Management",
      "Emotional Well-being",
      "Family & Relationship Counselling",
      "Personal Development",
      "Yoga & Meditation",
      "Mindfulness & Relaxation",
    ],
    quote: "A Healthy Mind Creates a Better Life.",
    serviceAnchor: "/services#counselling-mental-wellness",
  },
];

export const GALLERY_IMAGES = [
  {
    id: "gallery-5",
    src: "/images/gallery/gallery-5.jpg",
    alt: "Kalarikkal wellness centre in Calicut",
  },
  {
    id: "gallery-6",
    src: "/images/gallery/gallery-6.jpg",
    alt: "Therapeutic fitness and wellness environment at Kalarikkal Kozhikode",
  },
  {
    id: "gallery-7",
    src: "/images/gallery/gallery-7.jpg",
    alt: "Kalarikkal holistic wellness centre in Nellikode, Calicut",
  },
];

export const OBJECTIVES = [
  "Promote muscular relaxation and flexibility.",
  "Support healthy joint mobility.",
  "Encourage better posture and body awareness.",
  "Support functional movement and coordination.",
  "Promote physical fitness and flexibility.",
  "Encourage relaxation and stress management.",
  "Support overall wellness and quality of life.",
];
