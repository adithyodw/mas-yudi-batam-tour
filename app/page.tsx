"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "628117090566";

type Lang = "id" | "en" | "jv";

type Translation = {
  navBook: string;
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  heroPriceLabel: string;
  heroIncludesTitle: string;
  heroIncludes: string[];
  heroServiceChips: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  trustEyebrow: string;
  trustTitle: string;
  trustBody: string;
  trustPoints: string[];
  trustStats: Array<{ value: string; label: string }>;
  valueEyebrow: string;
  valueTitle: string;
  valueDescription: string;
  valueFlow: string[];
  itineraryEyebrow: string;
  itineraryTitle: string;
  itineraryDescription: string;
  itineraryItems: string[];
  itineraryFootnote: string;
  experienceEyebrow: string;
  experienceTitle: string;
  experienceDescription: string;
  socialEyebrow: string;
  socialTitle: string;
  socialDescription: string;
  socialLinkLabel: string;
  stayEyebrow: string;
  stayTitle: string;
  stayDescription: string;
  stayHighlight: string;
  stayBestPrice: string;
  stayViewDetails: string;
  faqEyebrow: string;
  faqTitle: string;
  faqs: Array<{ question: string; answer: string }>;
  finalEyebrow: string;
  finalTitle: string;
  finalDescription: string;
  finalNote: string;
  floatingCta: string;
};

