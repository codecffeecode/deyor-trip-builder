import type { Destination } from "../types";

/**
 * Sample dataset (assignment data, expanded with descriptions and a few extra
 * activities per destination so longer trips have enough material).
 */
export const destinations: Destination[] = [
  {
    id: 1,
    name: "Bali, Indonesia",
    tagline: "Volcano sunrises, jungle temples and beach-club sunsets",
    pricePerNight: 4500,
    activities: [
      {
        name: "Sunrise trek at Mount Batur",
        interest: "adventure",
        description:
          "A pre-dawn hike up an active volcano, rewarded with sunrise above a sea of clouds and breakfast cooked in volcanic steam.",
      },
      {
        name: "White-water rafting, Ayung River",
        interest: "adventure",
        description:
          "Class II–III rapids through a jungle gorge lined with waterfalls and hidden stone carvings.",
      },
      {
        name: "Ubud rice terrace walk",
        interest: "leisure",
        description:
          "An easy morning walk through the emerald Tegalalang terraces, with coffee stops overlooking the valley.",
      },
      {
        name: "Beach club day, Seminyak",
        interest: "leisure",
        description:
          "Daybeds, infinity pools and sundowners at one of Seminyak's iconic beach clubs.",
      },
      {
        name: "Tanah Lot Temple visit",
        interest: "culture",
        description:
          "Bali's most photographed sea temple, perched on a rock island — best at golden hour.",
      },
      {
        name: "Traditional Balinese cooking class",
        interest: "culture",
        description:
          "Shop a local market with a chef, then cook a full Balinese feast in a family compound.",
      },
      {
        name: "Uluwatu cliff & Kecak dance show",
        interest: "attractions",
        description:
          "Clifftop temple views followed by the hypnotic Kecak fire dance at sunset.",
      },
      {
        name: "Nusa Penida island day trip",
        interest: "adventure",
        description:
          "Speedboat across to Kelingking Beach's T-Rex cliff, Angel's Billabong and snorkelling with manta rays.",
      },
      {
        name: "Campuhan Ridge sunset walk",
        interest: "leisure",
        description:
          "A gentle ridge-top trail above Ubud, glowing gold in the late afternoon light.",
      },
      {
        name: "Tirta Empul holy spring temple",
        interest: "culture",
        description:
          "Join locals in the ritual purification pools of this thousand-year-old water temple.",
      },
    ],
  },
  {
    id: 2,
    name: "Coorg, Karnataka",
    tagline: "Misty coffee hills, waterfalls and monastery calm",
    pricePerNight: 3500,
    activities: [
      {
        name: "Trek to Tadiandamol Peak",
        interest: "adventure",
        description:
          "Coorg's highest peak — a half-day trek through shola forest to sweeping Western Ghats views.",
      },
      {
        name: "Coffee plantation walk",
        interest: "leisure",
        description:
          "Stroll a working estate with a planter, ending with a tasting of single-origin Coorg coffee.",
      },
      {
        name: "Abbey Falls visit",
        interest: "attractions",
        description:
          "A short walk through spice plantations to a 70-foot waterfall thundering into a rocky pool.",
      },
      {
        name: "Namdroling Monastery visit",
        interest: "culture",
        description:
          "The Golden Temple of Bylakuppe — one of the largest Tibetan settlements outside Tibet.",
      },
      {
        name: "River rafting at Barapole",
        interest: "adventure",
        description:
          "Monsoon-fed rapids through dense Western Ghats forest — Coorg's best adrenaline fix.",
      },
      {
        name: "Mandalpatti jeep ride at dawn",
        interest: "adventure",
        description:
          "A bone-rattling 4x4 climb to a grassy summit floating above the morning mist.",
      },
      {
        name: "Dubare Elephant Camp",
        interest: "attractions",
        description:
          "Watch, feed and (in season) bathe elephants on the banks of the Kaveri.",
      },
      {
        name: "Madikeri Fort & Raja's Seat",
        interest: "culture",
        description:
          "A compact heritage circuit: the 17th-century fort, then sunset from the raja's favourite viewpoint.",
      },
      {
        name: "Nisargadhama bamboo island picnic",
        interest: "leisure",
        description:
          "A lazy afternoon on a river island of bamboo groves, hanging bridges and deer.",
      },
    ],
  },
  {
    id: 3,
    name: "Goa",
    tagline: "Beaches, Portuguese lanes and river sunsets",
    pricePerNight: 5000,
    activities: [
      {
        name: "Scuba diving at Grande Island",
        interest: "adventure",
        description:
          "Beginner-friendly dives over coral and a WWII-era shipwreck in clear Arabian Sea waters.",
      },
      {
        name: "Sunset cruise on the Mandovi",
        interest: "leisure",
        description:
          "An easy evening on the river with live music as Panjim's lights come on.",
      },
      {
        name: "Old Goa churches walk",
        interest: "culture",
        description:
          "UNESCO-listed basilicas and cathedrals from Goa's Portuguese golden age, including Bom Jesus.",
      },
      {
        name: "Fort Aguada visit",
        interest: "attractions",
        description:
          "A 17th-century clifftop fort and lighthouse with the best coastal panorama in North Goa.",
      },
      {
        name: "Beach hopping — Anjuna to Vagator",
        interest: "leisure",
        description:
          "A slow coastal crawl: cliff cafés, flea-market stalls and swim stops along the way.",
      },
      {
        name: "Kayaking through Chorao mangroves",
        interest: "adventure",
        description:
          "Paddle quiet backwater channels past kingfishers and mudskippers in the Salim Ali bird sanctuary.",
      },
      {
        name: "Fontainhas heritage walk",
        interest: "culture",
        description:
          "Panjim's Latin Quarter — ochre-and-indigo Portuguese houses, tiled street signs and old bakeries.",
      },
      {
        name: "Saturday Night Market, Arpora",
        interest: "attractions",
        description:
          "Lantern-lit stalls, live bands and food from every corner of the world.",
      },
      {
        name: "Dudhsagar Falls excursion",
        interest: "adventure",
        description:
          "A jeep safari through Bhagwan Mahavir sanctuary to the base of the four-tiered 'sea of milk' falls.",
      },
    ],
  },
];
