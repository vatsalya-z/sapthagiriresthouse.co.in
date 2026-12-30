import type { BlogPost, BlogSidebarCategory, BlogTabCategory } from "@/types";

export const blogTabCategories: BlogTabCategory[] = [
  "All Articles",
  "Travel Guide",
  "Temple Information",
  "Accommodation",
  "Travel Tips",
];

export const blogSidebarCategories: {
  label: BlogSidebarCategory;
  iconName: "book" | "landmark" | "bed" | "map-pin" | "info";
}[] = [
  { label: "Tirumala Travel Guide", iconName: "book" },
  { label: "Temple Information", iconName: "landmark" },
  { label: "Accommodation Guide", iconName: "bed" },
  { label: "Local Attractions", iconName: "map-pin" },
  { label: "Travel Tips", iconName: "info" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "complete-guide-to-visiting-tirumala",
    title: "Complete Guide to Visiting Tirumala",
    excerpt:
      "A detailed guide for pilgrims, including travel options, darshan information, accommodation tips and important things to know before your visit.",
    badgeLabel: "Travel Guide",
    badgeTone: "dark",
    tabCategory: "Travel Guide",
    sidebarCategories: ["Tirumala Travel Guide", "Temple Information", "Travel Tips"],
    publishedDate: "Dec 20, 2026",
    publishedISO: "2026-12-20",
    updatedDate: "Dec 20, 2026",
    updatedISO: "2026-12-20",
    readTime: "8 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/blog/complete-guide-tirumala-hd.jpg",
    imageAlt:
      "Golden sunrise glowing behind Sri Venkateswara Swamy Temple gopuram and the Tirumala hills.",
    featured: true,
    popular: true,
    sections: [
      {
        id: "reaching-tirumala",
        heading: "How to Reach Tirumala",
        paragraphs: [
          "Most pilgrims begin their journey from Tirupati, which is well connected by rail, road, and air. From Tirupati town, APSRTC buses operate frequently along the scenic ghat roads up to Tirumala hill.",
          "Devotees who prefer walking can use the traditional stone footpaths — Alipiri Mettu or Srivari Mettu — which offer dedicated pilgrim facilities, drinking water points, and resting shelters along the climb.",
        ],
        bullets: [
          "By Air: Tirupati International Airport (Renigunta) connects major Indian cities.",
          "By Train: Tirupati Main Railway Station is the primary railhead for visiting pilgrims.",
          "By Road: Frequent state buses and taxis travel up the uphill ghat road to Tirumala.",
        ],
      },
      {
        id: "planning-darshan",
        heading: "Planning Your Darshan",
        paragraphs: [
          "Darshan slots and ticketing procedures are managed exclusively by Tirumala Tirupati Devasthanams (TTD). Schedules, quotas, and reporting rules change periodically, so always verify current slots and requirements on the official TTD portal before travelling.",
          "Carry the exact original government-issued photo ID used during your booking, and arrive at your designated reporting point with sufficient buffer time.",
        ],
      },
      {
        id: "choosing-accommodation",
        heading: "Staying Comfortably in Tirumala",
        paragraphs: [
          "Booking your stay ahead of peak festival weekends and school holidays helps reduce stress after travelling uphill. Rest houses and guest houses located in established residential areas like Balaji Nagar provide a calm base to rest and freshen up before and after darshan.",
          "At Sapthagiri Rest House in Balaji Nagar, Tirumala, standard check-in is 2:00 PM and check-out is 11:00 AM. Message us ahead of your travel date to check room availability for individuals, families, or pilgrim groups.",
        ],
      },
      {
        id: "packing-checklist",
        heading: "Essential Packing & Conduct Tips",
        paragraphs: [
          "Keep luggage light and practical, especially if you plan to walk up the footpath or move through queue complexes.",
        ],
        bullets: [
          "Traditional Indian attire is recommended inside the temple premises.",
          "Pack a light shawl or jacket for cool early mornings and evenings on the hills.",
          "Leave prohibited electronics safely at your accommodation or designated deposit counters.",
          "Carry a reusable water bottle and any regular personal medication.",
        ],
      },
    ],
    faqs: [
      {
        id: "cg-faq-1",
        question: "What is the easiest way to reach Tirumala from Tirupati?",
        answer:
          "Frequent APSRTC buses and taxis travel up the uphill ghat road from Tirupati Town and Tirupati Main Railway Station to Tirumala. Pilgrims who prefer walking may use the Alipiri Mettu or Srivari Mettu stone footpaths.",
      },
      {
        id: "cg-faq-2",
        question: "Where should I verify current Tirumala darshan slots?",
        answer:
          "Always verify live darshan schedules, ticket quotas, and reporting rules directly on the official Tirumala Tirupati Devasthanams (TTD) website before planning your travel.",
      },
      {
        id: "cg-faq-3",
        question: "What are Sapthagiri Rest House check-in and check-out timings?",
        answer:
          "Standard check-in is 2:00 PM and check-out is 11:00 AM at Balaji Nagar, Tirumala (517504). Message us on WhatsApp ahead of arrival for room availability.",
      },
    ],
  },
  {
    slug: "best-time-to-visit-tirumala",
    title: "Best Time to Visit Tirumala",
    excerpt:
      "Know the ideal season, weather and crowd details to plan a comfortable and peaceful visit.",
    badgeLabel: "Travel Tips",
    tabCategory: "Travel Tips",
    sidebarCategories: ["Travel Tips", "Tirumala Travel Guide"],
    publishedDate: "Dec 18, 2026",
    publishedISO: "2026-12-18",
    updatedDate: "Dec 18, 2026",
    updatedISO: "2026-12-18",
    readTime: "5 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/blog/best-time-tirumala-hd.jpg",
    imageAlt:
      "Scenic winding ghat road curving through lush green hills of Tirumala.",
    popular: true,
    sections: [
      {
        id: "winter-months",
        heading: "October to February: Pleasant Hill Weather",
        paragraphs: [
          "Winter brings cool breezes and comfortable daytime temperatures across the Tirumala hills, making it one of the most popular windows for family trips and senior citizens.",
          "Early morning hours can feel crisp, so carrying a light sweater or shawl is helpful during morning darshan queues.",
        ],
      },
      {
        id: "summer-months",
        heading: "March to June: School Holidays & Warmer Afternoons",
        paragraphs: [
          "Even though Tirumala sits at a higher elevation than Tirupati, summer afternoons can be warm. School vacation periods also draw higher family footfall.",
          "Plan outdoor sightseeing for early morning or late afternoon, stay hydrated, and reserve accommodation in advance.",
        ],
      },
      {
        id: "monsoon-season",
        heading: "July to September: Lush Greenery & Quieter Weekdays",
        paragraphs: [
          "Monsoon showers turn the forested Seshachalam hills vibrant green. Rain gear and slip-resistant footwear are useful when moving between bus stands, accommodation, and queue entrances.",
        ],
      },
      {
        id: "weekdays-vs-festivals",
        heading: "Weekdays vs. Major Festivals",
        paragraphs: [
          "Mid-week days outside major holidays generally feel calmer than weekends and festival seasons such as Brahmotsavam or Vaikunta Ekadasi. Always confirm your darshan schedule and room availability before finalizing travel.",
        ],
      },
    ],
    faqs: [
      {
        id: "bt-faq-1",
        question: "Which months offer the most comfortable weather in Tirumala?",
        answer:
          "October to February typically brings cooler hill breezes and comfortable daytime weather, making it well suited for families, elders, and footpath climbers.",
      },
      {
        id: "bt-faq-2",
        question: "Are weekdays generally calmer than weekends?",
        answer:
          "Yes. Outside major festivals and school holiday windows, mid-week visits usually experience lighter pilgrim footfall than weekends.",
      },
    ],
  },
  {
    slug: "how-to-choose-comfortable-accommodation-in-tirumala",
    title: "How to Choose Comfortable Accommodation in Tirumala",
    excerpt:
      "Useful tips to find clean, convenient and suitable stay options during your pilgrimage.",
    badgeLabel: "Accommodation",
    tabCategory: "Accommodation",
    sidebarCategories: ["Accommodation Guide", "Travel Tips"],
    publishedDate: "Dec 16, 2026",
    publishedISO: "2026-12-16",
    updatedDate: "Dec 16, 2026",
    updatedISO: "2026-12-16",
    readTime: "6 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/rooms/double-bed-room.jpg",
    imageAlt:
      "Clean Double Bed Room interior with white linens, wooden bed, and armchairs at Sapthagiri Rest House.",
    popular: true,
    sections: [
      {
        id: "match-room-to-group",
        heading: "Match the Room Layout to Your Group Size",
        paragraphs: [
          "Before confirming a room, think about how many adults, elders, and children are travelling together. Choosing a layout with comfortable bed spacing and a seating corner keeps luggage organized and mornings calm.",
        ],
        bullets: [
          "Individuals or couples: Double Bed Room with quiet seating space.",
          "Families with kids: Multi Bed Room with two double beds.",
          "Larger pilgrim groups: Group Room with generous floor space and table seating.",
        ],
      },
      {
        id: "check-timings-and-location",
        heading: "Confirm Check-in Timings & Locality",
        paragraphs: [
          "Compare your train or bus arrival against standard check-in and check-out hours so you are not waiting outdoors with heavy bags. At Sapthagiri Rest House in Balaji Nagar, Tirumala, check-in is 2:00 PM and check-out is 11:00 AM.",
        ],
      },
      {
        id: "prioritize-cleanliness",
        heading: "Look for Real Photos & Verified Guest Feedback",
        paragraphs: [
          "Real property photographs of bedrooms, bathrooms, and entrances help set accurate expectations before arrival. Reviewing recent Google Business Profile ratings also provides grounded insight into guest satisfaction.",
        ],
      },
      {
        id: "confirm-details-directly",
        heading: "Confirm Tariff & Facilities Directly",
        paragraphs: [
          "Always verify exact occupancy limits, tariff, available amenities, and cancellation terms directly with the property before making payment or arriving on the hill.",
        ],
      },
    ],
    faqs: [
      {
        id: "acc-faq-1",
        question: "What room layouts are offered at Sapthagiri Rest House?",
        answer:
          "Sapthagiri Rest House offers Double Bed Rooms, Multi Bed Rooms with two double beds, and spacious Group Rooms suited for families and visiting pilgrim groups.",
      },
      {
        id: "acc-faq-2",
        question: "Why should I check the 517504 postal code when booking in Balaji Nagar?",
        answer:
          "Confirming Tirumala, Andhra Pradesh 517504 ensures your stay and navigation pin are set in Tirumala rather than similarly named localities in downhill Tirupati.",
      },
    ],
  },
  {
    slug: "how-to-plan-a-family-trip-to-tirumala",
    title: "How to Plan a Family Trip to Tirumala",
    excerpt:
      "A complete guide for families covering travel, stay, darshan and helpful tips for a smooth trip.",
    badgeLabel: "Family Travel",
    tabCategory: "Travel Guide",
    sidebarCategories: ["Tirumala Travel Guide", "Accommodation Guide", "Travel Tips"],
    publishedDate: "Dec 12, 2026",
    publishedISO: "2026-12-12",
    updatedDate: "Dec 12, 2026",
    updatedISO: "2026-12-12",
    readTime: "7 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/blog/family-trip-tirumala.jpg",
    imageAlt:
      "Family walking peacefully at sunrise toward the illuminated temples of Tirumala.",
    sections: [
      {
        id: "book-early-for-families",
        heading: "Plan Dates Around Elders and Children",
        paragraphs: [
          "When travelling with multiple generations, build buffer hours between arrival, rest, darshan, and departure. Avoiding rushed overnight turnarounds makes the spiritual experience far more peaceful for everyone.",
        ],
      },
      {
        id: "choose-family-rooms",
        heading: "Choose Practical Multi-Bed Accommodation",
        paragraphs: [
          "Staying together in multi-bed or group accommodation makes coordinating morning routines, meals, and traditional attire simpler. Contact Sapthagiri Rest House to check room options suited for your family size.",
        ],
      },
      {
        id: "pack-smart",
        heading: "Pack Light & Keep Documents Handy",
        paragraphs: [
          "Keep original ID proofs, booking confirmations, and basic essentials in a single small pouch that stays accessible throughout travel.",
        ],
        bullets: [
          "Extra pair of comfortable clothes for children.",
          "Reusable water bottles and light dry snacks for waiting periods.",
          "Essential medicines and prescriptions for elders.",
          "A light bag for footwear and personal items before entering queue complexes.",
        ],
      },
      {
        id: "keep-meeting-points-clear",
        heading: "Set Simple Meeting Points",
        paragraphs: [
          "Because mobile phones are deposited prior to entering main temple queues, agree in advance on a clear landmark outside where family members will regroup after darshan.",
        ],
      },
    ],
    faqs: [
      {
        id: "fam-faq-1",
        question: "How can families avoid rushed schedules during a Tirumala visit?",
        answer:
          "Leave buffer hours between uphill arrival, check-in, darshan reporting, and departure, especially when travelling with senior citizens or young children.",
      },
      {
        id: "fam-faq-2",
        question: "Can families stay together in one room at Sapthagiri Rest House?",
        answer:
          "Multi Bed Rooms and Group Rooms are designed with families and travelling groups in mind. Share your exact group size on WhatsApp to confirm current occupancy options.",
      },
    ],
  },
  {
    slug: "things-to-know-before-visiting-tirumala-temple",
    title: "Things to Know Before Visiting Tirumala Temple",
    excerpt:
      "Important guidelines, dress code, darshan options and essential information for first-time visitors.",
    badgeLabel: "Temple Information",
    tabCategory: "Temple Information",
    sidebarCategories: ["Temple Information", "Tirumala Travel Guide"],
    publishedDate: "Dec 10, 2026",
    publishedISO: "2026-12-10",
    updatedDate: "Dec 10, 2026",
    updatedISO: "2026-12-10",
    readTime: "6 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/tirumala/tirumala-temple-night.jpg",
    imageAlt:
      "Illuminated white gopuram and golden Ananda Nilayam dome of Sri Venkateswara Swamy Temple at night.",
    sections: [
      {
        id: "dress-code",
        heading: "Traditional Dress Code Guidelines",
        paragraphs: [
          "Traditional Indian attire is strongly encouraged and required for several darshan and seva categories at Tirumala Temple.",
        ],
        bullets: [
          "Men: Dhoti with upper cloth, or kurta-pyjama.",
          "Women: Saree, half-saree, or churidar with dupatta.",
          "Verify any specific seva dress requirements on official TTD guidelines prior to arrival.",
        ],
      },
      {
        id: "id-proofs-and-items",
        heading: "ID Proofs & Restricted Items",
        paragraphs: [
          "Carry the original photo ID linked to your booking. Mobile phones, cameras, smartwatches, and large backpacks are not allowed inside the sanctum queue complexes — store them safely at your accommodation before setting out.",
        ],
      },
      {
        id: "darshan-and-prasadam",
        heading: "Darshan Reporting & Laddu Prasadam",
        paragraphs: [
          "Report at your designated entrance ahead of the slot printed on your ticket. After darshan, follow directional signboards toward the official prasadam counters to collect laddu offerings.",
        ],
      },
      {
        id: "official-sources-only",
        heading: "Rely Only on Official Information",
        paragraphs: [
          "Because darshan schedules, seva timings, and ticket releases are updated officially by TTD, always cross-check live announcements on the official TTD website rather than informal rumours.",
        ],
      },
    ],
    faqs: [
      {
        id: "ttk-faq-1",
        question: "What attire is recommended for Tirumala Temple darshan?",
        answer:
          "Traditional Indian attire — dhoti with upper cloth or kurta-pyjama for men, and saree, half-saree, or churidar with dupatta for women — is recommended and required for select darshan categories.",
      },
      {
        id: "ttk-faq-2",
        question: "Can I carry mobile phones into the temple queue complex?",
        answer:
          "No. Mobile phones, cameras, smartwatches, and large backpacks are restricted inside sanctum queue complexes, so leave them safely at your accommodation or official deposit counters.",
      },
    ],
  },
  {
    slug: "places-to-visit-around-tirumala",
    title: "Places to Visit Around Tirumala",
    excerpt:
      "Explore nearby attractions and spiritual places you can visit along with Tirumala.",
    badgeLabel: "Local Attractions",
    tabCategory: "Travel Guide",
    sidebarCategories: ["Local Attractions", "Tirumala Travel Guide"],
    publishedDate: "Dec 8, 2026",
    publishedISO: "2026-12-08",
    updatedDate: "Dec 8, 2026",
    updatedISO: "2026-12-08",
    readTime: "5 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/tirumala/tirumala-temple-day.jpg",
    imageAlt:
      "Sri Venkateswara Swamy Temple gopuram framed by lush green Seshachalam hills in Tirumala.",
    sections: [
      {
        id: "swami-pushkarini",
        heading: "Sri Varahaswami Temple & Swami Pushkarini",
        paragraphs: [
          "Situated adjacent to the main temple complex, the sacred Swami Pushkarini tank and Sri Bhu Varahaswami Temple are traditionally visited by pilgrims before proceeding for main darshan.",
        ],
      },
      {
        id: "akasa-ganga-papavinasam",
        heading: "Akasa Ganga & Papavinasam Theertham",
        paragraphs: [
          "Set amid peaceful forested ridges of Tirumala, these natural hill springs offer calm morning scenery. Local state buses and shared transport connect them from the central bus stand.",
        ],
      },
      {
        id: "silathoranam",
        heading: "Silathoranam Natural Rock Arch",
        paragraphs: [
          "Silathoranam is a rare natural geological rock arch surrounded by landscaped gardens on the hills — an easy, peaceful stop especially for families travelling with children.",
        ],
      },
      {
        id: "japali-theertham",
        heading: "Japali Theertham & Nearby Shrines",
        paragraphs: [
          "Surrounded by forest paths, Japali Theertham is dedicated to Lord Hanuman. Wear comfortable walking footwear and carry water if you plan to visit multiple hill shrines in one afternoon.",
        ],
      },
    ],
    faqs: [
      {
        id: "pl-faq-1",
        question: "Which nearby places in Tirumala are easiest for families to visit?",
        answer:
          "Swami Pushkarini, Sri Varahaswami Temple, and the landscaped Silathoranam natural rock arch are straightforward stops suitable for families.",
      },
      {
        id: "pl-faq-2",
        question: "How can visitors travel to Akasa Ganga and Papavinasam?",
        answer:
          "Local state buses and shared transport operate from central Tirumala toward hill springs such as Akasa Ganga and Papavinasam.",
      },
    ],
  },
  {
    slug: "complete-tirumala-darshan-guide",
    title: "A Complete Tirumala Darshan Guide",
    excerpt:
      "Step-by-step details on darshan types, timings, online booking and useful tips for a hassle-free experience.",
    badgeLabel: "Travel Guide",
    tabCategory: "Temple Information",
    sidebarCategories: ["Tirumala Travel Guide", "Temple Information"],
    publishedDate: "Dec 5, 2026",
    publishedISO: "2026-12-05",
    updatedDate: "Dec 5, 2026",
    updatedISO: "2026-12-05",
    readTime: "8 min read",
    author: "Sapthagiri Rest House Editorial Desk",
    image: "/images/blog/tirumala-darshan-guide.jpg",
    imageAlt:
      "Golden sunrise glowing over the layered misty green hills of Tirumala.",
    sections: [
      {
        id: "overview-of-darshan-options",
        heading: "Understanding Darshan Categories",
        paragraphs: [
          "Tirumala offers multiple official darshan pathways managed by TTD, including Sarva Darshan (free queue), Slotted Sarva Darshan tokens, Special Entry Darshan, and footpath-linked Divya Darshan options as announced by the temple trust.",
          "Always confirm current eligibility, quota release dates, and reporting rules directly on the official TTD website before booking your journey.",
        ],
      },
      {
        id: "preparing-for-queue",
        heading: "Preparing for the Queue Experience",
        paragraphs: [
          "Waiting times vary depending on the day of the week, festival calendar, and crowd volume. Eat a light meal beforehand, dress comfortably in traditional attire, and leave bulky luggage securely at your rest house.",
        ],
      },
      {
        id: "rest-after-darshan",
        heading: "Rest Peacefully After Darshan",
        paragraphs: [
          "After completing darshan and collecting prasadam, having a calm, tidy room waiting in Balaji Nagar lets your family unwind before travelling back down the ghat road to Tirupati.",
        ],
      },
      {
        id: "booking-stay-enquiry",
        heading: "Enquire About Stay Dates Early",
        paragraphs: [
          "Once your darshan date is confirmed, reach out to Sapthagiri Rest House via WhatsApp with your preferred check-in date, check-out date, and group size to check current room availability.",
        ],
      },
    ],
    faqs: [
      {
        id: "dg-faq-1",
        question: "What documents are needed for Tirumala darshan?",
        answer:
          "Carry the exact original government-issued photo ID used when booking your darshan ticket or token, along with your printed or digital slot confirmation.",
      },
      {
        id: "dg-faq-2",
        question: "When should I enquire about accommodation for my darshan date?",
        answer:
          "Reach out to Sapthagiri Rest House via WhatsApp as soon as your darshan date is confirmed, especially for weekends, school holidays, and festival periods.",
      },
    ],
  },
];

export const featuredBlogPost =
  blogPosts.find((p) => p.featured) ?? blogPosts[0];

export const gridBlogPosts = blogPosts.filter(
  (p) => p.slug !== featuredBlogPost.slug
);

export const popularBlogPosts = blogPosts.filter((p) => p.popular).slice(0, 3);

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedBlogPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = blogPosts.find((p) => p.slug === currentSlug);
  const others = blogPosts.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const scored = others.map((post, idx) => {
    let score = 0;
    if (post.tabCategory === current.tabCategory) score += 2;
    for (const cat of post.sidebarCategories) {
      if (current.sidebarCategories.includes(cat)) score += 1;
    }
    return { post, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  return scored.slice(0, limit).map((item) => item.post);
}
