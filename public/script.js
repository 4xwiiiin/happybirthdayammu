/* ==========================================================================
   PERSONALIZATION CONFIG - Edit everything here!
   ========================================================================== */
const CONFIG = {
  recipientName: "AMMU",
  senderName: "With all my love ♡",

  wishes: [
    {
      num: "01",
      text: "May this year bring you gentle mornings, bright afternoons, and dreams that softly come true."
    },
    {
      num: "02",
      text: "You deserve every bit of joy, laughter, and warmth that you so effortlessly give to others."
    },
    {
      num: "03",
      text: "Here's to another year of unforgettable memories, quiet peace, and reasons to smile."
    },
    {
      num: "04",
      text: "Never forget how deeply you are appreciated, celebrated, and loved—today and always."
    }
  ],

  memories: [
    { image: "images/memory-1.jpg", caption: "Golden hour & endless laughs" },
    { image: "images/memory-2.jpg", caption: "Our favorite little café" },
    { image: "images/memory-3.jpg", caption: "Chasing sunsets together" },
    { image: "images/memory-4.jpg", caption: "Silly moments I'll always treasure" },
    { image: "images/memory-5.jpg", caption: "A day full of sunshine" },
    { image: "images/memory-6.jpg", caption: "Here's to many more ♡" }
  ],

  letterText:
    "Happy Birthday! ❤️\n\n" +
    "I don't really know how to put everything into words, but I just want you to know that you are still someone special to me. No matter how much things have changed or how life has taken us in different directions, I genuinely wish nothing but happiness for you🤍. Some people come into our lives and leave behind memories that will always have a big place in our hearts, and you are one i have among those people 🧿🫠.\n\n" +
    "I hope this new chapter of your life brings you all the happiness, peace and success you deserve🧿🫂. I hope you get everything you've been wishing for, achieve all your dreams and find a thousand reasons to smile every single day🥹🤍. Never let anything make you doubt your worth, because you deserve so many beautiful things in life🤍💎.\n\n" +
    "I may not always be a part of your everyday life, and maybe we don't talk like we used to, but that doesn't mean I don't wish the best for you. There will be always my whole heart that wishes to see you happy. I'm genuinely glad 🫠🤍",

  finalSurpriseMessage:
    "Make a wish! May every single dream in your heart come true this year and always. Today you turn 18, and this is your first step towards turning your own dreams into reality. Walk forward with courage and believe in yourself, because your best chapters are just beginning. Happy Birthday! ♡",

  playlist: [
    { title: "Innum Konjam Neram", artist: "A.R. Rahman, Vijay Prakash, Shweta Mohan", composer: "A. R. Rahman", singers: "Vijay Prakash, Shweta Mohan", releaseDate: "May 13, 2013", duration: "5:13", src: "music/A.R. Rahman, Vijay Prakash, Shweta Mohan, Kabilan - Innum Konjam Neram.m4a" },
    { title: "First Sight (Background Score)", artist: "Anirudh Ravichander", composer: "Anirudh Ravichander", singers: "Instrumental (Anirudh Ravichander)", releaseDate: "Sep 5, 2016", duration: "1:39", src: "music/Anirudh Ravichander - First Sight (Background Score).m4a" },
    { title: "Sirikkadhey", artist: "Anirudh Ravichander, Arjun Kanungo", composer: "Anirudh Ravichander", singers: "Anirudh Ravichander, Arjun Kanungo, Srinidhi Venkatesh", releaseDate: "Aug 18, 2016", duration: "4:05", src: "music/Anirudh Ravichander, Arjun Kanungo, Srinidhi Venkatesh, Vignesh Shivan - Sirikkadhey (From Remo ).m4a" },
    { title: "Nenchaadiye", artist: "Ankit Menon, Suhail Koya, Nihal Sadiq", composer: "Ankit Menon", singers: "Nihal Sadiq, Ankit Menon", releaseDate: "Nov 27, 2026", duration: "2:50", src: "music/Ankit Menon, Suhail Koya, Nihal Sadiq - Nenchaadiye (From Prempaatta ).m4a" },
    { title: "Maduraikku", artist: "Benny Dayal, Arcith & Darshana", composer: "A. R. Rahman", singers: "Benny Dayal, Arcith, Darshana", releaseDate: "Oct 2007", duration: "5:23", src: "music/Benny Dayal,Arcith & Darshana - Maduraikku.m4a" },
    { title: "Adiye", artist: "Dhibu Ninan Thomas, Kapil Kapilan", composer: "Dhibu Ninan Thomas", singers: "Kapil Kapilan", releaseDate: "Sep 30, 2021", duration: "4:32", src: "music/Dhibu Ninan Thomas, Kapil Kapilan - Adiye (From Bachelor ).m4a" },
    { title: "Uyirey", artist: "G. V. Prakash, Nakul Abhyankar", composer: "G. V. Prakash Kumar", singers: "Nakul Abhyankar, Ramya Bhat Abhyankar", releaseDate: "Oct 30, 2024", duration: "3:30", src: "music/G. V. Prakash, Nakul Abhyankar, Ramya Bhat Abhyankar, Vivek - Uyirey (From Amaran ) (Tamil).m4a" },
    { title: "Thoominnal", artist: "Haricharan", composer: "Rahul Raj", singers: "Haricharan", releaseDate: "May 13, 2016", duration: "4:55", src: "music/Haricharan - Thoominnal.m4a" },
    { title: "Hey Minnale", artist: "Haricharan, Shweta Mohan", composer: "G. V. Prakash Kumar", singers: "Haricharan, Shweta Mohan", releaseDate: "Oct 4, 2024", duration: "3:49", src: "music/Haricharan, Shweta Mohan, Karthik Netha - Hey Minnale (From Amaran ) (Tamil).m4a" },
    { title: "Vennilave", artist: "Hariharan, Bombay Jayashri", composer: "Harris Jayaraj", singers: "Hariharan, Bombay Jayashri", releaseDate: "Sep 1, 2012", duration: "4:52", src: "music/Hariharan, Bombay Jayashri - Vennilave.m4a" },
    { title: "Vennelave Vennelave", artist: "Hariharan, Sadhana Sargam", composer: "A. R. Rahman", singers: "Hariharan, Sadhana Sargam", releaseDate: "Jan 14, 1997", duration: "5:59", src: "music/Hariharan, Sadhana Sargam - Vennelave Vennelave.m4a" },
    { title: "Neela Maalaakhe", artist: "Jakes Bejoy, Keshav Vinod", composer: "Jakes Bejoy", singers: "Keshav Vinod, Jakes Bejoy", releaseDate: "Aug 2, 2019", duration: "4:36", src: "music/Jakes Bejoy, Keshav Vinod - Neela Maalaakhe.m4a" },
    { title: "Senjudare", artist: "Sai Abhyankkar, Harini, Adesh Krishna", composer: "Sai Abhyankkar", singers: "Sai Abhyankkar, Harini", releaseDate: "Nov 4, 2026", duration: "3:01", src: "music/Sai Abhyankkar, Harini, Adesh Krishna - Senjudare (From O.M Operation Mole ).m4a" },
    { title: "Neeyilla Neram", artist: "Sooraj S Kurup, Harinarayanan BK", composer: "Sooraj S. Kurup", singers: "Sooraj S. Kurup, Harinarayanan BK", releaseDate: "Jun 9, 2019", duration: "3:36", src: "music/Sooraj S Kurup, Harinarayanan BK - Neeyilla Neram.m4a" },
    { title: "Kannil Kannil", artist: "Vishal Chandrashekhar, K.S. Harisankar", composer: "Vishal Chandrashekhar", singers: "K. S. Harisankar, Sinduri Vishal", releaseDate: "Jul 18, 2022", duration: "3:52", src: "music/Vishal Chandrashekhar, K.S. Harisankar, Sinduri Vishal - Kannil Kannil.m4a" }
  ],

  gallery: [
    { thumb: "gallery/thumbs/IMG-20250909-WA0014.webp", image: "gallery/full/IMG-20250909-WA0014.webp", caption: "Photo 1" },
    { thumb: "gallery/thumbs/IMG-20260115-WA0007.webp", image: "gallery/full/IMG-20260115-WA0007.webp", caption: "Photo 2" },
    { thumb: "gallery/thumbs/IMG-20260311-WA0013(1).webp", image: "gallery/full/IMG-20260311-WA0013(1).webp", caption: "Photo 3" },
    { thumb: "gallery/thumbs/IMG-20260311-WA0014.webp", image: "gallery/full/IMG-20260311-WA0014.webp", caption: "Photo 4" },
    { thumb: "gallery/thumbs/IMG20250825104739.webp", image: "gallery/full/IMG20250825104739.webp", caption: "Photo 5" },
    { thumb: "gallery/thumbs/IMG20250825105434.webp", image: "gallery/full/IMG20250825105434.webp", caption: "Photo 6" },
    { thumb: "gallery/thumbs/IMG20251210162921.webp", image: "gallery/full/IMG20251210162921.webp", caption: "Photo 7" },
    { thumb: "gallery/thumbs/IMG20251210162925.webp", image: "gallery/full/IMG20251210162925.webp", caption: "Photo 8" },
    { thumb: "gallery/thumbs/IMG20251229133836.webp", image: "gallery/full/IMG20251229133836.webp", caption: "Photo 9" },
    { thumb: "gallery/thumbs/IMG20251229133837.webp", image: "gallery/full/IMG20251229133837.webp", caption: "Photo 10" },
    { thumb: "gallery/thumbs/IMG20260701173722.webp", image: "gallery/full/IMG20260701173722.webp", caption: "Photo 11" },
    { thumb: "gallery/thumbs/IMG20260701173728.webp", image: "gallery/full/IMG20260701173728.webp", caption: "Photo 12" },
    { thumb: "gallery/thumbs/IMG20260701173747.webp", image: "gallery/full/IMG20260701173747.webp", caption: "Photo 13" },
    { thumb: "gallery/thumbs/IMG20260702161057.webp", image: "gallery/full/IMG20260702161057.webp", caption: "Photo 14" },
    { thumb: "gallery/thumbs/IMG20260702161102.webp", image: "gallery/full/IMG20260702161102.webp", caption: "Photo 15" },
    { thumb: "gallery/thumbs/IMG20260724214633.webp", image: "gallery/full/IMG20260724214633.webp", caption: "Photo 16" },
    { thumb: "gallery/thumbs/IMG20260724214707.webp", image: "gallery/full/IMG20260724214707.webp", caption: "Photo 17" },
    { thumb: "gallery/thumbs/IMG20260724214852.webp", image: "gallery/full/IMG20260724214852.webp", caption: "Photo 18" },
    { thumb: "gallery/thumbs/IMG20260724220342.webp", image: "gallery/full/IMG20260724220342.webp", caption: "Photo 19" },
    { thumb: "gallery/thumbs/IMG20260724220344.webp", image: "gallery/full/IMG20260724220344.webp", caption: "Photo 20" },
    { thumb: "gallery/thumbs/IMG20260726175300.webp", image: "gallery/full/IMG20260726175300.webp", caption: "Photo 21" },
    { thumb: "gallery/thumbs/IMG20260726175301.webp", image: "gallery/full/IMG20260726175301.webp", caption: "Photo 22" },
    { thumb: "gallery/thumbs/IMG20260726175303.webp", image: "gallery/full/IMG20260726175303.webp", caption: "Photo 23" },
    { thumb: "gallery/thumbs/IMG20260726175316.webp", image: "gallery/full/IMG20260726175316.webp", caption: "Photo 24" },
    { thumb: "gallery/thumbs/IMG20260726175318.webp", image: "gallery/full/IMG20260726175318.webp", caption: "Photo 25" },
    { thumb: "gallery/thumbs/IMG20260726175333.webp", image: "gallery/full/IMG20260726175333.webp", caption: "Photo 26" },
    { thumb: "gallery/thumbs/IMG20260726175338.webp", image: "gallery/full/IMG20260726175338.webp", caption: "Photo 27" },
    { thumb: "gallery/thumbs/IMG20260726175602.webp", image: "gallery/full/IMG20260726175602.webp", caption: "Photo 28" },
    { thumb: "gallery/thumbs/IMG20260726175604.webp", image: "gallery/full/IMG20260726175604.webp", caption: "Photo 29" },
    { thumb: "gallery/thumbs/IMG20260726175706.webp", image: "gallery/full/IMG20260726175706.webp", caption: "Photo 30" },
    { thumb: "gallery/thumbs/IMG20260726175710.webp", image: "gallery/full/IMG20260726175710.webp", caption: "Photo 31" },
    { thumb: "gallery/thumbs/IMG20260726175719.webp", image: "gallery/full/IMG20260726175719.webp", caption: "Photo 32" },
    { thumb: "gallery/thumbs/IMG20260726175729.webp", image: "gallery/full/IMG20260726175729.webp", caption: "Photo 33" },
    { thumb: "gallery/thumbs/IMG20260726175731.webp", image: "gallery/full/IMG20260726175731.webp", caption: "Photo 34" },
    { thumb: "gallery/thumbs/IMG20260726175733.webp", image: "gallery/full/IMG20260726175733.webp", caption: "Photo 35" },
    { thumb: "gallery/thumbs/IMG20260726175738.webp", image: "gallery/full/IMG20260726175738.webp", caption: "Photo 36" },
    { thumb: "gallery/thumbs/IMG20260726175739.webp", image: "gallery/full/IMG20260726175739.webp", caption: "Photo 37" },
    { thumb: "gallery/thumbs/IMG20260919161817.webp", image: "gallery/full/IMG20260919161817.webp", caption: "Photo 38" },
    { thumb: "gallery/thumbs/IMG20260919161822.webp", image: "gallery/full/IMG20260919161822.webp", caption: "Photo 39" },
    { thumb: "gallery/thumbs/IMG20260919161836.webp", image: "gallery/full/IMG20260919161836.webp", caption: "Photo 40" },
    { thumb: "gallery/thumbs/IMG20260919161941.webp", image: "gallery/full/IMG20260919161941.webp", caption: "Photo 41" },
    { thumb: "gallery/thumbs/IMG20260919162116.webp", image: "gallery/full/IMG20260919162116.webp", caption: "Photo 42" },
    { thumb: "gallery/thumbs/IMG20260919162119.webp", image: "gallery/full/IMG20260919162119.webp", caption: "Photo 43" },
    { thumb: "gallery/thumbs/IMG20260919162224.webp", image: "gallery/full/IMG20260919162224.webp", caption: "Photo 44" },
    { thumb: "gallery/thumbs/IMG20260919162427.webp", image: "gallery/full/IMG20260919162427.webp", caption: "Photo 45" },
    { thumb: "gallery/thumbs/IMG20260919162459.webp", image: "gallery/full/IMG20260919162459.webp", caption: "Photo 46" },
    { thumb: "gallery/thumbs/IMG20260919162507.webp", image: "gallery/full/IMG20260919162507.webp", caption: "Photo 47" },
    { thumb: "gallery/thumbs/IMG20260919162645.webp", image: "gallery/full/IMG20260919162645.webp", caption: "Photo 48" },
    { thumb: "gallery/thumbs/IMG20260919162652.webp", image: "gallery/full/IMG20260919162652.webp", caption: "Photo 49" },
    { thumb: "gallery/thumbs/IMG20261015195447.webp", image: "gallery/full/IMG20261015195447.webp", caption: "Photo 50" },
    { thumb: "gallery/thumbs/IMG20261015195545.webp", image: "gallery/full/IMG20261015195545.webp", caption: "Photo 51" },
    { thumb: "gallery/thumbs/IMG20261015195558.webp", image: "gallery/full/IMG20261015195558.webp", caption: "Photo 52" },
    { thumb: "gallery/thumbs/IMG20261015195643.webp", image: "gallery/full/IMG20261015195643.webp", caption: "Photo 53" },
    { thumb: "gallery/thumbs/IMG20261015195709.webp", image: "gallery/full/IMG20261015195709.webp", caption: "Photo 54" },
    { thumb: "gallery/thumbs/IMG_20250820_002600_548.webp", image: "gallery/full/IMG_20250820_002600_548.webp", caption: "Photo 55" },
    { thumb: "gallery/thumbs/IMG_20251027_020416_879.webp", image: "gallery/full/IMG_20251027_020416_879.webp", caption: "Photo 56" },
    { thumb: "gallery/thumbs/IMG_20251111_071413_550.webp", image: "gallery/full/IMG_20251111_071413_550.webp", caption: "Photo 57" },
    { thumb: "gallery/thumbs/IMG_20251111_084301_535.webp", image: "gallery/full/IMG_20251111_084301_535.webp", caption: "Photo 58" },
    { thumb: "gallery/thumbs/IMG_20251111_084310_356.webp", image: "gallery/full/IMG_20251111_084310_356.webp", caption: "Photo 59" },
    { thumb: "gallery/thumbs/IMG_20251111_084323_679.webp", image: "gallery/full/IMG_20251111_084323_679.webp", caption: "Photo 60" },
    { thumb: "gallery/thumbs/IMG_20251111_084329_515.webp", image: "gallery/full/IMG_20251111_084329_515.webp", caption: "Photo 61" },
    { thumb: "gallery/thumbs/IMG_20251111_084341_077.webp", image: "gallery/full/IMG_20251111_084341_077.webp", caption: "Photo 62" },
    { thumb: "gallery/thumbs/IMG_20251111_084352_925.webp", image: "gallery/full/IMG_20251111_084352_925.webp", caption: "Photo 63" },
    { thumb: "gallery/thumbs/IMG_20251111_084447_626.webp", image: "gallery/full/IMG_20251111_084447_626.webp", caption: "Photo 64" },
    { thumb: "gallery/thumbs/IMG_20251111_084550_049.webp", image: "gallery/full/IMG_20251111_084550_049.webp", caption: "Photo 65" },
    { thumb: "gallery/thumbs/IMG_20251206_172331.webp", image: "gallery/full/IMG_20251206_172331.webp", caption: "Photo 66" },
    { thumb: "gallery/thumbs/IMG_20251213_082744_747.webp", image: "gallery/full/IMG_20251213_082744_747.webp", caption: "Photo 67" },
    { thumb: "gallery/thumbs/IMG_20260115_144920_041.webp", image: "gallery/full/IMG_20260115_144920_041.webp", caption: "Photo 68" },
    { thumb: "gallery/thumbs/IMG_20260225_231310_774.webp", image: "gallery/full/IMG_20260225_231310_774.webp", caption: "Photo 69" },
    { thumb: "gallery/thumbs/IMG_20260311_200608_827.webp", image: "gallery/full/IMG_20260311_200608_827.webp", caption: "Photo 70" },
    { thumb: "gallery/thumbs/IMG_20260311_200613_125.webp", image: "gallery/full/IMG_20260311_200613_125.webp", caption: "Photo 71" },
    { thumb: "gallery/thumbs/IMG_20260311_200615_686.webp", image: "gallery/full/IMG_20260311_200615_686.webp", caption: "Photo 72" },
    { thumb: "gallery/thumbs/IMG_20260311_200637_747.webp", image: "gallery/full/IMG_20260311_200637_747.webp", caption: "Photo 73" },
    { thumb: "gallery/thumbs/IMG_20260311_200640_214.webp", image: "gallery/full/IMG_20260311_200640_214.webp", caption: "Photo 74" },
    { thumb: "gallery/thumbs/IMG_20260311_200642_669.webp", image: "gallery/full/IMG_20260311_200642_669.webp", caption: "Photo 75" },
    { thumb: "gallery/thumbs/IMG_20260311_200645_148.webp", image: "gallery/full/IMG_20260311_200645_148.webp", caption: "Photo 76" },
    { thumb: "gallery/thumbs/IMG_20260311_200647_354.webp", image: "gallery/full/IMG_20260311_200647_354.webp", caption: "Photo 77" },
    { thumb: "gallery/thumbs/IMG_20260311_200651_482.webp", image: "gallery/full/IMG_20260311_200651_482.webp", caption: "Photo 78" },
    { thumb: "gallery/thumbs/IMG_20260311_200653_969.webp", image: "gallery/full/IMG_20260311_200653_969.webp", caption: "Photo 79" },
    { thumb: "gallery/thumbs/IMG_20260408_095645_079.webp", image: "gallery/full/IMG_20260408_095645_079.webp", caption: "Photo 80" },
    { thumb: "gallery/thumbs/IMG_20260411_174553_693.webp", image: "gallery/full/IMG_20260411_174553_693.webp", caption: "Photo 81" },
    { thumb: "gallery/thumbs/IMG_20260413_095518_643.webp", image: "gallery/full/IMG_20260413_095518_643.webp", caption: "Photo 82" },
    { thumb: "gallery/thumbs/IMG_20260414_110615_889.webp", image: "gallery/full/IMG_20260414_110615_889.webp", caption: "Photo 83" },
    { thumb: "gallery/thumbs/IMG_20260422_184353_673.webp", image: "gallery/full/IMG_20260422_184353_673.webp", caption: "Photo 84" },
    { thumb: "gallery/thumbs/IMG_20260503_183306_197.webp", image: "gallery/full/IMG_20260503_183306_197.webp", caption: "Photo 85" },
    { thumb: "gallery/thumbs/IMG_20260623_142634_339.webp", image: "gallery/full/IMG_20260623_142634_339.webp", caption: "Photo 86" },
    { thumb: "gallery/thumbs/IMG_20261015_202501_563.webp", image: "gallery/full/IMG_20261015_202501_563.webp", caption: "Photo 87" },
    { thumb: "gallery/thumbs/IMG_20261015_202504_277.webp", image: "gallery/full/IMG_20261015_202504_277.webp", caption: "Photo 88" },
    { thumb: "gallery/thumbs/IMG_20261226_212621.webp", image: "gallery/full/IMG_20261226_212621.webp", caption: "Photo 89" },
    { thumb: "gallery/thumbs/IMG_20261226_212659.webp", image: "gallery/full/IMG_20261226_212659.webp", caption: "Photo 90" },
    { thumb: "gallery/thumbs/IMG_20261226_212747.webp", image: "gallery/full/IMG_20261226_212747.webp", caption: "Photo 91" },
    { thumb: "gallery/thumbs/IMG_20261226_212811.webp", image: "gallery/full/IMG_20261226_212811.webp", caption: "Photo 92" },
    { thumb: "gallery/thumbs/Screenshot_2025-10-04-16-14-35-78_1c337646f29875672b5a61192b9010f9.webp", image: "gallery/full/Screenshot_2025-10-04-16-14-35-78_1c337646f29875672b5a61192b9010f9.webp", caption: "Photo 93" },
    { thumb: "gallery/thumbs/Screenshot_2026-09-14-23-52-50-00_1c337646f29875672b5a61192b9010f9.webp", image: "gallery/full/Screenshot_2026-09-14-23-52-50-00_1c337646f29875672b5a61192b9010f9.webp", caption: "Photo 94" },
    { thumb: "gallery/thumbs/Snapchat-1419391725.webp", image: "gallery/full/Snapchat-1419391725.webp", caption: "Photo 95" },
    { thumb: "gallery/thumbs/Snapchat-2050417309.webp", image: "gallery/full/Snapchat-2050417309.webp", caption: "Photo 96" }
  ],

  // Calendar special dates ("MM-DD": "Note")
  calendarEvents: {
    "01-09": "A Date to Cherish\nOn this day, someone truly remarkable was born.",
    "01-19": "Two Unforgettable Days\nTime may move on, but the memories of these two days remain forever.",
    "01-20": "Two Unforgettable Days\nTime may move on, but the memories of these two days remain forever.",
    "12-26": "Today — Celebrating Ammu ♡"
  }
};

