export const churchKnowledgeBase = {
  church: {
    name: "Mountain of Solution Faith and Miracle Centre",
    alternateName: "City of Refuge Headquarters",
    established: "2018",
    firstService: "February 7, 2018",
    location: "Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja, Nigeria",
    phone: "+234-808-457-0486",
    email: "mosmiraclecenter@gmail.com",
    website: "https://mountainofsolution.org",
  },

  founders: {
    name: "Prophets Adenuga Twins",
    title: "Founders & General Overseers",
    background: "Initially career teachers who received divine calling between 2009-2018",
    relocation: "Moved from Lagos to Abuja on June 13, 2011, following God's instructions",
    ministry_start: "Led to the mountain location on January 15, 2018, accepted it on January 28, 2018",
    sanctification: "Conducted 7-day sanctification process for the mountain",
    revelation: "Received the name 'Mountain of Solution' and later 'Faith and Miracle Centre' from God",
  },

  services: {
    sunday: {
      name: "Sunday Worship Service",
      time: "9:00 AM - 12:00 PM",
      description: "Weekly worship service with powerful preaching and divine encounters",
    },
    monday: {
      name: "Monday Double Anointing",
      time: "3:50 PM - 5:00 PM",
      description: "Special online service with Prophets Adenuga Twins for double anointing and breakthrough",
    },
    wednesday: {
      name: "Wednesday Deliverance Service",
      time: "9:00 AM - 12:00 PM",
      description: "Deliverance and testimony service for spiritual breakthrough",
    },
    friday: {
      name: "Friday Prophetic Service",
      time: "9:00 AM - 12:30 PM",
      description: "Prophetic and counselling service for divine guidance",
    },
    monthly: {
      name: "Monthly Thanksgiving Service",
      time: "First Wednesday of every month",
      description: "Special thanksgiving service based on Psalm 65:1-5",
    },
    yearly: {
      name: "Yearly Gathering of Praise and Thanksgiving",
      time: "Last Saturday of March",
      description: "Annual celebration based on Psalm 65:11",
    },
  },

  doctrines: {
    foundation: "Based on Psalms 89, 65, and 33 as revealed by the Holy Spirit",
    mission: "To win souls for Christ, ensure their spiritual growth, and actively engage in the service of humanity",
    vision: "To build one of the largest and most spiritually vibrant churches in the world",
    covenant: "God's covenant with the ministry similar to His covenant with David (Psalm 89)",
    core_values: ["Faith", "Prayer", "Prophecy", "Divine Healing", "Deliverance", "Community Service"],
    beliefs: [
      "The Bible as the infallible Word of God",
      "Salvation through Jesus Christ",
      "The power of prayer and fasting",
      "Divine healing and miracles",
      "The gifts of the Holy Spirit",
      "Prophetic ministry",
      "Deliverance from spiritual bondage",
    ],
  },

  objectives: [
    "Feeding God's people with sound biblical teachings",
    "Organizing conferences, crusades, and seminars",
    "Raising spirit-filled Christians",
    "Training and ordaining ministers of the Gospel",
    "Establishing worship centers globally",
    "Promoting unity and love among members and society",
    "Engaging in mass soul-winning outreach programs",
    "Ministering to the material needs of members and the less privileged",
  ],

  directions: {
    by_car:
      "Drive to Gwarimpa Bus-Stop, then look for Dawaki Hill-Side Estate opposite the bus stop. The church is at Plot A50L.",
    by_public_transport: "Take a bus to Gwarimpa Bus-Stop, then cross to Dawaki Hill-Side Estate. Ask for Plot A50L.",
    landmarks: "Opposite Gwarimpa Bus-Stop, near Dawaki Hill-Side Estate",
    google_maps:
      "https://maps.google.com/?q=Plot+A50L+Dawaki+Hill-Side+Estate+Opposite+Gwarimpa+Bus-Stop+Abuja+Nigeria",
  },

  faqs: [
    {
      question: "What time do services start?",
      answer:
        "Sunday services start at 9:00 AM, Wednesday services at 9:00 AM, Friday services at 9:00 AM, and Monday evening services at 3:50 PM.",
    },
    {
      question: "Do I need to dress formally?",
      answer: "We encourage modest and respectful dressing. Come as you are, but dress appropriately for worship.",
    },
    {
      question: "Is there parking available?",
      answer: "Yes, there is parking available at the church premises.",
    },
    {
      question: "Can I bring my children?",
      answer: "We welcome families and have programs for children of all ages.",
    },
    {
      question: "How can I become a member?",
      answer:
        "You can speak with any of our pastors after service or contact us directly. We'll guide you through the membership process.",
    },
    {
      question: "Do you have online services?",
      answer: "Yes, we have livestream services. Check our website for livestream links and schedules.",
    },
    {
      question: "How can I give or tithe?",
      answer: "You can give during services or use our online giving platform on the website.",
    },
    {
      question: "Do you have prayer requests?",
      answer: "Yes, you can submit prayer requests through our website or speak with our prayer team.",
    },
  ],
}

