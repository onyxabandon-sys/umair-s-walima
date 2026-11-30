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
      "https://www.google.com/maps/dir/?api=1&destination=Atlantis+Banquet%2C+Crossing+Korangi%2C+Karachi",
  },
  programTimeline: [
    {
      title: "Walima",
      date: "Thursday, 7 January 2027",
      time: "10:00 PM",
      description: "Join us for dinner as we celebrate the newlyweds.",
    },
  ],
  message:
    "With the blessings of Allah Almighty, we cordially invite you to join us for the Walima dinner.",
  closingMessage: "Your gracious presence will make our celebration more special.",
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
    {
      name: "Muhammad Zohaib",
      relation: "Contact",
      phone: "03120295269",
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