/* ==========================================================================
   App Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const PAGE_ORDER = ["home", "wishes", "memories", "letter", "surprise", "playlist", "gallery", "calendar"];
  let currentIndex = 0;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Populate personalized content from CONFIG
  hydrateContent();

  // Initialize subtle floating petals & hearts
  if (!prefersReducedMotion) {
    initFloatingBackground();
  }

  // Navigation listeners
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToPage(btn.dataset.nav);
    });
  });

  const homeCta = document.getElementById("home-cta");
  if (homeCta) {
    homeCta.addEventListener("click", () => goToPage("wishes"));
  }

  // Keyboard navigation (Left / Right arrows, Escape for lightbox)
  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      return;
    }

    if (e.key === "ArrowRight") {
      goToPage(PAGE_ORDER[(currentIndex + 1) % PAGE_ORDER.length]);
    } else if (e.key === "ArrowLeft") {
      goToPage(PAGE_ORDER[(currentIndex - 1 + PAGE_ORDER.length) % PAGE_ORDER.length]);
    }
  });

  // Mobile swipe navigation
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;

      // Only trigger horizontal swipe if it's clearly horizontal
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && currentIndex < PAGE_ORDER.length - 1) {
          goToPage(PAGE_ORDER[currentIndex + 1]);
        } else if (dx > 0 && currentIndex > 0) {
          goToPage(PAGE_ORDER[currentIndex - 1]);
        }
      }
    },
    { passive: true }
  );

  // Page switcher
  function goToPage(pageName) {
    const targetIndex = PAGE_ORDER.indexOf(pageName);
    if (targetIndex === -1) return;
    currentIndex = targetIndex;
    if (pageName === "gallery") renderGalleryIfNeeded();

    document.querySelectorAll(".page").forEach((section) => {
      section.classList.toggle("active", section.dataset.page === pageName);
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      const isActive = link.dataset.nav === pageName;
      link.classList.toggle("active", isActive);
      link.setAttribute("aria-selected", String(isActive));
    });
  }

  let galleryRendered = false;
  function renderGalleryIfNeeded() {
    if (galleryRendered) return;
    galleryRendered = true;
    const galleryGrid = document.getElementById("gallery-grid");
    if (!galleryGrid || !CONFIG.gallery) return;
    galleryGrid.innerHTML = CONFIG.gallery
      .map(
        (item, idx) => `
        <button
          type="button"
          class="gallery-frame"
          data-index="${idx}"
          aria-label="View photo: ${item.caption}"
        >
          <img src="${item.thumb || item.image}" alt="${item.caption}" loading="lazy" decoding="async" />
        </button>
      `
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-frame").forEach((frame) => {
      frame.addEventListener("click", () => {
        openLightboxList(
          CONFIG.gallery.map((g) => ({ thumb: g.thumb, image: g.image, alt: g.caption, caption: "" })),
          Number(frame.dataset.index)
        );
      });
    });
  }

  // Hydrate Home, Wishes, Memories from CONFIG
  function hydrateContent() {
    const homeHeading = document.getElementById("home-heading");
    if (homeHeading && CONFIG.recipientName) {
      homeHeading.innerHTML = `Happy Birthday, <span class="recipient-name">${CONFIG.recipientName}</span>!`;
    }

    // Wishes
    const wishesGrid = document.getElementById("wishes-grid");
    if (wishesGrid) {
      wishesGrid.innerHTML = CONFIG.wishes
        .map(
          (wish) => `
          <article class="wish-card">
            <span class="wish-num" aria-hidden="true">${wish.num}</span>
            <p class="wish-text">${wish.text}</p>
          </article>
        `
        )
        .join("");
    }

    // Memories
    const memoriesGrid = document.getElementById("memories-grid");
    const tilts = ["-2.5deg", "1.8deg", "-1.5deg", "2.2deg", "-2deg", "1.5deg"];
    if (memoriesGrid) {
      memoriesGrid.innerHTML = CONFIG.memories
        .map(
          (mem, idx) => `
          <button
            type="button"
            class="polaroid"
            style="--tilt: ${tilts[idx % tilts.length]}"
            data-img="${mem.image}"
            data-caption="${mem.caption}"
            aria-label="View memory: ${mem.caption}"
          >
            <img src="${mem.image}" alt="${mem.caption}" loading="lazy" />
            <span class="polaroid-caption">${mem.caption}</span>
          </button>
        `
        )
        .join("");

      memoriesGrid.querySelectorAll(".polaroid").forEach((card) => {
        card.addEventListener("click", () => {
          openLightbox(card.dataset.img, card.dataset.caption);
        });
      });
    }

    // Crimson Ribbed & Ivory Card Player
    const playlistList = document.getElementById("playlist-list");
    const amAlbumArt = document.getElementById("am-album-art");
    const ivoryMiniThumb = document.getElementById("ivory-mini-thumb");
    const ivoryHeartBtn = document.getElementById("ivory-heart-btn");
    const playPauseBtn = document.getElementById("play-pause-btn");
    const prevBtn = document.getElementById("prev-track-btn");
    const nextBtn = document.getElementById("next-track-btn");
    const playerTitle = document.getElementById("playlist-heading");
    const playerArtist = document.getElementById("player-track-artist");
    const playerTotal = document.getElementById("player-total-time");
    const progressFill = document.getElementById("player-progress-fill");
    const currentTimeEl = document.getElementById("player-current-time");

    ivoryHeartBtn?.addEventListener("click", () => {
      ivoryHeartBtn.classList.toggle("liked");
    });

    let activeTrackIdx = 0;
    let isPlaying = false;
    let isLoopTrack = false;
    let isShuffle = false;
    const shuffleBtn = document.getElementById("shuffle-btn");
    const loopPlaylistBtn = document.getElementById("loop-playlist-btn");
    const repeatBtn = document.getElementById("repeat-btn");
    const moreBtn = document.getElementById("ivory-more-btn");
    const audio = new Audio();
    audio.preload = "auto";
    const progressTrack = document.querySelector(".ivory-progress-track");

    function formatTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${String(s).padStart(2, "0")}`;
    }

    function updateProgressUI() {
      const total = audio.duration || 0;
      const current = audio.currentTime || 0;
      const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (currentTimeEl) currentTimeEl.textContent = formatTime(current);
    }

    audio.addEventListener("loadedmetadata", () => {
      if (playerTotal && Number.isFinite(audio.duration)) {
        playerTotal.textContent = formatTime(audio.duration);
      }
      if (!document.getElementById("song-info-popup")?.hidden) renderSongInfo();
      updateProgressUI();
    });

    audio.addEventListener("waiting", () => {
      if (isPlaying && currentTimeEl) currentTimeEl.textContent = "...";
    });

    audio.addEventListener("canplay", () => {
      if (isPlaying && audio.paused) {
        audio.play().catch(() => {});
      }
      updateProgressUI();
    });

    audio.addEventListener("timeupdate", updateProgressUI);
    audio.addEventListener("ended", () => {
      if (isLoopTrack) {
        audio.currentTime = 0;
        updateProgressUI();
        setPlayingState(true);
      } else if (isShuffle && CONFIG.playlist.length > 1) {
        let randIdx = activeTrackIdx;
        while (randIdx === activeTrackIdx) {
          randIdx = Math.floor(Math.random() * CONFIG.playlist.length);
        }
        selectTrack(randIdx, true);
      } else {
        selectTrack(activeTrackIdx + 1, true);
      }
    });

    loopPlaylistBtn?.addEventListener("click", () => {
      isLoopTrack = !isLoopTrack;
      audio.loop = isLoopTrack;
      loopPlaylistBtn.classList.toggle("active", isLoopTrack);
      loopPlaylistBtn.setAttribute("aria-pressed", String(isLoopTrack));
    });

    repeatBtn?.addEventListener("click", () => {
      audio.currentTime = 0;
      updateProgressUI();
      setPlayingState(true);
    });

    shuffleBtn?.addEventListener("click", () => {
      isShuffle = !isShuffle;
      shuffleBtn.classList.toggle("active", isShuffle);
      shuffleBtn.setAttribute("aria-pressed", String(isShuffle));
    });

    moreBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const popup = document.getElementById("song-info-popup");
      if (!popup) return;
      const shouldOpen = popup.hidden;
      if (shouldOpen) renderSongInfo();
      popup.hidden = !shouldOpen;
      moreBtn.setAttribute("aria-expanded", String(shouldOpen));
    });

    function renderSongInfo() {
      const track = CONFIG.playlist?.[activeTrackIdx];
      if (!track) return;
      const infoTitle = document.getElementById("info-title");
      const infoComposer = document.getElementById("info-composer");
      const infoSingers = document.getElementById("info-singers");
      const infoRelease = document.getElementById("info-release");
      const infoDuration = document.getElementById("info-duration");
      if (infoTitle) infoTitle.textContent = track.title;
      if (infoComposer) infoComposer.textContent = track.composer || "—";
      if (infoSingers) infoSingers.textContent = track.singers || track.artist || "—";
      if (infoRelease) infoRelease.textContent = track.releaseDate || "—";
      if (infoDuration) {
        infoDuration.textContent = Number.isFinite(audio.duration) ? formatTime(audio.duration) : (track.duration || "—");
      }
    }

    function closeSongInfo() {
      const popup = document.getElementById("song-info-popup");
      if (popup && !popup.hidden) {
        popup.hidden = true;
        moreBtn?.setAttribute("aria-expanded", "false");
      }
    }

    document.getElementById("song-info-close")?.addEventListener("click", closeSongInfo);
    document.getElementById("song-info-popup")?.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", closeSongInfo);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSongInfo();
    });

    progressTrack?.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
      updateProgressUI();
    });

    function selectTrack(idx, autoPlay = true) {
      if (!CONFIG.playlist || !CONFIG.playlist.length) return;
      activeTrackIdx = (idx + CONFIG.playlist.length) % CONFIG.playlist.length;
      const track = CONFIG.playlist[activeTrackIdx];

      if (amAlbumArt && CONFIG.memories?.[activeTrackIdx % CONFIG.memories.length]) {
        const imgSrc = CONFIG.memories[activeTrackIdx % CONFIG.memories.length].image;
        amAlbumArt.src = imgSrc;
        if (ivoryMiniThumb) ivoryMiniThumb.src = imgSrc;
      }
      if (playerTitle) playerTitle.textContent = track.title;
      if (playerArtist) playerArtist.textContent = track.artist;
      if (playerTotal) playerTotal.textContent = track.duration || "0:00";
      if (progressFill) progressFill.style.width = "0%";
      if (currentTimeEl) currentTimeEl.textContent = "0:00";

      if (track.src) {
        audio.pause();
        audio.src = encodeURI(track.src);
      } else {
        audio.removeAttribute("src");
      }

      playlistList?.querySelectorAll(".playlist-track").forEach((el, i) => {
        el.classList.toggle("playing", i === activeTrackIdx);
      });

      if (!document.getElementById("song-info-popup")?.hidden) renderSongInfo();

      if (autoPlay) setPlayingState(true);
    }

    function setPlayingState(playing) {
      isPlaying = playing;
      if (playPauseBtn) playPauseBtn.textContent = playing ? "❚❚" : "▶";
      if (playing && audio.src) {
        if (currentTimeEl && audio.readyState < 3) currentTimeEl.textContent = "...";
        audio.play().catch((err) => {
          if (err?.name !== "AbortError") {
            isPlaying = false;
            if (playPauseBtn) playPauseBtn.textContent = "▶";
            updateProgressUI();
          }
        });
      } else {
        audio.pause();
      }
    }

    if (playlistList && CONFIG.playlist) {
      playlistList.innerHTML = CONFIG.playlist
        .map(
          (track, idx) => `
          <li class="playlist-track ${idx === 0 ? "playing" : ""}" data-index="${idx}">
            <span class="track-num">${String(idx + 1).padStart(2, "0")}</span>
            <div class="track-info">
              <span class="track-title">${track.title}</span>
              <span class="track-artist">${track.artist}</span>
            </div>
            <span class="track-duration">${track.duration}</span>
          </li>
        `
        )
        .join("");

      playlistList.querySelectorAll(".playlist-track").forEach((item) => {
        item.addEventListener("click", () => {
          selectTrack(Number(item.dataset.index), true);
        });
      });

      selectTrack(0, false);
    }

    playPauseBtn?.addEventListener("click", () => setPlayingState(!isPlaying));
    prevBtn?.addEventListener("click", () => selectTrack(activeTrackIdx - 1, true));
    nextBtn?.addEventListener("click", () => selectTrack(activeTrackIdx + 1, true));

    // Gallery is rendered lazily when the Gallery tab is opened (see renderGalleryIfNeeded)

    // Calendar (January 2027 only)
    const calGrid = document.getElementById("calendar-grid");
    const calMonthLabel = document.getElementById("cal-month-label");
    const calNote = document.getElementById("calendar-note");

    if (calGrid && calMonthLabel) {
      const viewYear = 2027;
      const viewMonth = 0; // January
      const monthName = "January";
      let selectedKey = null;

      function renderCalendar() {
        calMonthLabel.textContent = `${monthName} ${viewYear}`;
        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const cells = [];

        for (let i = 0; i < firstDay; i++) {
          cells.push(`<span class="calendar-day empty" aria-hidden="true"></span>`);
        }

        for (let d = 1; d <= daysInMonth; d++) {
          const key = `01-${String(d).padStart(2, "0")}`;
          const hasEvent = Boolean(CONFIG.calendarEvents?.[key]);
          const isSpecial = d === 9;
          const isRedRound = d === 19 || d === 20;
          const isSelected = key === selectedKey;
          const classes = [
            "calendar-day",
            hasEvent ? "has-event" : "",
            isSpecial ? "is-special-love" : "",
            isRedRound ? "is-red-round" : "",
            isSelected ? "selected" : ""
          ].filter(Boolean).join(" ");

          cells.push(
            `<button type="button" class="${classes}" data-key="${key}" data-day="${d}" aria-label="${monthName} ${d}, ${viewYear}">${d}</button>`
          );
        }

        calGrid.innerHTML = cells.join("");

        calGrid.querySelectorAll(".calendar-day[data-key]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedKey = btn.dataset.key;
            calGrid.querySelectorAll(".calendar-day").forEach((el) => el.classList.remove("selected"));
            btn.classList.add("selected");
            const note = CONFIG.calendarEvents?.[selectedKey];
            if (calNote) {
              if (note) {
                const lines = note.split("\n");
                calNote.innerHTML = lines.length > 1
                  ? `<strong>${lines[0]}</strong><span>${lines.slice(1).join(" ")}</span>`
                  : note;
              } else {
                calNote.textContent = `${monthName} ${btn.dataset.day}, ${viewYear}`;
              }
            }
          });
        });
      }

      renderCalendar();
    }
  }

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let lightboxItems = [];
  let lightboxIndex = 0;

  function renderLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.alt || item.caption || "";
    lightboxCaption.textContent = item.caption || "";
    lightboxCaption.hidden = !item.caption;
    if (lightboxPrev) lightboxPrev.disabled = lightboxIndex <= 0;
    if (lightboxNext) lightboxNext.disabled = lightboxIndex >= lightboxItems.length - 1;
  }

  function openLightbox(src, caption) {
    lightboxItems = [{ image: src, caption }];
    lightboxIndex = 0;
    renderLightbox();
    lightbox.hidden = false;
  }

  function openLightboxList(items, index) {
    lightboxItems = items;
    lightboxIndex = index;
    renderLightbox();
    lightbox.hidden = false;
  }

  function stepLightbox(delta) {
    const next = lightboxIndex + delta;
    if (next < 0 || next >= lightboxItems.length) return;
    lightboxIndex = next;
    renderLightbox();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));

  // Download currently open full-size photo as JPG (iOS Web Share API, direct download on Android/Desktop)
  const lightboxDownload = document.getElementById("lightbox-download");
  async function convertBlobToJpg(blob) {
    if (blob.type === "image/jpeg" || blob.type === "image/jpg") return blob;
    const imgUrl = URL.createObjectURL(blob);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = imgUrl;
      });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.94));
    } finally {
      URL.revokeObjectURL(imgUrl);
    }
  }

  lightboxDownload?.addEventListener("click", async (e) => {
    e.stopPropagation();
    const item = lightboxItems[lightboxIndex];
    if (!item?.image) return;

    lightboxDownload.disabled = true;
    try {
      const res = await fetch(encodeURI(item.image));
      const rawBlob = await res.blob();
      const jpgBlob = await convertBlobToJpg(rawBlob);
      const baseName = item.image.split("/").pop().replace(/\.[^.]+$/, "");
      const fileName = `${baseName}.jpg`;

      const isIOS =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      if (isIOS && navigator.canShare && navigator.share) {
        const file = new File([jpgBlob], fileName, { type: "image/jpeg" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file] });
          return;
        }
      }

      const url = URL.createObjectURL(jpgBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      if (err?.name !== "AbortError") {
        console.error("Photo download failed:", err);
      }
    } finally {
      lightboxDownload.disabled = false;
    }
  });
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);

  // Letter Envelope Interaction
  const envelopeBtn = document.getElementById("envelope-btn");
  const letterBody = document.getElementById("letter-body");
  const letterSignature = document.getElementById("letter-signature");
  let letterOpened = false;

  envelopeBtn?.addEventListener("click", () => {
    if (letterOpened) return;
    letterOpened = true;
    envelopeBtn.classList.add("opened");
    envelopeBtn.setAttribute("aria-expanded", "true");

    const lines = CONFIG.letterText.split("\n");
    letterBody.innerHTML = lines
      .map((line) => `<p class="letter-line">${line}</p>`)
      .join("");

    const lineEls = letterBody.querySelectorAll(".letter-line");
    lineEls.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("visible");
      }, prefersReducedMotion ? 0 : 250 + i * 320);
    });

    setTimeout(() => {
      letterSignature.textContent = CONFIG.senderName;
    }, prefersReducedMotion ? 0 : 250 + lineEls.length * 320);
  });

  // Surprise Page: Blow out candles + Confetti & Petal Burst
  const surpriseBtn = document.getElementById("surprise-btn");
  const candlesEl = document.getElementById("cake-candles");
  const finalMsgEl = document.getElementById("final-message");
  let surpriseTriggered = false;

  surpriseBtn?.addEventListener("click", () => {
    if (!surpriseTriggered) {
      surpriseTriggered = true;
      candlesEl?.classList.add("blown-out");
      finalMsgEl.textContent = CONFIG.finalSurpriseMessage;
      finalMsgEl.hidden = false;
    }
    if (!prefersReducedMotion) {
      launchConfetti();
    }
  });

  // Floating Petals & Hearts Background
  function initFloatingBackground() {
    const container = document.getElementById("floating-bg");
    if (!container) return;
    const symbols = ["🌸", "♡", "✿", "❀"];
    const count = 14;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floating-particle";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${Math.random() * 100}vw`;
      span.style.fontSize = `${0.85 + Math.random() * 0.9}rem`;
      span.style.animationDuration = `${10 + Math.random() * 10}s`;
      span.style.animationDelay = `${Math.random() * 8}s`;
      container.appendChild(span);
    }
  }

  // Confetti & Petal Burst Canvas
  function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#f48fb1", "#ffd6e0", "#fff4ee", "#f8bbd0", "#e07693", "#ffe082"];
    const pieces = Array.from({ length: 90 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 10 - 3,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22; // gravity
        p.rot += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });

      frame++;
      if (frame < 140) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }
});
