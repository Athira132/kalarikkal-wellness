export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kalarikkal-wellness.vercel.app";

export const BUSINESS_INFO = {
  name: "Kalarikkal",
  fullName: "Kalarikkal Wellness & Therapy Centre",
  tagline: "Committed to Wellness. Focused on Better Living.",
  addressLines: [
    "Potammal, Kattukulangara,",
    "Nellikod P.O., Calicut,",
    "Kerala – 673016",
  ],
  fullAddress: "Potammal, Kattukulangara, Nellikod P.O., Calicut, Kerala – 673016",
  phoneDisplay: "+91 97472 46344",
  phoneHref: "tel:+919747246344",
  whatsappHref:
    "https://wa.me/919747246344?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20the%20wellness%20services%20available%20at%20Kalarikkal.",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Potammal%2C+Kattukulangara%2C+Nellikod+P.O.%2C+Calicut%2C+Kerala+673016",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Potammal%2C%20Kattukulangara%2C%20Nellikod%20P.O.%2C%20Calicut%2C%20Kerala%20673016&t=&z=15&ie=UTF8&iwloc=&output=embed",
  digitalCardUrl: "https://www.vkard.pro/kalarikkal",
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: "physical" | "mental";
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  // Physical Wellness & Ayurvedic Therapies
  {
    id: "fitness-consultant",
    title: "Fitness Consultant & Trainer",
    description:
      "Personalized fitness guidance focused on strength, flexibility, functional movement and physical well-being.",
    image: "/images/sections/fitness-alignment.jpg",
    imageAlt: "Therapeutic fitness consultation and functional movement space at Kalarikkal Calicut",
    category: "physical",
    featured: true,
  },
  {
    id: "ayurvedic-therapy",
    title: "Ayurvedic Therapy",
    description:
      "Traditional Ayurvedic wellness practices focused on relaxation, physical comfort and overall well-being.",
    image: "/images/sections/therapy-ayurveda.jpg",
    imageAlt: "Traditional Ayurvedic therapy room with herbal oils and natural daylight",
    category: "physical",
    featured: true,
  },
  {
    id: "ayurvedic-neuro-muscular-therapy",
    title: "Ayurvedic Neuro-Muscular Therapy",
    description:
      "Wellness techniques focused on muscular relaxation, flexibility and physical mobility.",
    image: "/images/sections/therapy-marma.jpg",
    imageAlt: "Ayurvedic neuro-muscular therapy studio with herbal poultices and wooden floor",
    category: "physical",
    featured: true,
  },
  {
    id: "bone-alignment-therapy",
    title: "Bone Alignment Therapy",
    description:
      "Alignment-focused techniques supporting posture, body mechanics and comfortable movement.",
    image: "/images/sections/fitness-alignment.jpg",
    imageAlt: "Posture and bone alignment wellness environment at Kalarikkal Kozhikode",
    category: "physical",
  },
  {
    id: "bone-correction-techniques",
    title: "Bone Correction Techniques (BCT)",
    description:
      "Traditional body alignment practices focused on posture, body awareness and physical movement.",
    image: "/images/sections/about-wellness.jpg",
    imageAlt: "Traditional body alignment and wellness elements in natural lighting",
    category: "physical",
  },
  {
    id: "marma-therapy",
    title: "Marma Therapy",
    description:
      "A traditional Ayurvedic practice involving specific vital points of the body to encourage relaxation and well-being.",
    image: "/images/sections/therapy-marma.jpg",
    imageAlt: "Marma therapy and traditional Ayurvedic vital point wellness care in Kozhikode",
    category: "physical",
    featured: true,
  },
  {
    id: "musculoskeletal-wellness",
    title: "Musculoskeletal Wellness",
    description:
      "Wellness-oriented approaches focused on muscular comfort, flexibility and joint mobility.",
    image: "/images/sections/about-wellness.jpg",
    imageAlt: "Musculoskeletal wellness and flexibility care at Kalarikkal",
    category: "physical",
  },
  {
    id: "ayurvedic-panchakarma-wellness",
    title: "Ayurvedic Panchakarma & Wellness",
    description:
      "Traditional Ayurvedic wellness practices selected according to individual needs.",
    image: "/images/sections/therapy-ayurveda.jpg",
    imageAlt: "Ayurvedic Panchakarma and individualized traditional wellness sanctuary",
    category: "physical",
  },

  // Mental Wellness & Counselling
  {
    id: "personal-individual-counselling",
    title: "Personal & Individual Counselling",
    description:
      "Supportive guidance for personal and emotional challenges.",
    image: "/images/sections/counselling-calm.jpg",
    imageAlt: "Quiet personal and individual counselling room at Kalarikkal Calicut",
    category: "mental",
    featured: true,
  },
  {
    id: "mental-wellness-counselling",
    title: "Mental Wellness Counselling",
    description:
      "Guidance focused on emotional balance and mental well-being.",
    image: "/images/sections/counselling-calm.jpg",
    imageAlt: "Mental wellness counselling space with natural light and greenery",
    category: "mental",
  },
  {
    id: "stress-management",
    title: "Stress Management",
    description:
      "Practical guidance for managing everyday stress and emotional pressure.",
    image: "/images/sections/yoga-meditation.jpg",
    imageAlt: "Calm space for stress management and relaxation guidance",
    category: "mental",
  },
  {
    id: "family-relationship-counselling",
    title: "Family & Relationship Counselling",
    description:
      "Supportive guidance for interpersonal and family concerns.",
    image: "/images/sections/counselling-calm.jpg",
    imageAlt: "Warm and private family and relationship counselling environment",
    category: "mental",
  },
  {
    id: "emotional-wellbeing-personal-development",
    title: "Emotional Well-being & Personal Development",
    description:
      "Guidance focused on emotional awareness, confidence and personal growth.",
    image: "/images/sections/counselling-calm.jpg",
    imageAlt: "Supportive setting for emotional well-being and personal development",
    category: "mental",
  },
  {
    id: "yoga-meditation",
    title: "Yoga & Meditation",
    description:
      "Traditional practices supporting flexibility, mindfulness and relaxation.",
    image: "/images/sections/yoga-meditation.jpg",
    imageAlt: "Serene yoga and meditation studio in Kozhikode",
    category: "mental",
    featured: true,
  },
  {
    id: "mindfulness-relaxation",
    title: "Mindfulness & Relaxation",
    description:
      "Practices focused on mental relaxation, awareness and emotional balance.",
    image: "/images/sections/yoga-meditation.jpg",
    imageAlt: "Mindfulness and relaxation practice space with natural foliage",
    category: "mental",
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
  photo: string;
  photoAlt: string;
  shortBio: string;
  detailedBio: string;
  specializations?: string[];
  quote?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "dr-narayana-prakas",
    name: "Dr. Narayana Prakas",
    qualifications: ["BAM", "DAT", "DYMT", "MD"],
    designation: "Retd. Govt. Medical Officer",
    subRole: "Deputy Medical Superintendent, Govt. Kerala",
    photo: "/images/team/dr-narayana-prakas.jpg",
    photoAlt: "Dr. Narayana Prakas - BAM, DAT, DYMT, MD at Kalarikkal Wellness Centre",
    shortBio:
      "Professional therapeutic and wellness services focused on physical comfort, muscle relaxation, mobility and personalized care.",
    detailedBio:
      "Retd. Govt. Medical Officer and former Deputy Medical Superintendent, Govt. Kerala, offering professional therapeutic and wellness services focused on physical comfort, muscle relaxation, mobility and personalized care.",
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
    photoAlt: "Renjith P.N. - Ayurvedic Neuro-Muscular and Marma Therapy Professional at Kalarikkal",
    shortBio:
      "With 28 years of traditional experience, Renjith P.N. focuses on traditional body care, functional fitness and individualized wellness approaches.",
    detailedBio:
      "With 28 years of traditional experience in therapeutic practices and holistic wellness, Renjith P.N. focuses on traditional body care, functional fitness and individualized wellness approaches.",
    specializations: [
      "Traditional Ayurvedic Panchakarma Therapy",
      "Ayurvedic Neuro-Muscular Therapy",
      "Bone Alignment Therapy",
      "Bone Correction Techniques",
      "Marma Therapy",
      "Musculoskeletal Wellness",
      "Fitness Consultation & Training",
    ],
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
    photoAlt: "Mini K. - Psychology and Mental Wellness Counselling at Kalarikkal",
    shortBio:
      "Mini K. is dedicated to promoting mental wellness, emotional balance and holistic well-being through compassionate counselling, yoga and meditation.",
    detailedBio:
      "Mini K. is dedicated to promoting mental wellness, emotional balance and holistic well-being through compassionate counselling, supportive guidance, yoga and meditation.",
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
  },
];

export const GALLERY_IMAGES = [
  {
    id: "gallery-1",
    src: "/images/gallery/gallery-1.jpg",
    alt: "Kalarikkal wellness centre therapy and consultation environment",
  },
  {
    id: "gallery-2",
    src: "/images/gallery/gallery-2.jpg",
    alt: "Traditional Ayurvedic wellness care at Kalarikkal Calicut",
  },
  {
    id: "gallery-3",
    src: "/images/gallery/gallery-3.jpg",
    alt: "Holistic body wellness and therapeutic space at Kalarikkal",
  },
  {
    id: "gallery-4",
    src: "/images/gallery/gallery-4.jpg",
    alt: "Ayurvedic therapy and traditional wellness session in Kozhikode",
  },
  {
    id: "gallery-5",
    src: "/images/gallery/gallery-5.jpg",
    alt: "Calm interior and wellness atmosphere at Kalarikkal",
  },
  {
    id: "gallery-6",
    src: "/images/gallery/gallery-6.jpg",
    alt: "Therapeutic fitness and wellness care at Kalarikkal",
  },
  {
    id: "gallery-7",
    src: "/images/gallery/gallery-7.jpg",
    alt: "Kalarikkal holistic wellness centre in Calicut",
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
