export type SearchIntent =
  | "Navigational"
  | "Commercial"
  | "Transactional"
  | "Informational"
  | "Local";

export type SeoSilo =
  | "Hub"
  | "Accommodation"
  | "Locality & Enquiry"
  | "Trust & Visual"
  | "Editorial";

export interface PageSeoProfile {
  path: string;
  title: string;
  silo: SeoSilo;
  primaryKeyword: string;
  secondaryKeywords: string[];
  supportingKeywords: string[];
  searchIntent: SearchIntent;
  targetAudience: string;
  relatedQuestions: string[];
  semanticEntities: string[];
  internalLinkTargets: string[];
  metricsValidationNote: string;
}

const VALIDATION_NOTE =
  "Proposed targets — validate search volume, keyword difficulty, and CPC in Google Keyword Planner or Search Console.";

/**
 * Centralized page-wise keyword map for all 15 indexable routes.
 * Each page owns a distinct primary topic to prevent keyword cannibalization.
 */
export const keywordMap: Record<string, PageSeoProfile> = {
  "/": {
    path: "/",
    title: "Sapthagiri Rest House | Comfortable Stay in Tirumala",
    silo: "Hub",
    primaryKeyword: "Sapthagiri Rest House Tirumala",
    secondaryKeywords: [
      "accommodation in Tirumala",
      "comfortable stay in Tirumala",
      "Balaji Nagar Tirumala rest house",
    ],
    supportingKeywords: [
      "stay near Sri Venkateswara Swamy Temple",
      "pilgrim stay in Tirumala",
      "family and group stay Tirumala",
      "Tirumala 517504 accommodation",
    ],
    searchIntent: "Navigational",
    targetAudience: "Pilgrims, families, and groups searching for Sapthagiri Rest House or calm Tirumala accommodation.",
    relatedQuestions: [
      "Where is Sapthagiri Rest House located?",
      "What are the check-in and check-out timings?",
      "Is accommodation suitable for families and groups?",
      "How can I enquire about room availability?",
    ],
    semanticEntities: [
      "Sapthagiri Rest House",
      "Balaji Nagar, Tirumala",
      "Sri Venkateswara Swamy Temple",
      "Tirupati Urban",
      "Andhra Pradesh 517504",
    ],
    internalLinkTargets: [
      "/rooms",
      "/about",
      "/gallery",
      "/blog",
      "/contact",
      "/tirumala-group-accommodation",
      "/stay-in-balaji-nagar-tirumala",
    ],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/about": {
    path: "/about",
    title: "About Us",
    silo: "Trust & Visual",
    primaryKeyword: "about Sapthagiri Rest House Tirumala",
    secondaryKeywords: [
      "Sapthagiri Rest House hospitality",
      "trusted stay in Tirumala",
      "pilgrim accommodation Balaji Nagar",
    ],
    supportingKeywords: [
      "Sapthagiri Rest House Google reviews",
      "family rest house Tirumala",
      "peaceful accommodation Tirumala hills",
    ],
    searchIntent: "Navigational",
    targetAudience: "First-time visitors evaluating trust, authenticity, and suitability before enquiring.",
    relatedQuestions: [
      "Who is Sapthagiri Rest House best suited for?",
      "Which part of Tirumala is the property located in?",
      "Are the photographs shown on this website of the real property?",
      "Where can I read verified guest reviews?",
    ],
    semanticEntities: [
      "Sapthagiri Rest House",
      "Google Business Profile",
      "Balaji Nagar, Tirumala",
      "Sri Venkateswara Swamy Temple",
    ],
    internalLinkTargets: ["/rooms", "/gallery", "/stay-in-balaji-nagar-tirumala", "/contact"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/rooms": {
    path: "/rooms",
    title: "Our Rooms",
    silo: "Accommodation",
    primaryKeyword: "rooms in Tirumala",
    secondaryKeywords: [
      "double bed room Tirumala",
      "multi bed room Tirumala",
      "family accommodation in Tirumala",
    ],
    supportingKeywords: [
      "clean rooms in Tirumala",
      "Sapthagiri Rest House room types",
      "group room Tirumala",
      "pilgrim rooms Balaji Nagar Tirumala",
    ],
    searchIntent: "Commercial",
    targetAudience: "Couples, families, and pilgrim groups comparing bed configurations and room suitability.",
    relatedQuestions: [
      "What types of rooms are available?",
      "What are the check-in and check-out timings?",
      "Is accommodation suitable for families and groups?",
      "How can I enquire about room availability?",
    ],
    semanticEntities: [
      "Double Bed Room",
      "Multi Bed Room",
      "Group Room",
      "Check-in 2:00 PM",
      "Check-out 11:00 AM",
    ],
    internalLinkTargets: ["/tirumala-group-accommodation", "/gallery", "/contact", "/stay-in-balaji-nagar-tirumala"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/tirumala-group-accommodation": {
    path: "/tirumala-group-accommodation",
    title: "Group & Family Accommodation in Tirumala",
    silo: "Accommodation",
    primaryKeyword: "group accommodation in Tirumala",
    secondaryKeywords: [
      "multi bed rooms in Tirumala for families",
      "pilgrim group stay Tirumala",
      "Tirumala guest house for large families",
    ],
    supportingKeywords: [
      "group room Tirumala",
      "family stay planning Tirumala",
      "senior citizen friendly Tirumala stay",
    ],
    searchIntent: "Commercial",
    targetAudience: "Extended families, multi-generation pilgrims, and travelling devotional groups.",
    relatedQuestions: [
      "Which room layouts are suited for families and pilgrim groups?",
      "How can we confirm exact occupancy limits for our group?",
      "What are the check-in and check-out timings for group stays?",
      "What documents should group members carry on arrival?",
    ],
    semanticEntities: [
      "Group Room",
      "Multi Bed Room",
      "Pilgrim Groups",
      "Sapthagiri Rest House",
      "Tirumala",
    ],
    internalLinkTargets: [
      "/rooms",
      "/stay-in-balaji-nagar-tirumala",
      "/blog/how-to-plan-a-family-trip-to-tirumala",
      "/contact",
    ],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/stay-in-balaji-nagar-tirumala": {
    path: "/stay-in-balaji-nagar-tirumala",
    title: "Stay in Balaji Nagar, Tirumala (517504)",
    silo: "Locality & Enquiry",
    primaryKeyword: "Balaji Nagar Tirumala accommodation",
    secondaryKeywords: [
      "rest house in Balaji Nagar Tirumala",
      "Tirumala 517504 accommodation",
      "Balaji Nagar Tirumala vs Tirupati stay",
    ],
    supportingKeywords: [
      "Sapthagiri Rest House Balaji Nagar address",
      "how to reach Balaji Nagar Tirumala",
      "stay near Sri Venkateswara Swamy Temple Tirumala",
    ],
    searchIntent: "Local",
    targetAudience: "Travellers verifying exact Tirumala Hills (517504) locality and Google Maps navigation pin.",
    relatedQuestions: [
      "Is Sapthagiri Rest House in Tirumala hills or downhill Tirupati?",
      "How do I get accurate directions to the property?",
      "What are the check-in and check-out timings?",
      "What types of rooms are available at this location?",
    ],
    semanticEntities: [
      "Balaji Nagar",
      "Tirumala",
      "517504",
      "Tirupati Urban",
      "Andhra Pradesh",
      "Google Maps",
    ],
    internalLinkTargets: ["/contact", "/rooms", "/tirumala-group-accommodation", "/gallery"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/gallery": {
    path: "/gallery",
    title: "Property & Accommodation Gallery",
    silo: "Trust & Visual",
    primaryKeyword: "Sapthagiri Rest House photos",
    secondaryKeywords: [
      "clean rooms in Tirumala photos",
      "Tirumala rest house interior photos",
      "Sapthagiri Rest House exterior view",
    ],
    supportingKeywords: [
      "double bed room photos Tirumala",
      "bathroom photos Sapthagiri Rest House",
      "dining seating hall Tirumala rest house",
    ],
    searchIntent: "Commercial",
    targetAudience: "Prospective guests verifying real room, bathroom, exterior, and seating area visuals.",
    relatedQuestions: [
      "What spaces are shown in the photo gallery?",
      "Can I view full-size photographs on mobile and desktop?",
      "How do I browse only room or bathroom photographs?",
      "Can I enquire about a specific room type I saw in the gallery?",
    ],
    semanticEntities: [
      "Property Exterior",
      "Guest Rooms",
      "Attached Bathrooms",
      "Common Seating & Dining Hall",
      "Sapthagiri Rest House",
    ],
    internalLinkTargets: ["/rooms", "/about", "/contact", "/stay-in-balaji-nagar-tirumala"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog": {
    path: "/blog",
    title: "Tirumala Travel Guide & Blog",
    silo: "Editorial",
    primaryKeyword: "Tirumala travel guide",
    secondaryKeywords: [
      "Tirumala pilgrimage insights",
      "Tirumala trip planning blog",
      "Tirumala accommodation tips",
    ],
    supportingKeywords: [
      "Tirumala temple visitor tips",
      "family pilgrimage guide Tirumala",
      "best season for Tirumala",
    ],
    searchIntent: "Informational",
    targetAudience: "Pilgrims planning travel, darshan preparation, weather timing, and accommodation in Tirumala.",
    relatedQuestions: [
      "What topics do your Tirumala travel guides cover?",
      "Are darshan timings and ticket quotas updated here?",
      "How can I find articles relevant to my trip?",
      "Can I enquire about accommodation while reading a guide?",
    ],
    semanticEntities: [
      "Tirumala",
      "Sri Venkateswara Swamy Temple",
      "Tirumala Tirupati Devasthanams",
      "Pilgrimage Planning",
    ],
    internalLinkTargets: [
      "/blog/complete-guide-to-visiting-tirumala",
      "/rooms",
      "/tirumala-group-accommodation",
      "/stay-in-balaji-nagar-tirumala",
    ],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/contact": {
    path: "/contact",
    title: "Contact Us & Stay Enquiry",
    silo: "Locality & Enquiry",
    primaryKeyword: "contact Sapthagiri Rest House Tirumala",
    secondaryKeywords: [
      "Sapthagiri Rest House Tirumala enquiry",
      "Sapthagiri Rest House room booking enquiry",
      "Sapthagiri Rest House directions",
    ],
    supportingKeywords: [
      "Sapthagiri Rest House WhatsApp enquiry",
      "Sapthagiri Rest House check-in timings",
      "Balaji Nagar Tirumala 517504 map",
    ],
    searchIntent: "Transactional",
    targetAudience: "Guests ready to check room availability, dates, timings, or navigate to the property.",
    relatedQuestions: [
      "How can I enquire about room availability?",
      "What are the check-in and check-out timings?",
      "Can I book accommodation for a group?",
      "How do I reach Sapthagiri Rest House?",
    ],
    semanticEntities: [
      "WhatsApp Enquiry",
      "Google Maps",
      "Balaji Nagar, Tirumala 517504",
      "Check-in 2:00 PM",
      "Check-out 11:00 AM",
    ],
    internalLinkTargets: ["/stay-in-balaji-nagar-tirumala", "/rooms", "/tirumala-group-accommodation", "/gallery"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/complete-guide-to-visiting-tirumala": {
    path: "/blog/complete-guide-to-visiting-tirumala",
    title: "Complete Guide to Visiting Tirumala",
    silo: "Editorial",
    primaryKeyword: "complete guide to visiting Tirumala",
    secondaryKeywords: [
      "how to reach Tirumala",
      "Tirumala trip planning guide",
      "Tirumala packing checklist",
    ],
    supportingKeywords: [
      "Alipiri Mettu footpath",
      "Srivari Mettu",
      "Tirupati to Tirumala buses",
      "Tirumala accommodation tips",
    ],
    searchIntent: "Informational",
    targetAudience: "First-time and returning pilgrims planning end-to-end travel to Tirumala.",
    relatedQuestions: [
      "What is the easiest way to reach Tirumala from Tirupati?",
      "Where should I verify current Tirumala darshan slots?",
      "What are Sapthagiri Rest House check-in and check-out timings?",
    ],
    semanticEntities: ["Tirumala", "Tirupati", "APSRTC", "Alipiri Mettu", "Srivari Mettu", "TTD"],
    internalLinkTargets: ["/rooms", "/stay-in-balaji-nagar-tirumala", "/tirumala-group-accommodation"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/best-time-to-visit-tirumala": {
    path: "/blog/best-time-to-visit-tirumala",
    title: "Best Time to Visit Tirumala",
    silo: "Editorial",
    primaryKeyword: "best time to visit Tirumala",
    secondaryKeywords: [
      "Tirumala weather by month",
      "quietest time to visit Tirumala",
      "Tirumala crowd planning tips",
    ],
    supportingKeywords: [
      "Tirumala winter weather",
      "Tirumala monsoon travel",
      "weekdays vs festivals Tirumala",
    ],
    searchIntent: "Informational",
    targetAudience: "Pilgrims selecting comfortable dates based on weather and crowd levels.",
    relatedQuestions: [
      "Which months offer the most comfortable weather in Tirumala?",
      "Are weekdays generally calmer than weekends?",
    ],
    semanticEntities: ["Seshachalam Hills", "Brahmotsavam", "Vaikunta Ekadasi", "Tirumala Climate"],
    internalLinkTargets: ["/rooms", "/blog/complete-guide-to-visiting-tirumala", "/contact"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/how-to-choose-comfortable-accommodation-in-tirumala": {
    path: "/blog/how-to-choose-comfortable-accommodation-in-tirumala",
    title: "How to Choose Comfortable Accommodation in Tirumala",
    silo: "Editorial",
    primaryKeyword: "how to choose accommodation in Tirumala",
    secondaryKeywords: [
      "tips for booking rooms in Tirumala",
      "clean stay checklist Tirumala",
      "Balaji Nagar Tirumala stay checklist",
    ],
    supportingKeywords: [
      "multi bed vs double bed room Tirumala",
      "real hotel photos Tirumala",
      "verify check-in timings Tirumala",
    ],
    searchIntent: "Informational",
    targetAudience: "Visitors comparing room layouts, localities, and verification checklists before booking.",
    relatedQuestions: [
      "What room layouts are offered at Sapthagiri Rest House?",
      "Why should I check the 517504 postal code when booking in Balaji Nagar?",
    ],
    semanticEntities: ["Balaji Nagar 517504", "Google Reviews", "Double Bed Room", "Multi Bed Room"],
    internalLinkTargets: ["/rooms", "/gallery", "/stay-in-balaji-nagar-tirumala"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/how-to-plan-a-family-trip-to-tirumala": {
    path: "/blog/how-to-plan-a-family-trip-to-tirumala",
    title: "How to Plan a Family Trip to Tirumala",
    silo: "Editorial",
    primaryKeyword: "how to plan a family trip to Tirumala",
    secondaryKeywords: [
      "Tirumala trip with elders and kids",
      "family pilgrimage checklist Tirumala",
      "family stay planning Tirumala",
    ],
    supportingKeywords: [
      "multi generation trip Tirumala",
      "Tirumala queue meeting point tips",
      "packing for kids Tirumala",
    ],
    searchIntent: "Informational",
    targetAudience: "Families travelling with senior citizens and children seeking a calm itinerary.",
    relatedQuestions: [
      "How can families avoid rushed schedules during a Tirumala visit?",
      "Can families stay together in one room at Sapthagiri Rest House?",
    ],
    semanticEntities: ["Family Pilgrimage", "Senior Citizens", "Group Room", "Multi Bed Room"],
    internalLinkTargets: ["/tirumala-group-accommodation", "/rooms", "/contact"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/things-to-know-before-visiting-tirumala-temple": {
    path: "/blog/things-to-know-before-visiting-tirumala-temple",
    title: "Things to Know Before Visiting Tirumala Temple",
    silo: "Editorial",
    primaryKeyword: "things to know before visiting Tirumala temple",
    secondaryKeywords: [
      "Tirumala temple dress code",
      "Tirumala restricted items",
      "Tirumala ID proof rules",
    ],
    supportingKeywords: [
      "Tirumala laddu prasadam counters",
      "official TTD guidelines",
      "first time visitor Tirumala tips",
    ],
    searchIntent: "Informational",
    targetAudience: "First-time visitors checking attire, ID, electronics, and prasadam guidelines.",
    relatedQuestions: [
      "What attire is recommended for Tirumala Temple darshan?",
      "Can I carry mobile phones into the temple queue complex?",
    ],
    semanticEntities: [
      "Sri Venkateswara Swamy Temple",
      "TTD Dress Code",
      "Tirupati Laddu Prasadam",
      "Queue Complex",
    ],
    internalLinkTargets: ["/rooms", "/blog/complete-tirumala-darshan-guide", "/stay-in-balaji-nagar-tirumala"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/places-to-visit-around-tirumala": {
    path: "/blog/places-to-visit-around-tirumala",
    title: "Places to Visit Around Tirumala",
    silo: "Editorial",
    primaryKeyword: "places to visit around Tirumala",
    secondaryKeywords: [
      "Tirumala sightseeing places",
      "nearby temples in Tirumala hills",
      "Akasa Ganga and Papavinasam",
    ],
    supportingKeywords: [
      "Swami Pushkarini",
      "Sri Varahaswami Temple",
      "Silathoranam rock arch",
      "Japali Theertham",
    ],
    searchIntent: "Informational",
    targetAudience: "Pilgrims adding peaceful local hill shrines and scenic spots around darshan.",
    relatedQuestions: [
      "Which nearby places in Tirumala are easiest for families to visit?",
      "How can visitors travel to Akasa Ganga and Papavinasam?",
    ],
    semanticEntities: [
      "Swami Pushkarini",
      "Sri Varahaswami Temple",
      "Akasa Ganga",
      "Papavinasam Theertham",
      "Silathoranam",
      "Japali Theertham",
    ],
    internalLinkTargets: ["/blog/complete-guide-to-visiting-tirumala", "/rooms", "/stay-in-balaji-nagar-tirumala"],
    metricsValidationNote: VALIDATION_NOTE,
  },

  "/blog/complete-tirumala-darshan-guide": {
    path: "/blog/complete-tirumala-darshan-guide",
    title: "A Complete Tirumala Darshan Guide",
    silo: "Editorial",
    primaryKeyword: "Tirumala darshan guide",
    secondaryKeywords: [
      "Sarva Darshan and Special Entry Darshan",
      "Tirumala darshan preparation tips",
      "Divya Darshan overview",
    ],
    supportingKeywords: [
      "TTD official darshan booking",
      "Slotted Sarva Darshan tokens",
      "resting after Tirumala darshan",
    ],
    searchIntent: "Informational",
    targetAudience: "Pilgrims understanding darshan pathways and planning rest before and after queues.",
    relatedQuestions: [
      "What documents are needed for Tirumala darshan?",
      "When should I enquire about accommodation for my darshan date?",
    ],
    semanticEntities: [
      "Sarva Darshan",
      "Slotted Sarva Darshan",
      "Special Entry Darshan",
      "Divya Darshan",
      "TTD",
    ],
    internalLinkTargets: ["/rooms", "/contact", "/blog/things-to-know-before-visiting-tirumala-temple"],
    metricsValidationNote: VALIDATION_NOTE,
  },
};

export const indexableSeoProfiles: PageSeoProfile[] = Object.values(keywordMap);

export function getPageSeoProfile(path: string): PageSeoProfile | undefined {
  return keywordMap[path];
}

export function getPageKeywords(path: string): string[] {
  const profile = keywordMap[path];
  if (!profile) return [];
  return [
    profile.primaryKeyword,
    ...profile.secondaryKeywords,
    ...profile.supportingKeywords.slice(0, 3),
  ];
}