const translations: Record<Lang, Translation> = {
  id: {
    navBook: "Book via WhatsApp",
    heroEyebrow: "Batam Day Trip - From Singapore",
    heroTitle: "Batam Seharian",
    heroHighlight: "",
    heroDescription:
      "Perjalanan Batam dari Singapore yang rapi, nyaman, dan tanpa repot. Semua sudah diatur, Anda tinggal berangkat, menikmati hari, lalu pulang dengan tenang.",
    heroPriceLabel: "$100 SGD / all-in",
    heroIncludesTitle: "Sudah termasuk",
    heroIncludes: [
      "Tiket Ferry PP (Singapore ↔ Batam)",
      "Mobil + Sopir Pribadi",
      "Jadwal Fleksibel",
      "Panduan Lokal Terpercaya",
    ],
    heroServiceChips: ["Ferry PP", "Mobil Pribadi", "Jadwal Fleksibel", "Panduan Lokal"],
    ctaPrimary: "Book Now via WhatsApp",
    ctaSecondary: "Chat now for best price",
    trustEyebrow: "Ahli Lokal Terpercaya",
    trustTitle: "Mas Yudi, 20+ tahun pengalaman Batam-Singapore",
    trustBody:
      "Mas Yudi membantu tamu menikmati Batam dengan cara yang lebih tenang: jadwal jelas, transportasi nyaman, rekomendasi tepat, dan koordinasi yang cepat langsung via WhatsApp.",
    trustPoints: [
      "Ahli lokal yang terpercaya",
      "Trip lancar tanpa repot",
      "Cocok untuk solo trip, pasangan, keluarga, dan grup kecil",
    ],
    trustStats: [
      { value: "20+", label: "tahun pengalaman" },
      { value: "100 SGD", label: "harga all-in" },
      { value: "Fast", label: "WhatsApp response" },
    ],
    valueEyebrow: "Yang Anda Dapatkan",
    valueTitle: "Tanpa repot, tanpa ribet, semuanya sudah diatur.",
    valueDescription:
      "Tidak perlu bikin itinerary sendiri, cari transportasi, atau bingung harus ke mana. Tinggal booking, datang, menikmati Batam, lalu kembali ke Singapore.",
    valueFlow: ["Book", "Go", "Enjoy", "Return"],
    itineraryEyebrow: "Sample Itinerary",
    itineraryTitle: "Contoh itinerary trip seharian yang sudah include di paket $100 SGD.",
    itineraryDescription:
      "Ini contoh alur perjalanan yang paling sering dipilih tamu dari Singapore. Rutenya tetap fleksibel dan bisa disesuaikan dengan kebutuhan Anda.",
    itineraryItems: [
      "Include ferry PP",
      "Jemput di Pelabuhan Batam Center",
      "Breakfast: RM Jawa Pacitan",
      "Trip 1: Masjid Agung + Welcome to Batam (foto-foto)",
      "Trip 2: Jembatan Barelang 1 / 2 / 3 (foto-foto)",
      "Lunch: RM Padang / Bakso / Rujak",
      "Trip 3: Nagoya Hill Mall (belanja / oleh-oleh)",
      "Trip 4: Harbourbay (foto-foto)*",
      "Trip 5: Toko oleh-oleh Batam*",
      "Antar ke pelabuhan untuk kembali ke Singapore",
    ],
    itineraryFootnote:
      "*Kalau waktu masih cukup. Bisa juga custom ke tempat yang Anda mau seperti massage, pijat, spa, manicure, atau pedicure.",
    experienceEyebrow: "Experience Batam",
    experienceTitle: "Pilihan pengalaman yang paling sering dicari tamu.",
    experienceDescription:
      "Dipilih untuk perjalanan singkat yang tetap terasa menyenangkan, santai, dan worth it.",
    socialEyebrow: "Pengalaman Tamu Tenanan",
    socialTitle: "Pengalaman tamu yang nyata, bukan janji kosong.",
    socialDescription:
      "Lihat momen perjalanan langsung dari TikTok untuk gambaran suasana trip yang sebenarnya.",
    socialLinkLabel: "Lihat profil TikTok",
    stayEyebrow: "Upgrade Opsional",
    stayTitle: "Pilihan Menginap di Batam",
    stayDescription:
      "Kalau ingin menginap semalam, kami bisa bantu atur private stay yang nyaman untuk Anda.",
    stayHighlight: "Book langsung via WhatsApp untuk harga lebih baik dan penawaran khusus",
    stayBestPrice: "WhatsApp untuk Harga Terbaik",
    stayViewDetails: "Lihat Detail",
    faqEyebrow: "FAQ",
    faqTitle: "Pertanyaan yang paling sering ditanyakan sebelum booking.",
    faqs: [
      {
        question: "Apakah 100 SGD benar-benar all-in?",
        answer:
          "Ya. Paket day trip ini sudah mencakup tiket ferry pulang-pergi, mobil pribadi dengan sopir, itinerary fleksibel, dan local guidance. Biaya makan, spa, belanja, atau aktivitas tambahan dibayar terpisah sesuai pilihan Anda.",
      },
      {
        question: "Bisa atur itinerary sendiri?",
        answer:
          "Bisa. Trip ini fleksibel. Anda bisa fokus ke spa, kuliner, belanja, santai di cafe, atau kombinasi beberapa tempat dalam satu hari.",
      },
      {
        question: "Apakah cocok untuk tamu dari Singapore yang baru pertama kali ke Batam?",
        answer:
          "Sangat cocok. Nilai utamanya memang kenyamanan: semua diatur, transportasi jelas, dan Anda tidak perlu repot cari arah atau susun rencana sendiri.",
      },
      {
        question: "Bagaimana cara booking?",
        answer:
          "Tinggal klik tombol WhatsApp di halaman ini, kirim tanggal rencana perjalanan, lalu Mas Yudi akan balas dengan detail dan konfirmasi ketersediaan.",
      },
    ],
    finalEyebrow: "Ready to Book",
    finalTitle: "Batam yang nyaman dimulai dari satu chat singkat.",
    finalDescription:
      "Hubungi Mas Yudi sekarang untuk cek jadwal, tanya itinerary, dan dapatkan harga terbaik lewat WhatsApp.",
    finalNote: "Fast response",
    floatingCta: "Chat now for best price",
  },
  en: {
    navBook: "Book via WhatsApp",
    heroEyebrow: "Batam Day Trip - From Singapore",
    heroTitle: "Batam Seharian",
    heroHighlight: "",
    heroDescription:
      "A polished, stress-free Batam trip from Singapore. Everything is arranged for you, so you can simply leave, enjoy the day, and return with ease.",
    heroPriceLabel: "$100 SGD / all-in",
    heroIncludesTitle: "Included in the trip",
    heroIncludes: [
      "Return ferry ticket (Singapore ↔ Batam)",
      "Private car + driver",
      "Flexible schedule",
      "Trusted local guide",
    ],
    heroServiceChips: ["Return Ferry", "Private Car", "Flexible Plan", "Local Guide"],
    ctaPrimary: "Book Now via WhatsApp",
    ctaSecondary: "Chat now for best price",
    trustEyebrow: "Trusted Local Expert",
    trustTitle: "Mas Yudi, with 20+ years of Batam-Singapore experience",
    trustBody:
      "Mas Yudi helps guests enjoy Batam with less friction: clear planning, comfortable transport, local recommendations, and quick WhatsApp coordination.",
    trustPoints: [
      "Trusted local expert",
      "Smooth, hassle-free trips",
      "Ideal for solo travelers, couples, families, and small groups",
    ],
    trustStats: [
      { value: "20+", label: "years of experience" },
      { value: "100 SGD", label: "all-in offer" },
      { value: "Fast", label: "WhatsApp response" },
    ],
    valueEyebrow: "What You Get",
    valueTitle: "No hassle, no planning, everything arranged.",
    valueDescription:
      "No need to plan your own route, find transport, or figure out where to go. Just book, go, enjoy Batam, and come back to Singapore comfortably.",
    valueFlow: ["Book", "Go", "Enjoy", "Return"],
    itineraryEyebrow: "Sample Itinerary",
    itineraryTitle: "A sample full-day trip already covered by the 100 SGD package.",
    itineraryDescription:
      "This is a common route guests from Singapore choose. The trip is still flexible and can be adjusted to your preferences.",
    itineraryItems: [
      "Return ferry included",
      "Pick-up at Batam Center Ferry Terminal",
      "Breakfast: RM Jawa Pacitan",
      "Trip 1: Grand Mosque + Welcome to Batam sign (photo stop)",
      "Trip 2: Barelang Bridges 1 / 2 / 3 (photo stop)",
      "Lunch: Padang food / bakso / rujak",
      "Trip 3: Nagoya Hill Mall (shopping / souvenirs)",
      "Trip 4: Harbourbay (photo stop)*",
      "Trip 5: Batam souvenir shop*",
      "Drop-off at the ferry terminal back to Singapore",
    ],
    itineraryFootnote:
      "*If time is still available. The itinerary can also be customized for massage, spa, manicure, pedicure, or other places you want to visit.",
    experienceEyebrow: "Experience Batam",
    experienceTitle: "The experiences guests ask for most.",
    experienceDescription:
      "Curated for short trips that still feel relaxing, premium, and worth the time.",
    socialEyebrow: "Real Customer Experiences",
    socialTitle: "Real guest moments, not generic promises.",
    socialDescription:
      "Watch the featured TikTok videos to get a feel for how the trip actually looks.",
    socialLinkLabel: "View TikTok profile",
    stayEyebrow: "Optional Upgrade",
    stayTitle: "Stay Options in Batam",
    stayDescription:
      "Prefer to stay overnight? We can arrange comfortable private stays for you.",
    stayHighlight: "Book directly via WhatsApp for better price & special deals",
    stayBestPrice: "WhatsApp for Best Price",
    stayViewDetails: "View Details",
    faqEyebrow: "FAQ",
    faqTitle: "Questions people usually ask before booking.",
    faqs: [
      {
        question: "Is 100 SGD really all-in?",
        answer:
          "Yes. The day trip includes return ferry tickets, a private car with driver, a flexible itinerary, and local guidance. Meals, spa bookings, shopping, and optional activities are paid separately based on your choices.",
      },
      {
        question: "Can I customize the itinerary?",
        answer:
          "Yes. The trip is flexible. You can focus on spa time, seafood, shopping, beach relaxation, cafes, or a mix of several stops in one day.",
      },
      {
        question: "Is this good for first-time visitors from Singapore?",
        answer:
          "Absolutely. The core value is convenience: everything is arranged, transportation is handled, and you do not need to figure things out on your own.",
      },
      {
        question: "How do I book?",
        answer:
          "Just tap any WhatsApp button on this page, send your preferred date, and Mas Yudi will reply with availability and the next steps.",
      },
    ],
    finalEyebrow: "Ready to Book",
    finalTitle: "A smoother Batam trip starts with one message.",
    finalDescription:
      "Message Mas Yudi now to check dates, discuss your itinerary, and get the best WhatsApp offer.",
    finalNote: "Fast response",
    floatingCta: "Chat now for best price",
  },
  jv: {
    navBook: "Book liwat WhatsApp",
    heroEyebrow: "Batam Day Trip - From Singapore",
    heroTitle: "Batam Seharian",
    heroHighlight: "",
    heroDescription:
      "Trip menyang Batam saka Singapore sing luwih penak lan ora gawe mumet. Kabeh wis diatur, sampeyan mung perlu mangkat, nikmati dinane, banjur mulih kanthi tentrem.",
    heroPriceLabel: "$100 SGD / all-in",
    heroIncludesTitle: "Wis kalebu",
    heroIncludes: [
      "Tiket Ferry PP (Singapore ↔ Batam)",
      "Mobil + Sopir Pribadi",
      "Jadwal Sak Senengmu",
      "Panduan Lokal Sing Dipercaya",
    ],
    heroServiceChips: ["Ferry PP", "Mobil Pribadi", "Jadwal Fleksibel", "Panduan Lokal"],
    ctaPrimary: "Book Saiki via WhatsApp",
    ctaSecondary: "Chat saiki kanggo rega paling apik",
    trustEyebrow: "Ahli Lokal Sing Dipercaya",
    trustTitle: "Mas Yudi, pengalaman Batam-Singapore luwih saka 20 taun",
    trustBody:
      "Mas Yudi wis biasa ngancani tamu supaya dolan menyang Batam luwih alus lan ora repot: jadwal cetha, transportasi penak, rekomendasi pas, lan respon cepet liwat WhatsApp.",
    trustPoints: [
      "Ahli lokal sing dipercaya",
      "Trip lancar lan ora ribet",
      "Cocog kanggo wong dhewe, pasangan, keluarga, lan rombongan cilik",
    ],
    trustStats: [
      { value: "20+", label: "taun pengalaman" },
      { value: "100 SGD", label: "rega all-in" },
      { value: "Cepet", label: "respon WhatsApp" },
    ],
    valueEyebrow: "Sing Sampeyan Entuk",
    valueTitle: "Ora perlu mumet, ora perlu nyusun rencana dhewe.",
    valueDescription:
      "Sampeyan ora perlu mikir rute, golek transportasi, utawa bingung arep menyang ngendi. Tinggal booking, mangkat, nikmati Batam, banjur bali menyang Singapore kanthi penak.",
    valueFlow: ["Book", "Go", "Enjoy", "Return"],
    itineraryEyebrow: "Conto Itinerary",
    itineraryTitle: "Conto trip sedina sing wis kalebu neng paket $100 SGD.",
    itineraryDescription:
      "Iki salah siji alur perjalanan sing paling kerep dipilih tamu saka Singapore. Nanging jadwale tetep fleksibel lan isa disesuaike karo sing dikarepke.",
    itineraryItems: [
      "Ferry PP wis kalebu",
      "Dijemput neng Pelabuhan Batam Center",
      "Sarapan: RM Jawa Pacitan",
      "Trip 1: Masjid Agung + Welcome to Batam (foto-foto)",
      "Trip 2: Jembatan Barelang 1 / 2 / 3 (foto-foto)",
      "Mangan awan: RM Padang / Bakso / Rujak",
      "Trip 3: Nagoya Hill Mall (belanja / oleh-oleh)",
      "Trip 4: Harbourbay (foto-foto)*",
      "Trip 5: Toko oleh-oleh Batam*",
      "Diantar bali menyang pelabuhan kanggo mulih menyang Singapore",
    ],
    itineraryFootnote:
      "*Yen waktune isih cukup. Uga isa custom menyang panggonan sing dikarepke kaya massage, pijat, spa, manicure, utawa pedicure.",
    experienceEyebrow: "Pengalaman ing Batam",
    experienceTitle: "Pilihan pengalaman sing paling kerep digoleki tamu.",
    experienceDescription:
      "Dipilih kanggo trip sing cekak nanging tetep kerasa santai, apik, lan pantes dinikmati.",
    socialEyebrow: "Pengalaman Tamu Tenanan",
    socialTitle: "Pengalaman tamu tenanan, dudu janji manis wae.",
    socialDescription:
      "Deloken video TikTok sing dipilih supaya sampeyan bisa krasa gambaran trip-ne kaya apa tenan.",
    socialLinkLabel: "Delok profil TikTok",
    stayEyebrow: "Upgrade Opsional",
    stayTitle: "Pilihan Nginep ing Batam",
    stayDescription:
      "Yen pengin nginep sewengi, awake dhewe isa bantu nyiapke private stay sing penak.",
    stayHighlight: "Book langsung liwat WhatsApp supaya entuk rega luwih apik lan penawaran khusus",
    stayBestPrice: "WhatsApp kanggo rega paling apik",
    stayViewDetails: "Delok Detail",
    faqEyebrow: "FAQ",
    faqTitle: "Pitakon sing paling kerep metu sadurunge booking.",
    faqs: [
      {
        question: "Apa 100 SGD kuwi tenan all-in?",
        answer:
          "Iyo. Paket day trip iki wis kalebu tiket ferry bali-pergi, mobil pribadi karo sopir, itinerary fleksibel, lan pandhuan lokal. Kanggo mangan, spa, belanja, utawa aktivitas tambahan dibayar dhewe manut pilihanmu.",
      },
      {
        question: "Apa itinerary isa disesuaike?",
        answer:
          "Isa. Trip iki fleksibel. Sampeyan isa milih fokus spa, kuliner, belanja, santai neng cafe, utawa campuran sawetara panggonan sajrone sedina.",
      },
      {
        question: "Cocog ora kanggo tamu saka Singapore sing sepisanan menyang Batam?",
        answer:
          "Cocog banget. Nilai utamane ya kenyamanan: kabeh wis diatur, transportasi cetha, lan sampeyan ora perlu mikir dhewe bab detail-detail perjalanan.",
      },
      {
        question: "Carane booking piye?",
        answer:
          "Tinggal klik tombol WhatsApp neng halaman iki, kirim tanggal sing dikarepke, banjur Mas Yudi bakal mbales karo detail lan ketersediaane.",
      },
    ],
    finalEyebrow: "Siap Booking",
    finalTitle: "Trip Batam sing luwih penak diwiwiti saka siji chat.",
    finalDescription:
      "Hubungi Mas Yudi saiki kanggo cek jadwal, rembug itinerary, lan entuk penawaran paling apik liwat WhatsApp.",
    finalNote: "Respon cepet",
    floatingCta: "Chat saiki kanggo rega paling apik",
  },
};

