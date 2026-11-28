export interface InvitationVenue {
  name: string;
  address: string;
  mapsUrl?: string;
}

export interface InvitationProgramEvent {
  title: string;
  date?: string;
  time: string;
  description?: string;
  venue?: InvitationVenue;
}

export interface InvitationData {
  slug: string;
  template: TemplateId;
  groom: {
    name: string;
    fatherName: string;
  };
  bride: {
    name: string;
    fatherName: string;
  };
  tagline?: string;
  date: string;
  time: string;
  venue: InvitationVenue;
  programTimeline: InvitationProgramEvent[];
  message?: string;
  closingMessage?: string;
  transportation?: string;
  giftMessage?: string;
  contacts?: Array<{
    name: string;
    relation: string;
    phone: string;
  }>;
  rsvp?: {
    enabled: boolean;
  };
}

export type TemplateId =
  | "royal-prestige"
  | "royal-majesty"
  | "rose-gold-blush"
  | "royal-grace"
  | "royal-heritage"
  | "royal-elegance";
