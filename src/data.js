/* All restaurant details live here. To change the menu, prices, phone or timings, edit only this file. */

// FIXME: the call / WhatsApp links used 95452 but the site displayed 95455. Put the correct number in both.
export const PHONE = "918438695452";
export const PHONE_DISPLAY = "+91 84386 95455";

export const ADDRESS = ["No 19, GH Road,", "Near Indian Petrol Bunk,", "Nagapattinam - 611001"];
export const MAP_URL = "https://maps.google.com/?q=GH+Road+Nagapattinam";

export const telLink = `tel:+${PHONE}`;
export const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const MENU = [
  { id: 1, name: "Unlimited Meals", desc: "Rice, sambar, rasam, two poriyal, kootu, curd and appalam. Ask for more, we'll serve.", price: 100, cat: "Meals", img: "/images/meals.jpg", tag: "Unlimited" },
  { id: 2, name: "Fish Fry Meals", desc: "Full meals with fish fry and fish kuzhambu.", price: 160, cat: "Meals", img: "/images/fish-meals.jpg", tag: "Fish kuzhambu" },
  { id: 3, name: "Chicken Biryani", desc: "Seeraga samba rice and chicken, with raita and brinjal gravy.", price: 150, cat: "Biryani", img: "/images/chicken-biryani.jpg", tag: "Seeraga samba" },
  { id: 4, name: "Mutton Biryani", desc: "Slow-cooked mutton with plenty of masala.", price: 220, cat: "Biryani", img: "/images/mutton-biryani.jpg", tag: "Slow cooked" },
  { id: 5, name: "Parotta & Salna", desc: "Two soft, layered parottas with hot salna.", price: 50, cat: "Tiffin", img: "/images/parotta.jpg", tag: "2 pcs" },
  { id: 6, name: "Idli · Dosa · Pongal", desc: "Morning tiffin with chutney and sambar.", price: 30, cat: "Tiffin", img: "/images/tiffin.jpg", tag: "Morning" },
  { id: 7, name: "Filter Coffee", desc: "Strong, frothy and served hot.", price: 15, cat: "Drinks", img: "/images/coffee.jpg", tag: "Hot" },
  { id: 8, name: "Tea", desc: "Hot masala tea.", price: 12, cat: "Drinks", img: "/images/tea.jpg", tag: "Masala" },
];

export const CATS = ["All", ...new Set(MENU.map((m) => m.cat))];

/* [hour, minute] 24-hr, India time */
export const HOURS = [
  { name: "Breakfast", open: [6, 30], close: [10, 30] },
  { name: "Lunch", open: [12, 0], close: [15, 30] },
  { name: "Dinner", open: [19, 0], close: [22, 30] },
];

export const fmtTime = ([h, m]) =>
  `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;

/* What comes on the leaf with Unlimited Meals (drives the serving animation) */
export const MEALS_ITEMS = ["Rice", "Sambar", "Rasam", "Poriyal", "Second poriyal", "Kootu", "Curd", "Appalam"];

export const REVIEWS = [
  { n: "Karthik", t: "The meals taste great and the price is very reasonable. I have lunch here every day!" },
  { n: "Priya", t: "Went with my family. The place is clean and the biryani was super." },
  { n: "Suresh", t: "The parotta and salna combo is on another level. Service is fast." },
];

export const NAV = [
  ["Menu", "#menu"],
  ["Meals", "#meals"],
  ["About", "#about"],
  ["Find us", "#contact"],
];