const experienceItems = [
  {
    title: {
      id: "Spa & Massage",
      en: "Spa & Massage",
      jv: "Spa & Massage",
    },
    description: {
      id: "Waktu relaksasi yang paling dicari untuk short getaway.",
      en: "The most requested way to unwind on a short getaway.",
      jv: "Pilihan paling kerep digoleki kanggo santai nalika short getaway.",
    },
    icon: "lotus",
  },
  {
    title: {
      id: "Manicure & Pedicure",
      en: "Manicure & Pedicure",
      jv: "Manicure & Pedicure",
    },
    description: {
      id: "Salon pilihan dengan hasil rapi dan harga bersahabat.",
      en: "Well-rated salons with polished results and friendly prices.",
      jv: "Salon pilihan sing rapi asile lan regane isih enak.",
    },
    icon: "spark",
  },
  {
    title: {
      id: "Seafood & Local Food",
      en: "Seafood & Local Food",
      jv: "Seafood & Local Food",
    },
    description: {
      id: "Kuliner Batam yang terasa wajib untuk tamu dari Singapore.",
      en: "Batam food stops that feel essential for visitors from Singapore.",
      jv: "Kuliner Batam sing rasane wajib dicoba kanggo tamu saka Singapore.",
    },
    icon: "dish",
  },
  {
    title: {
      id: "Beach Relaxation",
      en: "Beach Relaxation",
      jv: "Beach Relaxation",
    },
    description: {
      id: "Tempat santai untuk tarik napas, lihat laut, dan slow down.",
      en: "Relaxing stops to breathe, watch the sea, and slow down.",
      jv: "Panggonan santai kanggo ngaso, ndelok segara, lan luwih alon.",
    },
    icon: "wave",
  },
  {
    title: {
      id: "Shopping",
      en: "Shopping",
      jv: "Shopping",
    },
    description: {
      id: "Groceries, kebutuhan harian, dan belanja murah yang praktis.",
      en: "Groceries, essentials, and practical bargain shopping.",
      jv: "Groceries, kebutuhan saben dina, lan belanja murah sing praktis.",
    },
    icon: "bag",
  },
  {
    title: {
      id: "Cafe & Chill Spots",
      en: "Cafe & Chill Spots",
      jv: "Cafe & Chill Spots",
    },
    description: {
      id: "Pilihan tempat duduk santai dengan suasana lebih tenang.",
      en: "Calmer places to sit back and enjoy the atmosphere.",
      jv: "Panggonan sing luwih ayem kanggo lungguh santai lan nikmati suasana.",
    },
    icon: "cup",
  },
  {
    title: {
      id: "Golf (Optional)",
      en: "Golf (Optional)",
      jv: "Golf (Optional)",
    },
    description: {
      id: "Bisa ditambahkan untuk tamu yang ingin itinerary lebih premium.",
      en: "Can be added for guests who want a more premium itinerary.",
      jv: "Isa ditambah kanggo tamu sing pengin itinerary luwih premium.",
    },
    icon: "flag",
  },
];

