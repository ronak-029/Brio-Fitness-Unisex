/*
 * Site settings. Edit only this file to add details.
 * Anything left empty is hidden from the page, so nothing broken is ever shown.
 */
const SITE_CONFIG = {
  // WhatsApp number with country code, digits only. Example: "919876543210".
  // The contact form appears only when this is filled in.
  whatsappNumber: "919988231831",

  // Full Instagram profile URL. The Instagram button appears only when filled in.
  instagramUrl: "https://www.instagram.com/brio_fitnes.s/",

  // Gym photos. Put files in the images/ folder and list them here.
  // Example: { src: "images/floor.jpg", alt: "Weights area at Brio Fitness" }
  // The Gallery section and its menu link appear only when this list has items.
  gallery: [
    { src: "images/gym-floor-yellow-wall.webp", alt: "Training floor with yellow walls and a brick pillar" },
    { src: "images/training-area.webp", alt: "Plate-loaded machines and mirrors in the training area" },
    { src: "images/gym-entrance.webp", alt: "Gym entrance with yellow shelves and a supplement tub on the floor" },
    // { src: "images/gym-entrance.webp", alt: "Gym entrance with yellow shelves and a supplement tub on the floor" }
    // { src: "images/gym-entrance.webp", alt: "Gym entrance with yellow shelves and a supplement tub on the floor" }
  ],

  // The sections below stay hidden until you add real items. Nothing is invented.
  // services: [{ title: "Personal training", text: "One-to-one coaching." }]
  services: [],
  // features: [{ title: "Separate women's hours", text: "Details." }]
  features: [
    { title: "Unisex gym", text: "Men and women train at the same gym." },
    { title: "Long opening hours", text: "Open Monday to Saturday from 5:00 am to 10:30 pm." },
    { title: "WhatsApp enquiries", text: "Message the gym on WhatsApp to ask about joining." }
  ],
  // products: [{ name: "Whey protein", text: "Details.", price: "₹0000" }]
  products: [],
  // pricing: [{ plan: "Monthly", price: "₹0000", details: ["Gym access", "Another benefit"] }]
  pricing: [
    { plan: "Monthly", price: "₹700 – ₹1,000", details: ["Per month"] },
    { plan: "3 Month or quarterly", price: "₹3,500 – ₹8,000", details: ["Per month", "Or ₹8,500 – ₹13,800 per quarter"] }
  ],
  pricingNote: "These are price ranges. Call or WhatsApp to confirm the exact fee.",
  // testimonials: [{ name: "Member name", text: "Their real review." }]
  testimonials: [],
  // faq: [{ q: "Question?", a: "Answer." }]
  faq: [
    { q: "Where is Brio Fitness?", a: "New Raj Nagar, Madhuban Colony, Jalandhar 144021. The landmark is Khullar Cement Store, near Basti Bawa Khel." },
    { q: "What are the opening hours?", a: "Monday to Saturday, 5:00 am to 10:30 pm. The gym is closed on Sunday." },
    { q: "How much does membership cost?", a: "Monthly fees range from ₹1,000 to ₹2,000 for some plans and from ₹3,500 to ₹8,000 for others. Quarterly plans range from ₹8,500 to ₹13,800. Call or WhatsApp to confirm the exact fee." },
    { q: "Is it a gym for men and women?", a: "Yes. Brio Fitness is a unisex gym." },
    { q: "How can I contact the gym?", a: "Call +91 99882 31831 or +91 79863 73228, message on WhatsApp, or follow @brio_fitnes.s on Instagram." }
  ],

  // Used for the map and directions button.
  mapQuery: "Brio Fitness Unisex, New Raj Nagar, Madhuban Colony, Jalandhar 144021"
};
