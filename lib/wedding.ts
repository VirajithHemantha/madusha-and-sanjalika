// All invitation content lives here: edit this file to customise the site.

export const wedding = {
  partner1: "Madusha",
  partner2: "Sanjalika",
  monogram: ["M", "S"] as const,

  // Public address of the site, used for guest links and link previews.
  // Leave empty to use whatever domain the admin page is opened on.
  baseUrl: "",

  eventName: "Homecoming",
  dateShort: "30 . 01 . 27",
  dateLong: "30 January 2027",
  weekday: "Saturday",
  dateParts: ["30", "January", "2027"] as const, // big date in the hero
  timeLabel: "10:30 AM", // shown on the venue card as "from 10:30 AM"; empty hides it
  timeRange: "10:30 AM – 4:30 PM",
  poruwaTime: "10:30 AM",
  // Countdown target and calendar entry
  start: "2027-01-30T10:30:00+05:30",
  end: "2027-01-30T16:30:00+05:30",

  // Groom and bride with their parents, shown on the invitation card in this order
  families: [
    { name: "Madusha", role: "The Groom", relation: "Son of", parents: ["Mr. & Mrs. Hathurusinghe"] },
    { name: "Sanjalika", role: "The Bride", relation: "Daughter of", parents: ["Mr. & Mrs. Jayakody"] },
  ] as { name: string; role: string; relation: string; parents: string[] }[],

  venue: {
    name: "Hotel Grand Guardian",
    area: "Ratnapura",
    address: "Hotel Grand Guardian, Ratnapura, Sri Lanka",
    mapQuery: "Hotel Grand Guardian, Ratnapura, Sri Lanka",
  },

  // Programme, shown as a timeline. Leave time empty until it is confirmed.
  events: [
    { title: "Poruwa Ceremony", time: "10:30 AM", icon: "rings", note: "The traditional Poruwa ceremony" },
    { title: "Homecoming Lunch", time: "", icon: "utensils", note: "A celebration feast with family and friends" },
    { title: "Celebration", time: "", icon: "music", note: "Music, dance and joyful moments" },
    { title: "Farewell", time: "4:30 PM", icon: "pin", note: "Fond farewells to the newlyweds" },
  ],

  // Shown at the foot of the page. Add the couple's numbers here, e.g.
  // { label: "Madusha · 07X XXX XXXX", href: "tel:+947XXXXXXXX", whatsapp: false }
  contacts: [] as { label: string; href: string; whatsapp: boolean }[],

  // Dress code card. Leave colors empty to hide the card.
  dressCode: {
    title: "",
    note: "",
    colors: [] as { name: string; hex: string }[],
  },

  maxGuests: 6,

  // Shown on the RSVP card as "Kindly respond by ...". Leave empty for "at your earliest convenience".
  rsvpBy: "",

  // Google Apps Script web app that saves RSVPs and wishes to this couple's sheet (google-apps-script/Code.gs).
  // The RSVP_SCRIPT_URL environment variable overrides this.
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbynwOx54FOUEobBZPz-sDDytM4wrMJ_vBsgWTwIu_jpYT2cBc_4d59c5o0PBvHyWcmx/exec",
};

export const coupleNames = `${wedding.partner1} & ${wedding.partner2}`;

// Names as the couple signs them, in the card order (groom first), e.g. on the WhatsApp message
export const signedNames = wedding.families.map((f) => f.name).join(" & ");

// Link-preview image for WhatsApp, Facebook, etc.
export const ogImage = { url: "/assets/og-wedding.jpg", width: 1000, height: 1000, alt: `${coupleNames} · ${wedding.eventName}` };

export const mapsLink =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(wedding.venue.mapQuery);

export const mapsEmbed =
  "https://maps.google.com/maps?q=" + encodeURIComponent(wedding.venue.mapQuery) + "&z=15&output=embed";