const tiktokVideos = [
  {
    id: "7629972912337964309",
    label: {
      id: "Video 01",
      en: "Video 01",
      jv: "Video 01",
    },
    url: "https://www.tiktok.com/@tonykukoc98/video/7629972912337964309",
  },
  {
    id: "7628056023663774996",
    label: {
      id: "Video 02",
      en: "Video 02",
      jv: "Video 02",
    },
    url: "https://www.tiktok.com/@tonykukoc98/video/7628056023663774996",
  },
  {
    id: "7625875189586218260",
    label: {
      id: "Video 03",
      en: "Video 03",
      jv: "Video 03",
    },
    url: "https://www.tiktok.com/@tonykukoc98/video/7625875189586218260",
  },
  {
    id: "7571663598263553287",
    label: {
      id: "Video 04",
      en: "Video 04",
      jv: "Video 04",
    },
    url: "https://www.tiktok.com/@tonykukoc98/video/7571663598263553287",
  },
];

const properties = [
  {
    name: "Villa Orchard Park",
    description: {
      id: "Modern private villa dengan smart home features, cocok untuk small group yang ingin stay lebih private.",
      en: "A modern private villa with smart home features, ideal for small groups wanting a more private stay.",
      jv: "Villa pribadi modern nganggo fitur smart home, cocok kanggo rombongan cilik sing pengin nginep luwih private.",
    },
    images: [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-707902787117438266/original/4c840c85-b084-4905-b3b1-0740533d0b9d.jpeg?im_w=1920",
      "https://a0.muscache.com/im/pictures/695f43bc-f6c5-4373-872f-de9110579d1e.jpg?im_w=1920",
    ],
    detailsLink: "https://airbnb.com/h/batamsmarthome",
  },
  {
    name: "Villa Panbil",
    description: {
      id: "Pilihan stay yang luas, nyaman, dan tenang untuk tamu yang ingin istirahat lebih santai.",
      en: "A spacious, comfortable, and quiet stay option for guests who want a more restful overnight trip.",
      jv: "Pilihan stay sing lega, penak, lan ayem kanggo tamu sing pengin istirahat luwih santai.",
    },
    images: [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1279764168921557707/original/f743b329-2506-404c-9598-d715bda03665.jpeg?im_w=1920",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1279764168921557707/original/12be504a-a2a6-42d2-a70e-99f0df0e62a3.jpeg?im_w=1920",
    ],
    detailsLink: "https://airbnb.com/h/villapanbil",
  },
  {
    name: "CitraPlaza Condominium",
    description: {
      id: "Lokasi sentral di Nagoya, praktis untuk shopping, kuliner, dan stay dengan budget yang tetap nyaman.",
      en: "A centrally located stay in Nagoya with easy access to shopping, food, and a more budget-friendly overnight option.",
      jv: "Lokasine sentral neng Nagoya, praktis kanggo shopping, kuliner, lan opsi nginep sing luwih irit nanging tetep penak.",
    },
    images: [
      "https://a0.muscache.com/im/pictures/718d8324-0920-49c6-92fb-f6946ed3a7a2.jpg?im_w=1920",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-838352634510521705/original/62b1bd2a-80d4-49a7-92f0-cf7cb91430ef.jpeg?im_w=1920",
    ],
    detailsLink: "https://airbnb.com/h/citraplazanagoya",
    secondaryLink:
      "https://www.agoda.com/premium-japanese-1br-apartment/hotel/batam-island-id.html?hotel_id=39907120",
  },
];

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getWhatsAppMessage(
  lang: Lang,
  type: "book" | "inquiry" | "ready" | "footer" | "floating",
) {
  const messages = {
    id: {
      book: "Halo Mas Yudi, saya ingin booking Batam Day Trip 100 SGD all-in.",
      inquiry: "Halo Mas Yudi, saya mau tanya detail Batam Day Trip dan itinerary-nya.",
      ready: "Halo Mas Yudi, saya siap booking. Bisa bantu cek jadwal yang tersedia?",
      footer: "Halo Mas Yudi, saya ingin tanya paket Batam Day Trip.",
      floating: "Halo Mas Yudi, saya mau tanya harga terbaik untuk trip Batam.",
    },
    en: {
      book: "Hi Mas Yudi, I would like to book the 100 SGD all-in Batam Day Trip.",
      inquiry: "Hi Mas Yudi, I would like to ask about the Batam Day Trip details and itinerary.",
      ready: "Hi Mas Yudi, I am ready to book. Could you help check the available dates?",
      footer: "Hi Mas Yudi, I would like to ask about the Batam Day Trip package.",
      floating: "Hi Mas Yudi, I would like to ask for the best price for the Batam trip.",
    },
    jv: {
      book: "Halo Mas Yudi, aku arep booking Batam Day Trip 100 SGD all-in.",
      inquiry: "Halo Mas Yudi, aku arep takon detail Batam Day Trip lan itinerary-ne.",
      ready: "Halo Mas Yudi, aku wis siap booking. Iso dibantu cek jadwal sing kasedhiya?",
      footer: "Halo Mas Yudi, aku arep takon paket Batam Day Trip.",
      floating: "Halo Mas Yudi, aku arep takon rega paling apik kanggo trip Batam.",
    },
  };

  return messages[lang][type];
}