export function searchKnowledgeBase(query: string): string {
  const lowerQuery = query.toLowerCase()

  // More specific keyword matching with multiple variations
  const keywords = {
    founders: ["founder", "pastor", "adenuga", "twins", "prophet", "general overseer", "leader"],
    services: ["service", "time", "schedule", "when", "what time", "hours", "worship"],
    location: ["location", "address", "direction", "where", "how to get", "find", "map"],
    doctrines: ["doctrine", "belief", "principle", "teach", "faith", "what do you believe", "theology"],
    contact: ["contact", "phone", "email", "call", "reach", "number"],
    about: ["about", "history", "established", "founded", "started", "beginning"],
    membership: ["member", "join", "become", "how to join"],
    children: ["child", "kids", "family", "bring children"],
    parking: ["park", "parking", "car"],
    dress: ["dress", "wear", "clothing", "attire"],
    giving: ["give", "tithe", "offering", "donate", "money"],
    prayer: ["pray", "prayer", "request"],
    online: ["online", "livestream", "virtual", "internet"],
  }

  // Check each category
  for (const [category, words] of Object.entries(keywords)) {
    if (words.some((word) => lowerQuery.includes(word))) {
      switch (category) {
        case "founders":
          return `Our church was founded by the Prophets Adenuga Twins, who are the General Overseers. They were initially career teachers who received a divine calling between 2009-2018. Following God's instructions, they relocated from Lagos to Abuja on June 13, 2011. The ministry officially started on February 7, 2018, after a 7-day sanctification process of the mountain location. They received the name 'Mountain of Solution' and later 'Faith and Miracle Centre' directly from God.`

        case "services":
          return `Our service times are:
• Sunday Worship: 9:00 AM - 12:00 PM
• Monday Double Anointing: 3:50 PM - 5:00 PM (Online with Prophets Adenuga Twins)
• Wednesday Deliverance: 9:00 AM - 12:00 PM
• Friday Prophetic: 9:00 AM - 12:30 PM
• Monthly Thanksgiving: First Wednesday of every month
• Yearly Celebration: Last Saturday of March`

        case "location":
          return `We are located at Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja, Nigeria. 

By car: Drive to Gwarimpa Bus-Stop, then look for Dawaki Hill-Side Estate opposite the bus stop.
By public transport: Take a bus to Gwarimpa Bus-Stop, then cross to Dawaki Hill-Side Estate.

Google Maps: https://maps.google.com/?q=Plot+A50L+Dawaki+Hill-Side+Estate+Opposite+Gwarimpa+Bus-Stop+Abuja+Nigeria`

        case "doctrines":
          return `Our ministry is founded on Psalms 89, 65, and 33 as revealed by the Holy Spirit. We believe in:
• The Bible as the infallible Word of God
• Salvation through Jesus Christ
• The power of prayer and fasting
• Divine healing and miracles
• The gifts of the Holy Spirit
• Prophetic ministry and deliverance

Our mission is to win souls for Christ, ensure their spiritual growth, and actively engage in the service of humanity. Our vision is to build one of the largest and most spiritually vibrant churches in the world.`

        case "contact":
          return `You can contact us:
📞 Phone: +234-808-457-0486
📧 Email: mosmiraclecenter@gmail.com
🌐 Website: https://mountainofsolution.org
📍 Address: Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja, Nigeria`

        case "about":
          return `Mountain of Solution Faith and Miracle Centre (also known as City of Refuge Headquarters) was established in 2018 by the Prophets Adenuga Twins. The first service was held on February 7, 2018. The church is built on divine revelation and God's covenant, similar to His covenant with David (Psalm 89). We are committed to winning souls, spiritual growth, and serving humanity.`

        case "membership":
          return `We welcome new members! To become a member, you can speak with any of our pastors after service or contact us directly at +234-808-457-0486. We'll guide you through the membership process and help you get connected with our church family.`

        case "children":
          return `Yes, we welcome families and have programs for children of all ages. We believe in ministering to the whole family and have dedicated children's programs during our services.`

        case "parking":
          return `Yes, there is parking available at the church premises. You can park safely when you visit us for services.`

        case "dress":
          return `We encourage modest and respectful dressing for worship. Come as you are, but please dress appropriately for the house of God. We want everyone to feel comfortable while maintaining reverence.`

        case "giving":
          return `You can give your tithes and offerings during our services, or use our online giving platform available on our website. Your generous giving helps support the ministry and our community outreach programs.`

        case "prayer":
          return `Yes, we have a dedicated prayer team and welcome prayer requests. You can submit prayer requests through our website, speak with our prayer team, or contact us directly. We believe in the power of prayer and are here to pray with you.`

        case "online":
          return `Yes, we have livestream services available online. Our Monday Double Anointing service (3:50 PM - 5:00 PM) is specifically designed as an online service with the Prophets Adenuga Twins. Check our website for livestream links and schedules.`
      }
    }
  }

  // If no specific match, return empty string to let AI handle it
  return ""
}
