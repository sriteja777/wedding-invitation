export interface LocalizedText {
  en: string;
  te: string;
}

export interface Event {
  name: LocalizedText;
  date: LocalizedText;
  time: string;
  venue: {
    name: string;
    address: string;
    googleMapsLink: string;
  };
}

export interface WeddingData {
  familySurname: LocalizedText;
  groom: {
    name: string;
    parents: LocalizedText;
  };
  bride: {
    name: string;
    parents: LocalizedText;
  };
  images: {
    footer: string;
    galleryImages: {
        src: string;
        alt: string;
    }[];
  };
  mainTitle: LocalizedText;
  invitationLine: LocalizedText;
  galleryTitle: LocalizedText;
  eventsTitle: LocalizedText;
  ganeshaBlessing: LocalizedText;
  weddingDate: LocalizedText;
  wedsText: LocalizedText;
  events: Event[];
  compliments: LocalizedText;
}

export type Language = 'en' | 'te';