function getExperienceMessage(lang: Lang, title: string) {
  if (lang === "en") {
    return `Hi Mas Yudi, I am interested in ${title.toLowerCase()} for my Batam trip.`;
  }

  if (lang === "jv") {
    return `Halo Mas Yudi, aku tertarik karo ${title.toLowerCase()} kanggo trip Batam.`;
  }

  return `Halo Mas Yudi, saya tertarik dengan ${title.toLowerCase()} untuk trip Batam.`;
}

function getPropertyMessage(lang: Lang, propertyName: string) {
  if (lang === "en") {
    return `Hi Mas Yudi, I am interested in ${propertyName}. Could you share the best price and availability?`;
  }

  if (lang === "jv") {
    return `Halo Mas Yudi, aku tertarik karo ${propertyName}. Iso bantu info rega paling apik lan ketersediaane?`;
  }

  return `Halo Mas Yudi, saya tertarik dengan ${propertyName}. Bisa bantu info harga terbaik dan ketersediaannya?`;
}

function Icon({ name }: { name: string }) {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "arrow":
      return (
        <svg {...commonProps}>
          <path d="M5 12h14" />
          <path d="m13 5 7 7-7 7" />
        </svg>
      );
    case "lotus":
      return (
        <svg {...commonProps}>
          <path d="M12 20c-3.2 0-6-2.2-6-5.4 0-2 1.2-3.7 3-4.6.2 2.6 1.7 4 3 4s2.8-1.4 3-4c1.8.9 3 2.6 3 4.6C18 17.8 15.2 20 12 20Z" />
          <path d="M12 14c-1.2 0-2.2-2.2-2.2-4.7C9.8 6.9 12 4 12 4s2.2 2.9 2.2 5.3C14.2 11.8 13.2 14 12 14Z" />
        </svg>
      );
    case "spark":
      return (
        <svg {...commonProps}>
          <path d="m12 3 1.7 4.8L18.5 9l-4.8 1.2L12 15l-1.7-4.8L5.5 9l4.8-1.2L12 3Z" />
          <path d="M19 16.5 20 19l2.5 1-2.5 1L19 23l-1-2.5-2.5-1 2.5-1 1-2.5Z" />
        </svg>
      );
    case "dish":
      return (
        <svg {...commonProps}>
          <path d="M4 13h16" />
          <path d="M6 13a6 6 0 0 1 12 0" />
          <path d="M7 17h10" />
          <path d="M12 5v2" />
        </svg>
      );
    case "wave":
      return (
        <svg {...commonProps}>
          <path d="M3 15c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
          <path d="M4 19c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
        </svg>
      );
    case "bag":
      return (
        <svg {...commonProps}>
          <path d="M6 8h12l-1 11H7L6 8Z" />
          <path d="M9 8a3 3 0 0 1 6 0" />
        </svg>
      );
    case "cup":
      return (
        <svg {...commonProps}>
          <path d="M5 9h10v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" />
          <path d="M15 10h2a2 2 0 1 1 0 4h-2" />
          <path d="M8 4c0 1 1 1.5 1 2.5S8 8 8 9" />
          <path d="M12 4c0 1 1 1.5 1 2.5S12 8 12 9" />
        </svg>
      );
    case "flag":
      return (
        <svg {...commonProps}>
          <path d="M5 20V4" />
          <path d="M5 5h10l-1.5 3L15 11H5" />
        </svg>
      );
    case "ferry":
      return (
        <svg {...commonProps}>
          <path d="M4 16h16" />
          <path d="M6 16 7.5 9h9L18 16" />
          <path d="M10 9V6a2 2 0 0 1 4 0v3" />
        </svg>
      );
    case "car":
      return (
        <svg {...commonProps}>
          <path d="M5 15h14" />
          <path d="m7 15-1-4h12l1 4" />
          <circle cx="8" cy="17.5" r="1.5" />
          <circle cx="16" cy="17.5" r="1.5" />
        </svg>
      );
    case "map":
      return (
        <svg {...commonProps}>
          <path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Z" />
          <path d="M9 4v14" />
          <path d="M15 6v14" />
        </svg>
      );
    case "guide":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="3" />
          <path d="M6 19a6 6 0 0 1 12 0" />
        </svg>
      );
    case "play":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m10 8 6 4-6 4V8Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...commonProps}>
          <path d="M20 12a8 8 0 0 1-11.8 7l-4.2 1 1.1-4A8 8 0 1 1 20 12Z" />
          <path d="M9.7 8.7c-.3-.6-.6-.6-.9-.6h-.7c-.2 0-.6.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3 .8 1.3 2 2.1c1.5 1 2.4 1.2 2.8 1.3.4.1.8 0 1.1-.2.3-.2 1-.9 1.1-1.2.1-.3.1-.6 0-.6-.1-.1-.3-.2-.7-.4l-1.2-.6c-.2-.1-.5-.2-.7.2l-.4.6c-.1.2-.3.2-.6.1s-1-.4-1.9-1.2c-.7-.7-1.2-1.6-1.3-1.8s0-.4.1-.5l.3-.4.2-.3c.1-.2 0-.4 0-.5l-.7-1.7Z" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

