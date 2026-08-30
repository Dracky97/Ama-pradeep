// Single source of truth for the invitation's content.
// Edit the values below to personalize the site — nothing else needs to change.

export const siteConfig = {
  bride: {
    name: "Ama",
    fullName: "Ama",
    parents: "Daughter of Mr. & Mrs. ",
    photo: "/images/bride.jpg",
  },
  groom: {
    name: "Pradeep",
    fullName: "Pradeep",
    parents: "Son of Mr. & Mrs. ",
    photo: "/images/groom.jpg",
  },
  coupleHashtag: "#AmaAndPradeep",

  // ISO date string used to drive the countdown. Update to the real date/time.
  weddingDateISO: "2026-12-12T10:00:00+05:30",
  weddingDateLabel: "12th December 2026",

  // Shown in the browser tab and link previews.
  seo: {
    title: "Ama & Pradeep — Wedding Invitation",
    description:
      "Join us as we celebrate the wedding of Ama & Pradeep. Open the envelope to view the invitation.",
  },

  // The envelope-opening intro. Set video.enabled = true and drop a file at
  // public/videos/envelope-opening.mp4 to use a real video instead of the
  // built-in CSS/motion animation.
  envelope: {
    video: {
      enabled: false,
      src: "/videos/envelope-opening.mp4",
      poster: "/images/envelope-poster.jpg",
    },
  },

  // Set enabled = true once you've added public/audio/theme.mp3 — left off
  // by default since no track ships with the template.
  music: {
    enabled: false,
    src: "/audio/theme.mp3",
  },

  story: [
    {
      year: "2019",
      title: "First Hello",
      description:
        "A chance meeting turned into hours of conversation — and the rest, as they say, is history.",
    },
    {
      year: "2021",
      title: "Best Friends",
      description:
        "Through long calls and longer road trips, what started as friendship quietly became something more.",
    },
    {
      year: "2024",
      title: "The Proposal",
      description:
        "Under a sky full of stars, a question was asked — and answered with a resounding yes.",
    },
    {
      year: "2026",
      title: "Happily Ever After",
      description:
        "Surrounded by the people we love most, we begin our forever.",
    },
  ],

  events: [
    {
      name: "Mehendi & Sangeet",
      date: "10th December 2026",
      time: "5:00 PM onwards",
      venue: "The Garden Pavilion, Bangalore",
      mapUrl: "https://maps.google.com/?q=The+Garden+Pavilion+Bangalore",
    },
    {
      name: "Wedding Ceremony",
      date: "12th December 2026",
      time: "10:00 AM onwards",
      venue: "Grand Heritage Hall, Bangalore",
      mapUrl: "https://maps.google.com/?q=Grand+Heritage+Hall+Bangalore",
    },
    {
      name: "Reception",
      date: "12th December 2026",
      time: "7:00 PM onwards",
      venue: "The Grand Ballroom, Bangalore",
      mapUrl: "https://maps.google.com/?q=The+Grand+Ballroom+Bangalore",
    },
  ],

  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],

  rsvp: {
    // Optional endpoint (e.g. a Formspree/Google Form/Apps Script URL) that
    // receives a POST with { name, email, attending, guests, message }.
    // Leave empty to keep the form working purely as a local-only demo.
    submitUrl: "",
    contactPhone: "+91 90000 00000",
    contactEmail: "ama.pradeep.wedding@example.com",
  },
};

export type SiteConfig = typeof siteConfig;
