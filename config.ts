import type { WeddingData } from './types';

export const weddingData: WeddingData = {
  familySurname: {
    en: "Raipally's",
    te: "రాయిపల్లి"
  },
  groom: {
    name: "Sandeep Kumar",
    parents: {
      en: "Son of Smt. & Sri. Marelli Pushpa Dhananjay",
      te: "శ్రీమతి మరియు శ్రీ మరెల్లి పుష్ప ధనంజయ కుమారుడు"
    }
  },
  bride: {
    name: "Priyanka",
    parents: {
      en: "Daughter of Smt. & Sri. Raipally Vijaya Lakshmi Veershetty",
      te: "శ్రీమతి మరియు శ్రీ రాయిపల్లి విజయలక్ష్మి వీరిశెట్టి కుమార్తె"
    }
  },
  images: {
    footer: "https://picsum.photos/800/200",
    galleryImages: [
        { src: "/images/together.png", alt: "A cherished moment" },
        // { src: "https://images.unsplash.com/photo-1593921853503-a5891583C25f?w=500&h=750&fit=crop", alt: "Couple smiling together" },
        // { src: "https://images.unsplash.com/photo-1604198118242-45e0c905b1c6?w=500&h=600&fit=crop", alt: "Couple holding hands" },
        // { src: "https://images.unsplash.com/photo-1551009386-078a14c6229b?w=500&h=700&fit=crop", alt: "A happy moment" },
        // { src: "https://images.unsplash.com/photo-1592789725923-5a41506a7c36?w=500&h=500&fit=crop", alt: "Traditional attire" },
        // { src: "https://images.unsplash.com/photo-1551085254-469a538942b5?w=500&h=800&fit=crop", alt: "Laughing together" },
        // { src: "https://images.unsplash.com/photo-1611068813580-b47ef9388c42?w=500&h=650&fit=crop", alt: "A candid shot" }
    ]
  },
  mainTitle: {
    en: "Raipally's Wedding Invitation",
    te: "రాయిపల్లి వారి వివాహ ఆహ్వానం"
  },
  invitationLine: {
    en: "We cordially invite you and your family to grace the auspicious occasion of our wedding",
    te: "మా వివాహ మహోత్సవానికి మిమ్మల్ని, మీ కుటుంబ సభ్యుల్ని సాదరంగా ఆహ్వానిస్తున్నాము"
  },
  galleryTitle: {
    en: "Our Moments",
    te: "మా జ్ఞాపకాలు"
  },
  eventsTitle: {
    en: "Wedding Ceremonies",
    te: "వివాహ వేడుకలు"
  },
  ganeshaBlessing: {
    en: "Om Ganeshaaya Namaha",
    te: "ఓం గణేశాయ నమః"
  },
  weddingDate: {
    en: "Sunday, 23rd November 2025",
    te: "ఆదివారం, 23 నవంబర్ 2025"
  },
  wedsText: {
    en: "weds",
    te: "వివాహము"
  },
  events: [
    {
      name: {
        en: "Haldi Ceremony",
        te: "Haldi"
      },
      date: {
        en: "Friday, 21st November 2025",
        te: "శుక్రవారం, 21 నవంబర్ 2025"
      },
      time: "4:00 PM onwards",
      venue: {
        name: "Bride's Residence",
        address: "Kukatpally Hyderabad",
        googleMapsLink: "https://maps.app.goo.gl/QpS2m8tEA9qAXKwh6"
      }
    },
    {
      name: {
        en: "Bonalu",
        te: "బోనాలు"
      },
      date: {
        en: "Saturday, 22nd November 2025",
        te: "శనివారం, 22 నవంబర్ 2025"
      },
      time: "11:00 AM onwards",
      venue: {
        name: "Bride's Residence",
        address: "Kukatpally Hyderabad",
        googleMapsLink: "https://maps.app.goo.gl/QpS2m8tEA9qAXKwh6"
      }
    },
    {
      name: {
        en: "Wedding Ceremony",
        te: "కళ్యాణం"
      },
      date: {
        en: "Sunday, 23rd November 2025",
        te: "ఆదివారం, 23 నవంబర్ 2025"
      },
      time: "Sumuhurtham at 10:59 AM",
      venue: {
        name: "PSR Garden Function Hall",
        address: "Pothreddipalle, Sangareddy",
        googleMapsLink: "https://maps.app.goo.gl/stNWL3dujrFsZj7f9"
      }
    },
    // {
    //   name: {
    //     en: "Reception",
    //     te: "రిసెప్షన్"
    //   },
    //   date: {
    //     en: "Sunday, 25th August 2024",
    //     te: "ఆదివారం, 25 ఆగస్టు 2024"
    //   },
    //   time: "7:00 PM onwards",
    //   venue: {
    //     name: "N Convention",
    //     address: "Madhapur, Hyderabad, Telangana",
    //     googleMapsLink: "https://maps.google.com/?q=N+Convention,Madhapur,Hyderabad"
    //   }
    // }
  ],
  compliments: {
    en: "With Best Compliments From Near & Dear",
    te: "బంధుమిత్రులు అభినందనలతో"
  }
};