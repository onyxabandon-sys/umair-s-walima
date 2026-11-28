import type { InvitationData } from "./types";

const royalEleganceInvitation: InvitationData = {
  slug: "tabish-dehlvi-6",
  template: "royal-elegance",
  groom: {
    name: "Muhammad Umair Arif",
    fatherName: "",
  },
  bride: {
    name: "Daughter of",
    fatherName: "Basharat Ali",
  },
  tagline: "With the blessings of Allah Almighty",
  date: "2027-01-07",
  time: "22:00",
  venue: {
    name: "Atlantis Banquet",
    address: "Crossing Korangi, Karachi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Atlantis+Banquet%2C+Crossing+Korangi%2C+Karachi",
  },
  programTimeline: [
    {
      title: "Mehndi",
      date: "Tuesday, 5 January 2027",
      time: "",
      description:
        "Join us for an evening of henna, music, and joyful family celebration.",
    },
    {
      title: "Baraat",
      date: "Wednesday, 6 January 2027",
      time: "",
      description:
        "Celebrate the wedding day as our families come together in love and blessing.",
    },
    {
      title: "Walima",
      date: "Thursday, 7 January 2027",
      time: "10:00 PM",
      description: "Join us for dinner as we celebrate the newlyweds.",
    },
  ],
  message:
    "With the blessings of Allah Almighty, we cordially invite you to join us for the Mehndi, Baraat, and Walima celebrations.",
  closingMessage: "Your gracious presence will make our celebrations more special.",
  contacts: [
    {
      name: "Muhammad Umair",
      relation: "Contact",
      phone: "03414383548",
    },
    {
      name: "Muhammad Uzair",
      relation: "Contact",
      phone: "03432922803",
    },
  ],
};

export const users: InvitationData[] = [royalEleganceInvitation];

export function getUserBySlug(slug: string): InvitationData | undefined {
  return users.find((user) => user.slug === slug);
}

export function getAllSlugs(): string[] {
  return users.map((user) => user.slug);
}
