import type { Locale } from "@/types/i18n";

export interface TranslationDictionary {
  nav: {
    home: string;
    history: string;
    events: string;
    media: string;
    visit: string;
    official: string;
    viewSchedule: string;
    planVisit: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  live: {
    badge: string;
    headline: string;
    watchLive: string;
    dismiss: string;
  };
  offline: {
    status: string;
  };
  common: {
    shareWhatsApp: string;
    watchPerformance: string;
    watchOnYouTube: string;
    visitChannel: string;
    close: string;
    views: string;
    sampleTag: string;
    learnMore: string;
    skipToContent: string;
  };
  home: {
    heroBadge: string;
    heroSubtitle: string;
    ctaWatch: string;
    ctaVisit: string;
    ctaShare: string;
    highlights: {
      urs: string;
      music: string;
      sports: string;
      langar: string;
    };
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsDesc: string;
    pillars: {
      ursTitle: string;
      ursBody: string;
      ursCta: string;
      musicTitle: string;
      musicBody: string;
      musicCta: string;
      sportsTitle: string;
      sportsBody: string;
      sportsCta: string;
    };
    trendingEyebrow: string;
    trendingTitle: string;
    browseAllVideos: string;
    artistsEyebrow: string;
    artistsTitle: string;
    artistsDesc: string;
    seeFullLineup: string;
    historyTeaserEyebrow: string;
    historyTeaserTitle: string;
    historyTeaserBody: string;
    readFullHistory: string;
    custodianTeaserEyebrow: string;
    meetCustodian: string;
  };
  history: {
    eyebrow: string;
    title: string;
    description: string;
    atAGlance: string;
    quote: string;
    timelineEyebrow: string;
    timelineTitle: string;
    timelineDesc: string;
    custodianEyebrow: string;
    custodianTitle: string;
    custodianDesc: string;
    lineageLabel: string;
    welcomeMessageLabel: string;
    seeScheduleCta: string;
  };
  events: {
    eyebrow: string;
    title: string;
    description: string;
    shareDaySchedule: string;
    ursHeading: string;
    musicHeading: string;
    sportsHeading: string;
    artistsEyebrow: string;
    artistsTitle: string;
    artistsDesc: string;
    filterSelectedDay: string;
    filterAllNights: string;
    gharanaLabel: string;
    stageTimeLabel: string;
    shareArtist: string;
    scheduleDisclaimer: string;
  };
  media: {
    eyebrow: string;
    title: string;
    description: string;
    tabPopular: string;
    tabLatest: string;
    tabMehfil: string;
    sampleNotice: string;
    subscribeTitle: string;
    subscribeDesc: string;
    subscribeButton: string;
    postersEyebrow: string;
    postersTitle: string;
    postersDesc: string;
    filterAll: string;
    filterPosters: string;
    filterWallpapers: string;
    previewPoster: string;
    downloadHd: string;
    sharePoster: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    description: string;
    groundMapEyebrow: string;
    groundMapTitle: string;
    groundMapDesc: string;
    groundMapLegend: string;
    zoneTimings: string;
    zoneFacilities: string;
    tapPinHint: string;
    googleMapEyebrow: string;
    googleMapTitle: string;
    coordinatesLabel: string;
    getDirections: string;
    openGoogleMaps: string;
    shareLocationWhatsApp: string;
    routesEyebrow: string;
    routesTitle: string;
    routesDesc: string;
    fromLabel: string;
    routesNote: string;
    facilitiesEyebrow: string;
    facilitiesTitle: string;
    emergencyEyebrow: string;
    emergencyTitle: string;
    emergencyDesc: string;
    organizerDesk: string;
    securityHelpline: string;
    medicalAidDesk: string;
    emailLabel: string;
    contactEyebrow: string;
    contactTitle: string;
    contactDesc: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      optional: string;
      topic: string;
      selectTopic: string;
      topics: string[];
      message: string;
      messagePlaceholder: string;
      sending: string;
      send: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errName: string;
      errEmail: string;
      errTopic: string;
      errMessage: string;
      errGeneric: string;
      errNetwork: string;
    };
  };
  footer: {
    about: string;
    quickLinks: string;
    findUs: string;
    offlineBadge: string;
    rights: string;
  };
  notFound: {
    title: string;
    body: string;
    backHome: string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      home: "Home",
      history: "History",
      events: "Events",
      media: "Media",
      visit: "Visit",
      official: "Official",
      viewSchedule: "View Schedule",
      planVisit: "Plan Your Visit",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Switch language",
    },
    live: {
      badge: "LIVE NOW",
      headline: "Live Now from Mela Karsal — Watch Mehfil-e-Mausiqi",
      watchLive: "Watch Live",
      dismiss: "Dismiss live notice",
    },
    offline: {
      status: "Offline mode — 3-day schedule, Mela ground map & emergency contacts remain available.",
    },
    common: {
      shareWhatsApp: "Share on WhatsApp",
      watchPerformance: "Watch Performance",
      watchOnYouTube: "Watch on YouTube",
      visitChannel: "Visit Channel",
      close: "Close",
      views: "views",
      sampleTag: "Sample",
      learnMore: "Learn more",
      skipToContent: "Skip to content",
    },
    home: {
      heroBadge: "Annual Urs & Cultural Festival · 2026",
      heroSubtitle:
        "Three days of Sufi devotion, classical Mehfil-e-Mausiqi, and traditional rural sports at Darbar Pir Wilayat Shah in Karsal, Tehsil Chakwal, Punjab.",
      ctaWatch: "Watch Performances",
      ctaVisit: "Plan Your Visit",
      ctaShare: "Share on WhatsApp",
      highlights: {
        urs: "Annual Urs",
        music: "Mehfil-e-Mausiqi",
        sports: "Kabaddi & Neza Bazi",
        langar: "Continuous Langar",
      },
      pillarsEyebrow: "Three Core Pillars",
      pillarsTitle: "Faith, Music & Rural Heritage",
      pillarsDesc:
        "Mela Karsal brings together spiritual devotion, northern Punjab's finest classical and folk music, and timeless rural sports.",
      pillars: {
        ursTitle: "Darbar Pir Wilayat Shah (Urs)",
        ursBody:
          "The spiritual anchor of Karsal. Devotees gather for Quran Khwani, Ghusl, Chadar Poshi processions, collective Dua, and round-the-clock community Langar.",
        ursCta: "Urs Schedule",
        musicTitle: "Mehfil-e-Mausiqi",
        musicBody:
          "Enchanting nights of classical raag, Sufi kalam, Qawwali, ghazal, and Potohari folk music resonating across the Main Pandal.",
        musicCta: "Explore Artists",
        sportsTitle: "Traditional Rural Sports",
        sportsBody:
          "Electrifying circle Kabaddi tournaments, high-speed Neza Bazi (tent pegging), and prized horse & livestock shows celebrating Dhani traditions.",
        sportsCta: "Match Timings",
      },
      trendingEyebrow: "Mela Karsal Official YouTube",
      trendingTitle: "Trending Performances",
      browseAllVideos: "Browse All Videos",
      artistsEyebrow: "Featured Lineup",
      artistsTitle: "Headline Vocalists & Ensembles",
      artistsDesc:
        "Acclaimed Sufi, Qawwali, classical, and folk artists gracing the Mehfil-e-Mausiqi stage.",
      seeFullLineup: "Full Lineup & Schedule",
      historyTeaserEyebrow: "Sacred & Cultural Roots",
      historyTeaserTitle: "Karsal & Darbar Pir Wilayat Shah",
      historyTeaserBody:
        "Nestled in the historic Dhani/Potohar region of Tehsil Chakwal, Karsal is the revered birthplace of Hazrat Bari Imam and home to Darbar Pir Wilayat Shah — where an annual Urs blossomed into a beloved cultural gathering.",
      readFullHistory: "Read Complete History",
      custodianTeaserEyebrow: "Current Custodian",
      meetCustodian: "View Custodian Spotlight",
    },
    history: {
      eyebrow: "Complete History & Heritage",
      title: "The Legacy of Karsal & Mela Karsal",
      description:
        "The spiritual roots of Darbar Pir Wilayat Shah, the historic Dhani/Potohar heritage of Karsal, and the custodians carrying this legacy forward.",
      atAGlance: "At a Glance",
      quote: "Love in every heart, open Langar at every door — the timeless spirit of Karsal Sharif.",
      timelineEyebrow: "Heritage Timeline",
      timelineTitle: "Milestones of Shrine & Mela",
      timelineDesc:
        "Explore the chronological journey of Karsal's spiritual traditions, music nights, and rural games.",
      custodianEyebrow: "Spiritual Guardianship",
      custodianTitle: "Current Custodian (Sajjada Nasheen & Mutawalli)",
      custodianDesc:
        "Guided by centuries of devotion, hospitality, and community stewardship at Darbar Pir Wilayat Shah.",
      lineageLabel: "Lineage & Role",
      welcomeMessageLabel: "Message for Devotees & Guests",
      seeScheduleCta: "Explore 3-Day Schedule",
    },
    events: {
      eyebrow: "Events, Schedule & Artists",
      title: "Three Days of Urs, Music & Sport",
      description:
        "Filter day-by-day ceremonies, Mehfil-e-Mausiqi nights, Kabaddi & Neza Bazi arenas, and share the timetable on WhatsApp in one tap.",
      shareDaySchedule: "Share Day Schedule on WhatsApp",
      ursHeading: "Urs Ceremonies & Langar",
      musicHeading: "Mehfil-e-Mausiqi Sessions",
      sportsHeading: "Rural Sports (Kabaddi, Neza Bazi & Horse Show)",
      artistsEyebrow: "Featured Performers",
      artistsTitle: "Mehfil-e-Mausiqi Artists Lineup",
      artistsDesc:
        "Watch featured performances directly in the player or share an artist's stage timing with friends.",
      filterSelectedDay: "Selected Day",
      filterAllNights: "All 3 Nights",
      gharanaLabel: "Gharana / Tradition",
      stageTimeLabel: "Stage Time",
      shareArtist: "Share on WhatsApp",
      scheduleDisclaimer:
        "Timings are indicative and may adjust slightly during live ceremonies. Follow Mela Karsal Official for live updates.",
    },
    media: {
      eyebrow: "Media Hub & Downloads",
      title: "YouTube Archive & Official Posters",
      description:
        "Watch the most popular performances, latest uploads, and Mehfil-e-Mausiqi nights — and download HD Mela Karsal posters for WhatsApp Status.",
      tabPopular: "Most Popular",
      tabLatest: "Latest Uploads",
      tabMehfil: "Mehfil-e-Mausiqi",
      sampleNotice:
        "Showing sample preview videos. Add YOUTUBE_API_KEY and YOUTUBE_CHANNEL_ID in .env.local to sync automatically with your YouTube channel.",
      subscribeTitle: "Subscribe to Mela Karsal Official",
      subscribeDesc:
        "Stay notified for live Urs coverage, full Mehfil-e-Mausiqi recordings, and Kabaddi championship finals.",
      subscribeButton: "Subscribe on YouTube",
      postersEyebrow: "Shareable Media",
      postersTitle: "Official Posters & Wallpapers",
      postersDesc:
        "Preview in full screen, download HD artwork with one click, or share directly on WhatsApp Status and Facebook.",
      filterAll: "All Artwork",
      filterPosters: "Event Posters",
      filterWallpapers: "Wallpapers & Status",
      previewPoster: "Full Preview",
      downloadHd: "Download HD Poster",
      sharePoster: "Share on WhatsApp",
    },
    visit: {
      eyebrow: "Location, Ground Map & Guide",
      title: "Visit Karsal Sharif",
      description:
        "Navigate the Mela grounds interactively, follow M-2 Balkassar Interchange driving routes, and keep emergency contacts handy even offline.",
      groundMapEyebrow: "Interactive Venue Map",
      groundMapTitle: "Mela Karsal Ground Map",
      groundMapDesc:
        "Click any numbered pin on the map or select a zone from the legend to view timings and on-site facilities.",
      groundMapLegend: "Ground Zones",
      zoneTimings: "Zone Timings",
      zoneFacilities: "Available Facilities",
      tapPinHint: "Tap any pin on the illustrated map to inspect zone details.",
      googleMapEyebrow: "Google Maps & Directions",
      googleMapTitle: "Karsal, Tehsil Chakwal",
      coordinatesLabel: "GPS Coordinates",
      getDirections: "Get Directions",
      openGoogleMaps: "Open in Google Maps",
      shareLocationWhatsApp: "Share Location on WhatsApp",
      routesEyebrow: "Driving Routes",
      routesTitle: "How to Reach via M-2 Motorway",
      routesDesc:
        "Smooth motorway access from Islamabad, Rawalpindi, and Lahore via the Balkassar Interchange.",
      fromLabel: "From",
      routesNote:
        "Travel times are approximate and may vary during peak Urs hours. Check live traffic before departure.",
      facilitiesEyebrow: "On-Site Facilities",
      facilitiesTitle: "Visitor Comfort & Hospitality",
      emergencyEyebrow: "Offline-Ready Contacts",
      emergencyTitle: "Organizer & Emergency Helplines",
      emergencyDesc:
        "Cached offline by the Mela Karsal PWA so you can reach volunteers, security, and medical staff even with weak mobile signal.",
      organizerDesk: "Urs Organizer Desk",
      securityHelpline: "Security & Traffic Desk",
      medicalAidDesk: "First Aid & Medical Camp",
      emailLabel: "Official Email",
      contactEyebrow: "Write to the Committee",
      contactTitle: "Organizer Contact Form",
      contactDesc:
        "Bringing a group, inquiring about Langar sponsorship, or covering Mela Karsal as media? Send a message below.",
      form: {
        fullName: "Full Name",
        fullNamePlaceholder: "Your full name",
        email: "Email Address",
        emailPlaceholder: "you@example.com",
        phone: "Phone Number",
        optional: "(optional)",
        topic: "Topic",
        selectTopic: "Select a topic",
        topics: [
          "General enquiry",
          "Visitor information",
          "Sponsorship",
          "Media & press",
          "Volunteering",
        ],
        message: "Message",
        messagePlaceholder: "How can the Mela Karsal organizers help you?",
        sending: "Sending...",
        send: "Send Message",
        successTitle: "Message Received — Shukriya!",
        successBody: "Thank you for contacting Mela Karsal Official. The organizing committee will respond shortly.",
        sendAnother: "Send Another Message",
        errName: "Please enter your name.",
        errEmail: "Please enter a valid email address.",
        errTopic: "Please choose a topic.",
        errMessage: "Please write at least 10 characters.",
        errGeneric: "Something went wrong. Please review the form and try again.",
        errNetwork: "Network unavailable. Use the offline emergency numbers above or retry when connected.",
      },
    },
    footer: {
      about:
        "Preserving and sharing the spiritual, musical, and rural sports heritage of Karsal — celebrating the annual Urs of Darbar Pir Wilayat Shah.",
      quickLinks: "Quick Links",
      findUs: "Venue & Contact",
      offlineBadge: "Offline-Ready PWA · Schedule & Ground Map Cached",
      rights: "All rights reserved.",
    },
    notFound: {
      title: "Page Not Found",
      body: "The page you requested could not be found. Return to the Mela Karsal home page.",
      backHome: "Back to Home",
    },
  },

  ur: {
    nav: {
      home: "ہوم",
      history: "تاریخ",
      events: "پروگرام",
      media: "میڈیا",
      visit: "رہنمائی",
      official: "آفیشل",
      viewSchedule: "شیڈول دیکھیں",
      planVisit: "سفر کی رہنمائی",
      openMenu: "مینو کھولیں",
      closeMenu: "مینو بند کریں",
      languageLabel: "زبان تبدیل کریں",
    },
    live: {
      badge: "براہِ راست",
      headline: "میلہ کرسال سے براہِ راست نشریات — محفلِ موسیقی دیکھیں",
      watchLive: "براہِ راست دیکھیں",
      dismiss: "اطلاع بند کریں",
    },
    offline: {
      status: "آف لائن موڈ — تین روزہ شیڈول، میلہ گراؤنڈ نقشہ اور ہنگامی رابطہ نمبرز دستیاب ہیں۔",
    },
    common: {
      shareWhatsApp: "واٹس ایپ پر شیئر کریں",
      watchPerformance: "پرفارمنس دیکھیں",
      watchOnYouTube: "یوٹیوب پر دیکھیں",
      visitChannel: "چینل دیکھیں",
      close: "بند کریں",
      views: "مناظر",
      sampleTag: "نمونہ",
      learnMore: "مزید جانیں",
      skipToContent: "مواد پر جائیں",
    },
    home: {
      heroBadge: "سالانہ عرسِ مبارک و ثقافتی میلہ · 2026",
      heroSubtitle:
        "دربار پیر ولایت شاہ، کرسال (تحصیل چکوال، پنجاب) میں تین روزہ روحانی عرس، کلاسیکی محفلِ موسیقی اور روایتی دیہی کھیلوں کا عظیم اجتماع۔",
      ctaWatch: "پرفارمنس دیکھیں",
      ctaVisit: "سفر کی رہنمائی",
      ctaShare: "واٹس ایپ پر شیئر کریں",
      highlights: {
        urs: "سالانہ عرسِ مبارک",
        music: "محفلِ موسیقی",
        sports: "کبڈی اور نیزہ بازی",
        langar: "لنگرِ عام",
      },
      pillarsEyebrow: "تین بنیادی ستون",
      pillarsTitle: "عقیدت، موسیقی اور دیہی ورثہ",
      pillarsDesc:
        "میلہ کرسال صوفیانہ روحانیت، شمالی پنجاب کی اعلیٰ کلاسیکی و لوک موسیقی اور روایتی کھیلوں کا حسین سنگم ہے۔",
      pillars: {
        ursTitle: "دربار پیر ولایت شاہ (عرسِ مبارک)",
        ursBody:
          "کرسال کا روحانی مرکز جہاں زائرین قرآن خوانی، رسمِ غسل، چادر پوشی کے جلوس، اجتماعی دعا اور مسلسل لنگرِ عام میں شریک ہوتے ہیں۔",
        ursCta: "عرس کا شیڈول",
        musicTitle: "محفلِ موسیقی",
        musicBody:
          "مرکزی پنڈال میں رات بھر کلاسیکی راگ، صوفیانہ کلام، قوالی، غزل اور پوٹھوہاری لوک موسیقی کی سحر انگیز محفلیں۔",
        musicCta: "فنکاروں کی فہرست",
        sportsTitle: "روایتی دیہی کھیل",
        sportsBody:
          "دھنی اور پوٹھوہار کی روایات کے امین سرکل کبڈی کے سنسنی خیز مقابلے، نیزہ بازی اور گھڑ سواری و مویشیوں کی نمائش۔",
        sportsCta: "کھیلوں کے اوقات",
      },
      trendingEyebrow: "میلہ کرسال آفیشل یوٹیوب",
      trendingTitle: "مقبول ترین پرفارمنسز",
      browseAllVideos: "تمام ویڈیوز دیکھیں",
      artistsEyebrow: "نمایاں فنکار",
      artistsTitle: "نامور گلوکار اور قوال",
      artistsDesc:
        "محفلِ موسیقی کے اسٹیج کو رونق بخشنے والے معروف صوفی، قوال، کلاسیکی اور لوک فنکار۔",
      seeFullLineup: "مکمل لائن اپ اور شیڈول",
      historyTeaserEyebrow: "روحانی و تاریخی ورثہ",
      historyTeaserTitle: "کرسال اور دربار پیر ولایت شاہ",
      historyTeaserBody:
        "تحصیل چکوال کے تاریخی علاقے دھنی و پوٹھوہار میں واقع کرسال، حضرت بری امام کی جائے پیدائش اور دربار پیر ولایت شاہ کا مسکن ہے — جہاں سالانہ عرس ایک عظیم ثقافتی میلے میں ڈھل گیا۔",
      readFullHistory: "مکمل تاریخ پڑھیں",
      custodianTeaserEyebrow: "موجودہ سجادہ نشین",
      meetCustodian: "سجادہ نشین کا تعارف دیکھیں",
    },
    history: {
      eyebrow: "مکمل تاریخ اور ورثہ",
      title: "کرسال اور میلہ کرسال کی داستان",
      description:
        "دربار پیر ولایت شاہ کی روحانی بنیادیں، کرسال کی تاریخی اہمیت اور اس ورثے کے امین سجادہ نشین و متولی۔",
      atAGlance: "ایک نظر میں",
      quote: "ہر دل میں محبت، ہر در پر لنگر — یہی کرسال شریف کی ابدی روح ہے۔",
      timelineEyebrow: "تاریخی تسلسل",
      timelineTitle: "دربار اور میلے کے سنگِ میل",
      timelineDesc:
        "کرسال کی روحانی روایات، محفلِ موسیقی اور دیہی کھیلوں کے تاریخی سفر کو مرحلہ وار جانیے۔",
      custodianEyebrow: "روحانی سرپرستی",
      custodianTitle: "موجودہ سجادہ نشین و متولی",
      custodianDesc:
        "دربار پیر ولایت شاہ پر صدیوں کی عقیدت، مہمان نوازی اور خدمتِ خلق کی روشن روایت کے امین۔",
      lineageLabel: "نسبت و ذمہ داری",
      welcomeMessageLabel: "زائرین اور مہمانوں کے لیے پیغام",
      seeScheduleCta: "تین روزہ شیڈول دیکھیں",
    },
    events: {
      eyebrow: "پروگرام، شیڈول اور فنکار",
      title: "عرس، موسیقی اور کھیلوں کے تین دن",
      description:
        "ہر دن کی تقریبات، محفلِ موسیقی، کبڈی اور نیزہ بازی کے اوقات دیکھیں اور ایک کلک پر واٹس ایپ پر شیئر کریں۔",
      shareDaySchedule: "اس دن کا شیڈول واٹس ایپ پر شیئر کریں",
      ursHeading: "عرس کی تقریبات اور لنگر",
      musicHeading: "محفلِ موسیقی کے سیشنز",
      sportsHeading: "دیہی کھیل (کبڈی، نیزہ بازی اور گھڑ سواری)",
      artistsEyebrow: "نمایاں فنکار",
      artistsTitle: "محفلِ موسیقی کے فنکار",
      artistsDesc:
        "فنکاروں کی منتخب یوٹیوب پرفارمنس یہیں دیکھیں یا ان کے اسٹیج کے اوقات دوستوں کو شیئر کریں۔",
      filterSelectedDay: "منتخب دن",
      filterAllNights: "تینوں راتیں",
      gharanaLabel: "گھرانہ / انداز",
      stageTimeLabel: "اسٹیج کا وقت",
      shareArtist: "واٹس ایپ پر شیئر کریں",
      scheduleDisclaimer:
        "اوقاتِ کار متوقع ہیں اور تقریبات کے مطابق معمولی تبدیلی ممکن ہے۔ تازہ اطلاعات کے لیے میلہ کرسال آفیشل سے جڑے رہیں۔",
    },
    media: {
      eyebrow: "میڈیا ہب اور پوسٹرز",
      title: "یوٹیوب گیلری اور آفیشل پوسٹرز",
      description:
        "مقبول ترین ویڈیوز، تازہ اپلوڈز اور محفلِ موسیقی دیکھیں — اور واٹس ایپ اسٹیٹس کے لیے ایچ ڈی پوسٹرز ڈاؤن لوڈ کریں۔",
      tabPopular: "مقبول ترین",
      tabLatest: "تازہ ترین اپلوڈز",
      tabMehfil: "محفلِ موسیقی",
      sampleNotice:
        "فی الحال نمونہ ویڈیوز دکھائی جا رہی ہیں۔ اصل چینل سے خودکار جڑنے کے لیے .env.local میں YOUTUBE_API_KEY اور YOUTUBE_CHANNEL_ID شامل کریں۔",
      subscribeTitle: "میلہ کرسال آفیشل کو سبسکرائب کریں",
      subscribeDesc:
        "عرس کی براہِ راست کوریج، مکمل محفلِ موسیقی اور کبڈی فائنلز کے لیے ہمارا یوٹیوب چینل سبسکرائب کریں۔",
      subscribeButton: "یوٹیوب سبسکرائب کریں",
      postersEyebrow: "ڈاؤن لوڈ اور شیئر",
      postersTitle: "آفیشل پوسٹرز اور وال پیپرز",
      postersDesc:
        "مکمل اسکرین پر دیکھیں، ایک کلک میں ایچ ڈی پوسٹر ڈاؤن لوڈ کریں یا واٹس ایپ اسٹیٹس اور فیس بک پر شیئر کریں۔",
      filterAll: "تمام تصاویر",
      filterPosters: "ایونٹ پوسٹرز",
      filterWallpapers: "وال پیپرز و اسٹیٹس",
      previewPoster: "مکمل منظر",
      downloadHd: "ایچ ڈی پوسٹر ڈاؤن لوڈ",
      sharePoster: "واٹس ایپ پر شیئر کریں",
    },
    visit: {
      eyebrow: "مقام، گراؤنڈ نقشہ اور رہنمائی",
      title: "کرسال شریف آمد کی رہنمائی",
      description:
        "میلہ گراؤنڈ کا انٹرایکٹو نقشہ، ایم ٹو بلکسر انٹرچینج کے راستے اور آف لائن ہنگامی رابطہ نمبرز۔",
      groundMapEyebrow: "انٹرایکٹو میلہ نقشہ",
      groundMapTitle: "میلہ کرسال گراؤنڈ کا نقشہ",
      groundMapDesc:
        "نقشے پر کسی بھی پن پر کلک کریں یا فہرست سے زون منتخب کر کے اوقات اور سہولیات دیکھیں۔",
      groundMapLegend: "میلے کے اہم حصے",
      zoneTimings: "اوقاتِ کار",
      zoneFacilities: "دستیاب سہولیات",
      tapPinHint: "تفصیلات دیکھنے کے لیے نقشے پر کسی بھی پن کو منتخب کریں۔",
      googleMapEyebrow: "گوگل میپس اور راستے",
      googleMapTitle: "کرسال، تحصیل چکوال",
      coordinatesLabel: "جی پی ایس نقاط",
      getDirections: "راستہ دیکھیں",
      openGoogleMaps: "گوگل میپس میں کھولیں",
      shareLocationWhatsApp: "مقام واٹس ایپ پر شیئر کریں",
      routesEyebrow: "سفری راستے",
      routesTitle: "ایم ٹو موٹروے سے آمد کا راستہ",
      routesDesc:
        "اسلام آباد، راولپنڈی اور لاہور سے بلکسر انٹرچینج کے ذریعے آسان اور ہموار سفر۔",
      fromLabel: "از",
      routesNote:
        "سفر کے اوقات متوقع ہیں اور عرس کے رش کے مطابق بدل سکتے ہیں۔ روانگی سے قبل لائیو ٹریفک دیکھ لیں۔",
      facilitiesEyebrow: "زائرین کی سہولیات",
      facilitiesTitle: "مہمان نوازی اور انتظامات",
      emergencyEyebrow: "آف لائن رابطہ نمبرز",
      emergencyTitle: "منتظمین اور ہنگامی ہیلپ لائن",
      emergencyDesc:
        "کم سگنل میں بھی یہ نمبرز میلہ کرسال پی ڈبلیو اے میں محفوظ رہتے ہیں تاکہ آپ منتظمین اور طبی امداد سے رابطہ کر سکیں۔",
      organizerDesk: "عرس منتظم ڈیسک",
      securityHelpline: "سیکیورٹی و ٹریفک ہیلپ لائن",
      medicalAidDesk: "طبی امداد و فرسٹ ایڈ کیمپ",
      emailLabel: "آفیشل ای میل",
      contactEyebrow: "کمیٹی سے رابطہ",
      contactTitle: "منتظمین کو پیغام بھیجیں",
      contactDesc:
        "قافلے کے ہمراہ آمد، لنگر میں حصہ داری یا میڈیا کوریج کے لیے نیچے فارم پُر کریں۔",
      form: {
        fullName: "مکمل نام",
        fullNamePlaceholder: "اپنا نام لکھیں",
        email: "ای میل",
        emailPlaceholder: "you@example.com",
        phone: "فون نمبر",
        optional: "(اختیاری)",
        topic: "موضوع",
        selectTopic: "موضوع منتخب کریں",
        topics: [
          "General enquiry",
          "Visitor information",
          "Sponsorship",
          "Media & press",
          "Volunteering",
        ],
        message: "پیغام",
        messagePlaceholder: "میلہ کرسال کے منتظمین آپ کی کیا مدد کر سکتے ہیں؟",
        sending: "بھیجا جا رہا ہے...",
        send: "پیغام بھیجیں",
        successTitle: "پیغام موصول ہو گیا — شکریہ!",
        successBody: "میلہ کرسال آفیشل سے رابطہ کرنے کا شکریہ۔ انتظامی کمیٹی جلد آپ سے رابطہ کرے گی۔",
        sendAnother: "نیا پیغام بھیجیں",
        errName: "براہِ کرم اپنا نام درج کریں۔",
        errEmail: "براہِ کرم درست ای میل درج کریں۔",
        errTopic: "براہِ کرم موضوع منتخب کریں۔",
        errMessage: "براہِ کرم کم از کم 10 حروف لکھیں۔",
        errGeneric: "کوئی خرابی پیش آئی۔ براہِ کرم فارم چیک کر کے دوبارہ کوشش کریں۔",
        errNetwork: "انٹرنیٹ دستیاب نہیں۔ اوپر دیے گئے ہنگامی نمبرز استعمال کریں یا بعد میں کوشش کریں۔",
      },
    },
    footer: {
      about:
        "دربار پیر ولایت شاہ کے سالانہ عرس، صوفیانہ موسیقی اور کرسال کی دیہی ثقافت کے فروغ و تحفظ کے لیے وقف۔",
      quickLinks: "اہم روابط",
      findUs: "پتہ اور رابطہ",
      offlineBadge: "آف لائن پی ڈبلیو اے · شیڈول اور نقشہ محفوظ",
      rights: "جملہ حقوق محفوظ ہیں۔",
    },
    notFound: {
      title: "صفحہ نہیں ملا",
      body: "آپ جس صفحے کی تلاش میں ہیں وہ موجود نہیں ہے۔ میلہ کرسال کے مرکزی صفحے پر واپس جائیں۔",
      backHome: "ہوم پیج پر جائیں",
    },
  },

  hi: {
    nav: {
      home: "होम",
      history: "इतिहास",
      events: "कार्यक्रम",
      media: "मीडिया",
      visit: "यात्रा गाइड",
      official: "ऑफ़िशियल",
      viewSchedule: "कार्यक्रम देखें",
      planVisit: "यात्रा की योजना",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
      languageLabel: "भाषा बदलें",
    },
    live: {
      badge: "लाइव प्रसारण",
      headline: "मेला करसाल से लाइव — महफ़िल-ए-मौसीक़ी देखें",
      watchLive: "लाइव देखें",
      dismiss: "सूचना बंद करें",
    },
    offline: {
      status: "ऑफ़लाइन मोड — 3-दिवसीय कार्यक्रम, मेला ग्राउंड नक्शा और आपातकालीन नंबर उपलब्ध हैं।",
    },
    common: {
      shareWhatsApp: "व्हाट्सऐप पर शेयर करें",
      watchPerformance: "प्रस्तुति देखें",
      watchOnYouTube: "यूट्यूब पर देखें",
      visitChannel: "चैनल देखें",
      close: "बंद करें",
      views: "व्यूज़",
      sampleTag: "नमूना",
      learnMore: "अधिक जानें",
      skipToContent: "मुख्य सामग्री पर जाएं",
    },
    home: {
      heroBadge: "वार्षिक उर्स एवं सांस्कृतिक उत्सव · 2026",
      heroSubtitle:
        "दरबार पीर विलायत शाह, करसाल (तहसील चकवाल, पंजाब) में तीन दिवसीय सूफ़ी भक्ति, शास्त्रीय महफ़िल-ए-मौसीक़ी और पारंपरिक ग्रामीण खेलों का भव्य संगम।",
      ctaWatch: "प्रस्तुतियाँ देखें",
      ctaVisit: "यात्रा की योजना",
      ctaShare: "व्हाट्सऐप पर शेयर करें",
      highlights: {
        urs: "वार्षिक उर्स",
        music: "महफ़िल-ए-मौसीक़ी",
        sports: "कबड्डी व नेज़ा बाज़ी",
        langar: "निरंतर लंगर",
      },
      pillarsEyebrow: "तीन प्रमुख स्तंभ",
      pillarsTitle: "भक्ति, संगीत और ग्रामीण विरासत",
      pillarsDesc:
        "मेला करसाल आध्यात्मिक आस्था, उत्तरी पंजाब के शास्त्रीय व लोक संगीत और पारंपरिक ग्रामीण खेलों को एक साथ जोड़ता है।",
      pillars: {
        ursTitle: "दरबार पीर विलायत शाह (उर्स)",
        ursBody:
          "करसाल का आध्यात्मिक केंद्र जहाँ श्रद्धालु क़ुरआन ख़्वानी, ग़ुस्ल, चादर पोशी जुलूस, सामूहिक दुआ और निरंतर सामुदायिक लंगर में भाग लेते हैं।",
        ursCta: "उर्स कार्यक्रम",
        musicTitle: "महफ़िल-ए-मौसीक़ी",
        musicBody:
          "मुख्य पंडाल में रात भर शास्त्रीय राग, सूफ़ी कलाम, क़व्वाली, ग़ज़ल और पोठोहारी लोक संगीत की मंत्रमुग्ध करने वाली प्रस्तुतियाँ।",
        musicCta: "कलाकारों से मिलें",
        sportsTitle: "पारंपरिक ग्रामीण खेल",
        sportsBody:
          "धनी व पोठोहार परंपराओं का उत्सव मनाती रोमांचक सर्कल कबड्डी प्रतियोगिताएँ, नेज़ा बाज़ी और अश्व एवं पशु प्रदर्शनी।",
        sportsCta: "खेल समय-सारणी",
      },
      trendingEyebrow: "मेला करसाल ऑफ़िशियल यूट्यूब",
      trendingTitle: "लोकप्रिय प्रस्तुतियाँ",
      browseAllVideos: "सभी वीडियो देखें",
      artistsEyebrow: "प्रमुख कलाकार",
      artistsTitle: "शीर्ष गायक एवं संगीत मंडलियाँ",
      artistsDesc:
        "महफ़िल-ए-मौसीक़ी के मंच की शोभा बढ़ाने वाले प्रसिद्ध सूफ़ी, क़व्वाली, शास्त्रीय और लोक कलाकार।",
      seeFullLineup: "पूरी सूची और कार्यक्रम",
      historyTeaserEyebrow: "आध्यात्मिक एवं ऐतिहासिक जड़ें",
      historyTeaserTitle: "करसाल और दरबार पीर विलायत शाह",
      historyTeaserBody:
        "तहसील चकवाल के ऐतिहासिक धनी/पोठोहार क्षेत्र में स्थित करसाल, हज़रत बरी इमाम की जन्मभूमि और दरबार पीर विलायत शाह का पावन स्थान है — जहाँ वार्षिक उर्स एक भव्य सांस्कृतिक मेले में विकसित हुआ।",
      readFullHistory: "संपूर्ण इतिहास पढ़ें",
      custodianTeaserEyebrow: "वर्तमान सज्जादा नशीन",
      meetCustodian: "सज्जादा नशीन परिचय देखें",
    },
    history: {
      eyebrow: "संपूर्ण इतिहास और विरासत",
      title: "करसाल और मेला करसाल की गाथा",
      description:
        "दरबार पीर विलायत शाह की आध्यात्मिक जड़ें, करसाल का ऐतिहासिक महत्व और इस परंपरा के संरक्षक सज्जादा नशीन।",
      atAGlance: "एक नज़र में",
      quote: "हर दिल में प्रेम, हर द्वार पर लंगर — यही करसाल शरीफ़ की अमर आत्मा है।",
      timelineEyebrow: "विरासत समयरेखा",
      timelineTitle: "दरबार और मेले के ऐतिहासिक पड़ाव",
      timelineDesc:
        "करसाल की आध्यात्मिक परंपराओं, संगीत रात्रियों और ग्रामीण खेलों की कालानुक्रमिक यात्रा देखें।",
      custodianEyebrow: "आध्यात्मिक संरक्षण",
      custodianTitle: "वर्तमान सज्जादा नशीन एवं मुतवल्ली",
      custodianDesc:
        "दरबार पीर विलायत शाह में सदियों की भक्ति, आतिथ्य और सामुदायिक सेवा की परंपरा का नेतृत्व।",
      lineageLabel: "परंपरा एवं दायित्व",
      welcomeMessageLabel: "श्रद्धालुओं व अतिथियों के लिए संदेश",
      seeScheduleCta: "3-दिवसीय कार्यक्रम देखें",
    },
    events: {
      eyebrow: "कार्यक्रम, समय-सारणी और कलाकार",
      title: "उर्स, संगीत और खेल के तीन दिन",
      description:
        "दिन-प्रतिदिन के उर्स अनुष्ठान, महफ़िल-ए-मौसीक़ी, कबड्डी व नेज़ा बाज़ी समय देखें और एक क्लिक में व्हाट्सऐप पर शेयर करें।",
      shareDaySchedule: "दिन का कार्यक्रम व्हाट्सऐप पर शेयर करें",
      ursHeading: "उर्स अनुष्ठान और लंगर",
      musicHeading: "महफ़िल-ए-मौसीक़ी सत्र",
      sportsHeading: "ग्रामीण खेल (कबड्डी, नेज़ा बाज़ी व अश्व प्रदर्शनी)",
      artistsEyebrow: "प्रमुख कलाकार",
      artistsTitle: "महफ़िल-ए-मौसीक़ी कलाकार सूची",
      artistsDesc:
        "कलाकारों की चुनिंदा यूट्यूब प्रस्तुति सीधे प्लेयर में देखें या उनके मंच का समय मित्रों संग साझा करें।",
      filterSelectedDay: "चयनित दिन",
      filterAllNights: "तीनों रातें",
      gharanaLabel: "घराना / शैली",
      stageTimeLabel: "मंच समय",
      shareArtist: "व्हाट्सऐप पर शेयर करें",
      scheduleDisclaimer:
        "समय संकेतात्मक हैं और लाइव अनुष्ठानों के अनुसार थोड़ा बदल सकते हैं। ताज़ा अपडेट के लिए मेला करसाल ऑफ़िशियल से जुड़े रहें।",
    },
    media: {
      eyebrow: "मीडिया हब और डाउनलोड",
      title: "यूट्यूब गैलरी और आधिकारिक पोस्टर",
      description:
        "सबसे लोकप्रिय प्रस्तुतियाँ, नवीनतम अपलोड और महफ़िल-ए-मौसीक़ी देखें — साथ ही व्हाट्सऐप स्टेटस के लिए एचडी पोस्टर डाउनलोड करें।",
      tabPopular: "सबसे लोकप्रिय",
      tabLatest: "नवीनतम अपलोड",
      tabMehfil: "महफ़िल-ए-मौसीक़ी",
      sampleNotice:
        "फ़िलहाल नमूना वीडियो दिखाए जा रहे हैं। वास्तविक यूट्यूब चैनल जोड़ने के लिए .env.local में YOUTUBE_API_KEY और YOUTUBE_CHANNEL_ID जोड़ें।",
      subscribeTitle: "मेला करसाल ऑफ़िशियल सब्सक्राइब करें",
      subscribeDesc:
        "लाइव उर्स प्रसारण, संपूर्ण महफ़िल-ए-मौसीक़ी रिकॉर्डिंग और कबड्डी फ़ाइनल के लिए हमारे चैनल से जुड़ें।",
      subscribeButton: "यूट्यूब पर सब्सक्राइब करें",
      postersEyebrow: "शेयर करने योग्य मीडिया",
      postersTitle: "आधिकारिक पोस्टर और वॉलपेपर",
      postersDesc:
        "फ़ुल-स्क्रीन में देखें, एक क्लिक में एचडी पोस्टर डाउनलोड करें या सीधे व्हाट्सऐप स्टेटस और फ़ेसबुक पर साझा करें।",
      filterAll: "सभी",
      filterPosters: "इवेंट पोस्टर",
      filterWallpapers: "वॉलपेपर व स्टेटस",
      previewPoster: "पूरा देखें",
      downloadHd: "एचडी पोस्टर डाउनलोड",
      sharePoster: "व्हाट्सऐप पर शेयर करें",
    },
    visit: {
      eyebrow: "स्थान, ग्राउंड नक्शा और गाइड",
      title: "करसाल शरीफ़ यात्रा गाइड",
      description:
        "मेला मैदान का इंटरैक्टिव नक्शा, M-2 बलकसर इंटरचेंज मार्ग और ऑफ़लाइन आपातकालीन संपर्क नंबर।",
      groundMapEyebrow: "इंटरैक्टिव मैदान नक्शा",
      groundMapTitle: "मेला करसाल ग्राउंड मैप",
      groundMapDesc:
        "समय और सुविधाएँ जानने के लिए नक्शे पर किसी भी पिन पर क्लिक करें या सूची से ज़ोन चुनें।",
      groundMapLegend: "मेला क्षेत्र",
      zoneTimings: "ज़ोन समय",
      zoneFacilities: "उपलब्ध सुविधाएँ",
      tapPinHint: "विवरण देखने के लिए नक्शे पर किसी भी पिन पर टैप करें।",
      googleMapEyebrow: "गूगल मैप्स और दिशा-निर्देश",
      googleMapTitle: "करसाल, तहसील चकवाल",
      coordinatesLabel: "जीपीएस निर्देशांक",
      getDirections: "रास्ता देखें",
      openGoogleMaps: "गूगल मैप्स में खोलें",
      shareLocationWhatsApp: "स्थान व्हाट्सऐप पर शेयर करें",
      routesEyebrow: "ड्राइविंग मार्ग",
      routesTitle: "M-2 मोटरवे से कैसे पहुँचें",
      routesDesc:
        "इस्लामाबाद, रावलपिंडी और लाहौर से बलकसर इंटरचेंज के रास्ते सुगम यात्रा।",
      fromLabel: "प्रस्थान",
      routesNote:
        "यात्रा समय अनुमानित है और उर्स के व्यस्त समय में बदल सकता है। प्रस्थान से पहले लाइव ट्रैफ़िक जाँच लें।",
      facilitiesEyebrow: "मेला सुविधाएँ",
      facilitiesTitle: "श्रद्धालुओं के लिए व्यवस्था",
      emergencyEyebrow: "ऑफ़लाइन संपर्क",
      emergencyTitle: "आयोजक एवं आपातकालीन हेल्पलाइन",
      emergencyDesc:
        "मेला करसाल PWA द्वारा ऑफ़लाइन सहेजे गए नंबर ताकि कम नेटवर्क में भी आयोजकों, सुरक्षा और चिकित्सा टीम से संपर्क रहे।",
      organizerDesk: "उर्स आयोजक डेस्क",
      securityHelpline: "सुरक्षा एवं ट्रैफ़िक डेस्क",
      medicalAidDesk: "प्राथमिक चिकित्सा कैंप",
      emailLabel: "आधिकारिक ईमेल",
      contactEyebrow: "समिति से संपर्क करें",
      contactTitle: "आयोजक संपर्क फ़ॉर्म",
      contactDesc:
        "समूह यात्रा, लंगर सेवा या मीडिया कवरेज से जुड़े प्रश्नों के लिए नीचे संदेश भेजें।",
      form: {
        fullName: "पूरा नाम",
        fullNamePlaceholder: "आपका पूरा नाम",
        email: "ईमेल पता",
        emailPlaceholder: "you@example.com",
        phone: "फ़ोन नंबर",
        optional: "(वैकल्पिक)",
        topic: "विषय",
        selectTopic: "विषय चुनें",
        topics: [
          "General enquiry",
          "Visitor information",
          "Sponsorship",
          "Media & press",
          "Volunteering",
        ],
        message: "संदेश",
        messagePlaceholder: "मेला करसाल के आयोजक आपकी कैसे सहायता कर सकते हैं?",
        sending: "भेजा जा रहा है...",
        send: "संदेश भेजें",
        successTitle: "संदेश प्राप्त हुआ — धन्यवाद!",
        successBody: "मेला करसाल ऑफ़िशियल से संपर्क करने के लिए धन्यवाद। आयोजन समिति शीघ्र उत्तर देगी।",
        sendAnother: "एक और संदेश भेजें",
        errName: "कृपया अपना नाम दर्ज करें।",
        errEmail: "कृपया मान्य ईमेल पता दर्ज करें।",
        errTopic: "कृपया एक विषय चुनें।",
        errMessage: "कृपया कम से कम 10 अक्षर लिखें।",
        errGeneric: "कुछ गड़बड़ हुई। कृपया फ़ॉर्म जाँच कर पुनः प्रयास करें।",
        errNetwork: "नेटवर्क उपलब्ध नहीं है। ऊपर दिए गए ऑफ़लाइन नंबर उपयोग करें या बाद में प्रयास करें।",
      },
    },
    footer: {
      about:
        "दरबार पीर विलायत शाह के वार्षिक उर्स, सूफ़ी संगीत और करसाल की ग्रामीण खेल परंपरा के संरक्षण व प्रसार को समर्पित।",
      quickLinks: "त्वरित लिंक",
      findUs: "स्थान एवं संपर्क",
      offlineBadge: "ऑफ़लाइन-रेडी PWA · कार्यक्रम व नक्शा सुरक्षित",
      rights: "सर्वाधिकार सुरक्षित।",
    },
    notFound: {
      title: "पृष्ठ नहीं मिला",
      body: "आप जिस पृष्ठ को खोज रहे हैं वह उपलब्ध नहीं है। मेला करसाल के होम पेज पर लौटें।",
      backHome: "होम पेज पर जाएँ",
    },
  },
};

/** Localized labels for the topic dropdown values (API validates the canonical EN string). */
export const topicLabels: Record<string, { en: string; ur: string; hi: string }> = {
  "General enquiry": { en: "General enquiry", ur: "عمومی استفسار", hi: "सामान्य पूछताछ" },
  "Visitor information": { en: "Visitor information", ur: "زائرین کی معلومات", hi: "यात्री जानकारी" },
  Sponsorship: { en: "Sponsorship", ur: "اسپانسرشپ / لنگر", hi: "प्रायोजन / लंगर सेवा" },
  "Media & press": { en: "Media & press", ur: "میڈیا اور پریس", hi: "मीडिया व प्रेस" },
  Volunteering: { en: "Volunteering", ur: "رضاکارانہ خدمت", hi: "स्वयंसेवा" },
};
