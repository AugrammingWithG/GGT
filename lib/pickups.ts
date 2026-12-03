export type PickupPoint = {
  name: string;
  time: string;
  lat: number;
  lng: number;
  /** Google Maps link for this exact spot, shown in the popup/list. */
  mapLink: string;
};

export type BasePoint = {
  name: string;
  address: string;
  lat: number;
  lng: number;
  mapLink: string;
};

/** Our depot — shown as a distinct marker alongside the CBD pickup pins. */
export const BUSINESS_BASE_POINT: BasePoint = {
  name: "Our base",
  address: "17 Allambie Rd, Allambie Heights NSW 2100",
  lat: -33.7630663,
  lng: 151.2469628,
  mapLink: "https://www.google.com/maps?q=17+Allambie+Rd,+Allambie+Heights+NSW+2100",
};

/**
 * Sydney CBD & Fish Market pickup points for the Hunter Valley tour, with the
 * same coordinates as the old site's pick-up map. Names and times are Jimmy's
 * wording from 2026-12-03 and must match GYG, Klook, Viator and Bokun exactly.
 */
export const PICKUP_POINTS: PickupPoint[] = [
  {
    name: "Rydges World Square",
    time: "6:35am",
    lat: -33.876965,
    lng: 151.207495,
    mapLink: "https://goo.gl/maps/s2E88CpTsPB2",
  },
  {
    name: "Sheraton Grand on the Park (Elizabeth Street entrance)",
    time: "6:40am",
    lat: -33.8715281,
    lng: 151.2098195,
    mapLink: "https://goo.gl/maps/Q1QXyzopd8E2",
  },
  {
    name: "Sofitel Wentworth (Phillip Street entrance)",
    time: "6:45am",
    lat: -33.8653282,
    lng: 151.2108695,
    mapLink: "https://goo.gl/maps/cfJiQkieJBs",
  },
  {
    name: "Four Seasons back entrance (Harrington Street)",
    time: "6:55am",
    lat: -33.8612466,
    lng: 151.2073942,
    mapLink: "https://goo.gl/maps/95xpAUEQkb32",
  },
  {
    name: "Meriton on Sussex Street",
    time: "7:00am",
    lat: -33.8722331,
    lng: 151.2043321,
    mapLink: "https://goo.gl/maps/3dkZ78E2mZxTfW337",
  },
  {
    name: "Sydney Fish Markets (outside Fish Market Cafe at main entrance) PICKUP ONLY",
    time: "7:10am",
    lat: -33.8726323,
    lng: 151.191765,
    mapLink: "https://goo.gl/maps/L1n6fKGwbo92",
  },
];
