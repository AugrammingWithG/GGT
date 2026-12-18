/**
 * The four ready-made private tours, as printed on Jimmy's A4 brochures
 * (the copies he hands to hotel concierges). Copy and prices come straight
 * from those brochures, so if one changes, change the other to match and
 * replace its PDF in /public/brochures.
 *
 * Every tour: private, 2–16 guests, pickup from the guest's own Sydney
 * accommodation, all-inclusive, full refund outside 72 hours.
 */
export type PrivateTour = {
  id: string;
  title: string;
  /** Where the day goes, shown above the title. */
  area: string;
  lead: string;
  highlights: string[];
  /** AUD, covers `baseGuests`. */
  price: number;
  baseGuests: number;
  /** AUD per guest above `baseGuests`. */
  extraGuest: number;
  image: string;
  /** CSS background-position for the card photo. */
  focus?: string;
  brochure: string;
};

export const PRIVATE_TOURS: PrivateTour[] = [
  {
    id: "hunter-valley",
    title: "Hunter Valley Food & Wine Tour",
    area: "Hunter Valley wine country",
    lead: "Three boutique cellar doors, breakfast and lunch cooked by your chef-guide, and wines matched to every course.",
    highlights: [
      "Cooked breakfast beside the Hawkesbury River",
      "Three boutique cellar doors",
      "Lunch with matched wines, cooked on location",
      "Chocolate and fudge tasting",
    ],
    price: 2300,
    baseGuests: 2,
    extraGuest: 200,
    image: "/images/Hunter-Valley-Tour-image-2.jpg",
    focus: "40% 55%",
    brochure: "/brochures/hunter-valley.pdf",
  },
  {
    id: "blue-mountains",
    title: "Blue Mountains Food & Sightseeing",
    area: "Blue Mountains",
    lead: "Lookouts, bushwalks and a chef-cooked lunch with a view.",
    highlights: [
      "The Three Sisters from Echo Point",
      "Scenic World and the world's steepest railway",
      "A chef-cooked long lunch at a scenic spot",
      "Cider, chocolate and hot apple pie",
    ],
    price: 2300,
    baseGuests: 2,
    extraGuest: 200,
    image: "/images/ggt-pictures/blue-mountains-2.jpg",
    focus: "50% 60%",
    brochure: "/brochures/blue-mountains.pdf",
  },
  {
    id: "oyster-farm-wildlife",
    title: "Oyster Farm & Wildlife Tour",
    area: "Hawkesbury River & Central Coast",
    lead: "Sydney rock oysters straight from the farm, a chef-cooked seafood lunch, then koalas and kangaroos at a wildlife park.",
    highlights: [
      "Breakfast at Brooklyn on the Hawkesbury",
      "A working oyster farm, then a tasting",
      "Seafood lunch with wine, cooked by your chef",
      "Pat a koala at a Central Coast wildlife park",
    ],
    price: 1980,
    baseGuests: 2,
    extraGuest: 200,
    image: "/images/private-tours/oyster-plate.jpg",
    focus: "55% 70%",
    brochure: "/brochures/oyster-farm-wildlife.pdf",
  },
  {
    id: "sydney-beaches",
    title: "Sydney Beaches & Aussie Food",
    area: "Bondi to Manly",
    lead: "Bondi to Manly in a day, with breakfast, an Aussie BBQ lunch and afternoon tea cooked by your chef-guide.",
    highlights: [
      "Breakfast at Bronte, then the Bondi clifftop walk",
      "Aussie BBQ lunch on the Northern Beaches",
      "North Head lookouts, with whales in season",
      "Manly ferry back to Circular Quay",
    ],
    price: 1990,
    baseGuests: 2,
    extraGuest: 200,
    image: "/images/ggt-pictures/sydney-beaches-tour-1.jpg",
    focus: "35% 50%",
    brochure: "/brochures/sydney-beaches.pdf",
  },
];

/** All four brochures in one PDF, for concierges to email or print. */
export const ALL_BROCHURES_PDF = "/brochures/ggt-private-tours-all-4.pdf";
