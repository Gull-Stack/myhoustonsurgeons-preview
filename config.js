// My Houston Surgeons - Preview Site Configuration
const CONFIG = {
  practice: {
    name: "My Houston Surgeons",
    shortName: "My Houston Surgeons",
    tagline: "World-Renowned Cosmetic, Reconstructive & Sinus Surgery",
    phone: "(713) 587-6553",
    phoneFormatted: "713-587-6553",
    email: "info@myhoustonsurgeons.com",
    address: {
      street: "1200 Binz St, Suite 1250",
      city: "Houston",
      state: "TX",
      zip: "77004",
      full: "1200 Binz St, Suite 1250, Houston, TX 77004"
    },
    hours: "Mon-Fri: 8am-5pm",
    googleMapsUrl: "https://maps.google.com/?q=My+Houston+Surgeons",
    socialMedia: {
      instagram: "https://instagram.com/myhoustonsurgeons",
      facebook: "https://facebook.com/myhoustonsurgeons",
      youtube: "https://youtube.com/@myhoustonsurgeons"
    },
    locations: [
      {
        name: "Houston",
        address: "1200 Binz St, Suite 1250, Houston, TX 77004"
      },
      {
        name: "The Woodlands",
        address: "The Woodlands, TX"
      }
    ]
  },
  
  doctors: [
    {
      name: "Dr. Sean Boutros",
      credentials: "MD, FACS",
      title: "Board Certified Plastic & Reconstructive Surgeon",
      specialty: "Rhinoplasty, Facial Rejuvenation, Breast Reconstruction",
      bio: "Dr. Sean Boutros founded My Houston Surgeons to provide state-of-the-art cosmetic and reconstructive surgery. His natural looking results and genuine concern for each patient have made him one of Houston's most sought-after plastic surgeons.",
      image: "assets/images/doctor-male-1.jpg",
      quote: "Excellence in treatment with compassion of care."
    },
    {
      name: "Dr. Rukmini Rednam",
      credentials: "MD, FACS",
      title: "Board Certified Plastic & Reconstructive Surgeon",
      specialty: "Mommy Makeover, Breast Reconstruction, Body Contouring",
      bio: "Dr. Rukmini 'Vinaya' Rednam specializes in aesthetic surgery of the face, breast and body, body contouring following massive weight loss, and hair restoration. She has a special interest in microsurgical breast reconstruction.",
      image: "assets/images/doctor-female-1.jpg",
      quote: "I am committed to providing excellent care, while always treating a patient like I would a member of my own family."
    },
    {
      name: "Dr. Ryan Couvillion",
      credentials: "MD",
      title: "Double Board-Certified Plastic Surgeon",
      specialty: "Cosmetic Surgery, Breast, Body, Face",
      bio: "Dr. Ryan Couvillion is a native Houstonian and sixth-generation Texan specializing in cosmetic procedures for the breasts, body, face, and skin. He takes time to understand each patient's goals and help them make informed decisions.",
      image: "assets/images/doctor-male-2.jpg"
    },
    {
      name: "Dr. Berry Fairchild",
      credentials: "MD",
      title: "Board-Certified Plastic & Reconstructive Surgeon",
      specialty: "Microsurgical Breast Reconstruction, Aesthetic Surgery",
      bio: "Dr. Berry Fairchild focuses on microsurgical breast reconstruction and aesthetic surgery. Her extensive training includes ICU nursing and trauma surgery, giving her a unique perspective on patient care.",
      image: "assets/images/doctor-female-2.jpg",
      quote: "The most gratifying part of my day is talking to a happy patient."
    }
  ],
  
  services: {
    primary: "Mommy Makeover",
    featured: [
      {
        name: "Mommy Makeover",
        description: "Restore your pre-pregnancy body with our customized combination of procedures designed to address your unique concerns.",
        icon: "sparkles",
        link: "services/mommy-makeover.html"
      },
      {
        name: "Breast Augmentation",
        description: "Achieve your ideal silhouette with natural-looking breast enhancement from Houston's top surgeons.",
        icon: "heart",
        link: "#"
      },
      {
        name: "Tummy Tuck",
        description: "Flatten and tone your abdomen with our expertly performed abdominoplasty procedures.",
        icon: "abdomen",
        link: "#"
      },
      {
        name: "Brazilian Butt Lift",
        description: "Enhance your curves naturally using your own fat for beautiful, lasting results.",
        icon: "body",
        link: "#"
      },
      {
        name: "Liposuction",
        description: "Advanced body contouring including VASERlipo and Smart Lipo for precise fat removal.",
        icon: "star",
        link: "#"
      },
      {
        name: "Breast Reconstruction",
        description: "World-class microsurgical breast reconstruction including DIEP flap and other advanced techniques.",
        icon: "lift",
        link: "#"
      }
    ]
  },
  
  mommyMakeover: {
    headline: "Houston's Premier Mommy Makeover Specialists",
    subheadline: "Our team of board-certified surgeons delivers customized body restoration with compassionate care and exceptional results.",
    startingPrice: "Starting at $15,000",
    procedures: [
      "Abdominoplasty (Tummy Tuck)",
      "Breast Augmentation",
      "Breast Lift (Mastopexy)",
      "Liposuction / VASERlipo",
      "Brazilian Butt Lift",
      "Arm Lift / Thigh Lift"
    ],
    benefits: [
      "Multiple board-certified surgeons",
      "Customized treatment plans",
      "State-of-the-art Houston facility",
      "Compassionate patient care",
      "Natural-looking results"
    ],
    recoveryTime: "2-4 weeks initial recovery",
    resultsTime: "Final results visible in 6-12 months"
  },
  
  testimonials: [
    {
      text: "Dr. Boutros and his team provided exceptional care from consultation through recovery. The results exceeded my expectations and I finally feel like myself again.",
      author: "Jennifer M.",
      rating: 5,
      procedure: "Mommy Makeover"
    },
    {
      text: "Dr. Rednam is incredible. She took the time to understand exactly what I wanted and delivered beautiful, natural results. Her staff is equally wonderful.",
      author: "Sarah T.",
      rating: 5,
      procedure: "Breast Augmentation"
    },
    {
      text: "I researched extensively before choosing My Houston Surgeons. Best decision I ever made. Professional, caring, and the results speak for themselves.",
      author: "Michelle K.",
      rating: 5,
      procedure: "Tummy Tuck"
    }
  ],
  
  stats: {
    yearsExperience: 25,
    proceduresPerformed: "15,000+",
    patientSatisfaction: "99%",
    boardCertifications: 7
  },
  
  seo: {
    title: "Mommy Makeover Houston TX | My Houston Surgeons",
    description: "Houston's premier mommy makeover specialists. Board-certified plastic surgeons Dr. Boutros, Dr. Rednam and team deliver customized body restoration with exceptional results. Schedule your consultation.",
    keywords: "mommy makeover houston, plastic surgery houston, breast augmentation houston, tummy tuck houston, bbl houston, my houston surgeons"
  },
  
  branding: {
    primaryColor: "#1a365d",
    secondaryColor: "#c9a96e",
    accentColor: "#2d5a87",
    fontHeading: "Cormorant Garamond",
    fontBody: "Inter"
  },
  
  cta: {
    primary: "Book an Appointment",
    secondary: "Call Now",
    consultation: {
      text: "Schedule Consultation",
      available: true
    }
  },
  
  financing: {
    available: true,
    providers: ["CareCredit", "PatientFi", "Alphaeon"],
    text: "Flexible financing options available"
  },
  
  specialties: {
    cosmetic: true,
    reconstructive: true,
    sinus: true
  }
};

// Make config available globally
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