export default function Page() {
  const [lang, setLang] = useState<Lang>("jv");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeImages, setActiveImages] = useState<Record<number, number>>({});

  const copy = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="page-shell">
        <header className="topbar">
          <a href="#hero" className="brand">
            Mas Yudi Batam Tour
          </a>

          <div className="topbar-actions">
            <div className="lang-switcher" aria-label="Language switcher">
              {(
                [
                  ["id", "ID"],
                  ["en", "EN"],
                  ["jv", "JV"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={lang === value ? "lang-button is-active" : "lang-button"}
                  onClick={() => setLang(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            <a
              className="ghost-button topbar-button"
              href={buildWhatsAppUrl(getWhatsAppMessage(lang, "book"))}
              target="_blank"
              rel="noreferrer"
            >
              {copy.navBook}
            </a>
          </div>
        </header>

        <main>
          <section className="hero-section" id="hero">
            <div className="container hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">{copy.heroEyebrow}</p>
                <h1 className="hero-title">
                  {copy.heroTitle}
                  {copy.heroHighlight ? <span>{copy.heroHighlight}</span> : null}
                </h1>
                <p className="hero-description">{copy.heroDescription}</p>

                <div className="hero-cta-row">
                  <a
                    className="primary-button"
                    href={buildWhatsAppUrl(getWhatsAppMessage(lang, "book"))}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name="whatsapp" />
                    {copy.ctaPrimary}
                  </a>
                  <p className="cta-note">{copy.finalNote}</p>
                </div>
              </div>

              <div className="hero-card">
                <div className="hero-price-block">
                  <div className="price-line">
                    <span className="currency-full">{copy.heroPriceLabel}</span>
                  </div>
                </div>

                <div className="hero-inclusions">
                  <p className="card-label">{copy.heroIncludesTitle}</p>
                  {copy.heroIncludes.map((item, index) => (
                    <div key={index} className="line-item">
                      <span className="line-mark" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="hero-service-grid">
                  <div className="service-chip">
                    <Icon name="ferry" />
                    <span>{copy.heroServiceChips[0]}</span>
                  </div>
                  <div className="service-chip">
                    <Icon name="car" />
                    <span>{copy.heroServiceChips[1]}</span>
                  </div>
                  <div className="service-chip">
                    <Icon name="map" />
                    <span>{copy.heroServiceChips[2]}</span>
                  </div>
                  <div className="service-chip">
                    <Icon name="guide" />
                    <span>{copy.heroServiceChips[3]}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section-light" id="trust">
            <div className="container trust-layout">
              <div className="section-copy">
                <p className="eyebrow">{copy.trustEyebrow}</p>
                <h2 className="section-title">{copy.trustTitle}</h2>
                <p className="section-description">{copy.trustBody}</p>

                <div className="stack-list">
                  {copy.trustPoints.map((point, index) => (
                    <div key={index} className="line-item">
                      <span className="line-mark" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="stats-panel">
                {copy.trustStats.map((stat, index) => (
                  <div key={index} className="stat-card">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section-dark" id="what-you-get">
            <div className="container value-layout">
              <div className="section-copy">
                <p className="eyebrow light">{copy.valueEyebrow}</p>
                <h2 className="section-title light">{copy.valueTitle}</h2>
                <p className="section-description light">{copy.valueDescription}</p>
              </div>

              <div className="value-card">
                <div className="journey-flow">
                  {copy.valueFlow.map((step, index) => (
                    <div key={`${step}-${index}`} className="journey-step">
                      <span>{step}</span>
                      {index < copy.valueFlow.length - 1 ? <Icon name="arrow" /> : null}
                    </div>
                  ))}
                </div>
                <a
                  className="secondary-button"
                  href={buildWhatsAppUrl(getWhatsAppMessage(lang, "inquiry"))}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="whatsapp" />
                  {copy.ctaSecondary}
                </a>
              </div>
            </div>
          </section>

          <section className="section-light" id="itinerary">
            <div className="container itinerary-layout">
              <div className="section-copy">
                <p className="eyebrow">{copy.itineraryEyebrow}</p>
                <h2 className="section-title">{copy.itineraryTitle}</h2>
                <p className="section-description">{copy.itineraryDescription}</p>
              </div>

              <div className="itinerary-card">
                <div className="itinerary-list">
                  {copy.itineraryItems.map((item, index) => (
                    <div key={index} className="line-item itinerary-item">
                      <span className="line-mark" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="itinerary-footnote">{copy.itineraryFootnote}</p>
                <a
                  className="ghost-button itinerary-button"
                  href={buildWhatsAppUrl(getWhatsAppMessage(lang, "inquiry"))}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="whatsapp" />
                  {copy.ctaSecondary}
                </a>
              </div>
            </div>
          </section>

          <section className="section-light" id="experience">
            <div className="container">
              <div className="section-copy narrow">
                <p className="eyebrow">{copy.experienceEyebrow}</p>
                <h2 className="section-title">{copy.experienceTitle}</h2>
                <p className="section-description">{copy.experienceDescription}</p>
              </div>

              <div className="experience-grid">
                {experienceItems.map((item) => (
                  <article key={item.title.id} className="experience-card">
                    <div className="icon-wrap">
                      <Icon name={item.icon} />
                    </div>
                    <h3>{item.title[lang]}</h3>
                    <p>{item.description[lang]}</p>
                    <a
                      href={buildWhatsAppUrl(getExperienceMessage(lang, item.title[lang]))}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${copy.ctaSecondary} - ${item.title[lang]}`}
                    >
                      {copy.ctaSecondary}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-sand" id="tiktok">
            <div className="container">
              <div className="section-copy narrow">
                <p className="eyebrow">{copy.socialEyebrow}</p>
                <h2 className="section-title">{copy.socialTitle}</h2>
                <p className="section-description">{copy.socialDescription}</p>
              </div>

              <div className="social-grid">
                {tiktokVideos.map((video, index) => (
                  <article key={video.id} className="social-card social-card-embed">
                    <div className="social-card-media social-iframe-wrap">
                      <span className="social-index">0{index + 1}</span>
                      <iframe
                        src={`https://www.tiktok.com/embed/v2/${video.id}`}
                        title={`TikTok video ${index + 1}`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                    <div className="social-card-body">
                      <p>{video.label[lang]}</p>
                      <span>@tonykukoc98</span>
                      <a href={video.url} target="_blank" rel="noreferrer">
                        Watch on TikTok
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <a
                className="text-link"
                href="https://www.tiktok.com/@tonykukoc98"
                target="_blank"
                rel="noreferrer"
              >
                {copy.socialLinkLabel}
              </a>
            </div>
          </section>

          <section className="section-light" id="accommodation">
            <div className="container">
              <div className="section-copy">
                <p className="eyebrow">{copy.stayEyebrow}</p>
                <h2 className="section-title">{copy.stayTitle}</h2>
                <p className="section-description">{copy.stayDescription}</p>
                <p className="highlight-note">{copy.stayHighlight}</p>
              </div>

              <div className="property-grid">
                {properties.map((property, propertyIndex) => {
                  const currentImage = activeImages[propertyIndex] ?? 0;
                  return (
                    <article key={property.name} className="property-card">
                      <div className="property-image-wrap">
                        <Image
                          src={property.images[currentImage]}
                          alt={property.name}
                          fill
                          sizes="(max-width: 799px) 100vw, (max-width: 1099px) 50vw, 33vw"
                          className="property-image"
                        />
                        <div className="property-gallery-nav">
                          {property.images.map((image, imageIndex) => (
                            <button
                              key={image}
                              type="button"
                              className={
                                currentImage === imageIndex
                                  ? "gallery-dot is-active"
                                  : "gallery-dot"
                              }
                              onClick={() =>
                                setActiveImages((prev) => ({
                                  ...prev,
                                  [propertyIndex]: imageIndex,
                                }))
                              }
                              aria-label={`${property.name} image ${imageIndex + 1}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="property-body">
                        <h3>{property.name}</h3>
                        <p>{property.description[lang]}</p>

                        <div className="property-actions">
                          <a
                            className="ghost-button"
                            href={property.detailsLink}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {copy.stayViewDetails}
                          </a>
                          <a
                            className="primary-button"
                            href={buildWhatsAppUrl(getPropertyMessage(lang, property.name))}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Icon name="whatsapp" />
                            {copy.stayBestPrice}
                          </a>
                        </div>

                        {property.secondaryLink ? (
                          <a
                            className="text-link secondary"
                            href={property.secondaryLink}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Agoda
                          </a>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section-sand" id="faq">
            <div className="container faq-layout">
              <div className="section-copy">
                <p className="eyebrow">{copy.faqEyebrow}</p>
                <h2 className="section-title">{copy.faqTitle}</h2>
              </div>

              <div className="faq-list">
                {copy.faqs.map((faq, index) => (
                  <article key={index} className="faq-item">
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={openFaq === index}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <span className={openFaq === index ? "faq-plus is-open" : "faq-plus"}>
                        +
                      </span>
                    </button>
                    <p
                      id={`faq-answer-${index}`}
                      className={openFaq === index ? "faq-answer is-open" : "faq-answer is-hidden"}
                    >
                      {faq.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-dark final-section" id="book">
            <div className="container final-layout">
              <p className="eyebrow light">{copy.finalEyebrow}</p>
              <h2 className="section-title light">{copy.finalTitle}</h2>
              <p className="section-description light">{copy.finalDescription}</p>
              <a
                className="primary-button"
                href={buildWhatsAppUrl(getWhatsAppMessage(lang, "ready"))}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" />
                {copy.ctaPrimary}
              </a>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <div>
              <p className="footer-brand">Mas Yudi Batam Tour</p>
              <p className="footer-copy">Batam, Indonesia</p>
            </div>
            <a
              className="text-link footer-link"
              href={buildWhatsAppUrl(getWhatsAppMessage(lang, "footer"))}
              target="_blank"
              rel="noreferrer"
            >
              +62 811-7090-566
            </a>
          </div>
        </footer>

        <a
          className="floating-wa"
          href={buildWhatsAppUrl(getWhatsAppMessage(lang, "floating"))}
          target="_blank"
          rel="noreferrer"
          aria-label={copy.floatingCta}
        >
          <Icon name="whatsapp" />
          <span>{copy.floatingCta}</span>
        </a>
      </div>
  );
}
