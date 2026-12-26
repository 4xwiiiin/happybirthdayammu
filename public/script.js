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
    "On your special day, I just want you to know...\n" +
    "You are kind, you are beautiful, you are enough.\n" +
    "Thank you for being you and for making life brighter just by existing.\n" +
    "I hope all your dreams come true and you always feel loved, today and always. ♡\n" +
    "Happy Birthday once again! With lots of love,",

  finalSurpriseMessage:
    "Make a wish! May every single dream in your heart come true this year and always. Happy Birthday! ♡",

  playlist: [
    { title: "Sirikkadhey", artist: "Anirudh Ravichander, Arjun Kanungo", composer: "Anirudh Ravichander", singers: "Anirudh Ravichander, Arjun Kanungo, Srinidhi Venkatesh", releaseDate: "Aug 18, 2016", duration: "4:06", src: "music/Anirudh Ravichander, Arjun Kanungo, Srinidhi Venkatesh, Vignesh Shivan - Sirikkadhey (From Remo ).m4a" },
    { title: "Nenchaadiye", artist: "Ankit Menon, Suhail Koya, Nihal Sadiq", composer: "Ankit Menon", singers: "Nihal Sadiq, Ankit Menon", releaseDate: "Nov 27, 2026", duration: "2:51", src: "music/Ankit Menon, Suhail Koya, Nihal Sadiq - Nenchaadiye (From Prempaatta ).m4a" },
    { title: "Maduraikku", artist: "Benny Dayal, Arcith & Darshana", composer: "A. R. Rahman", singers: "Benny Dayal, Arcith, Darshana", releaseDate: "Oct 2007", duration: "5:24", src: "music/Benny Dayal,Arcith & Darshana - Maduraikku.m4a" },
    { title: "Adiye", artist: "Dhibu Ninan Thomas, Kapil Kapilan", composer: "Dhibu Ninan Thomas", singers: "Kapil Kapilan", releaseDate: "Sep 30, 2021", duration: "4:32", src: "music/Dhibu Ninan Thomas, Kapil Kapilan - Adiye (From Bachelor ).m4a" },
    { title: "Vennilave", artist: "Hariharan, Bombay Jayashri", composer: "Harris Jayaraj", singers: "Hariharan, Bombay Jayashri", releaseDate: "Sep 1, 2012", duration: "4:53", src: "music/Hariharan, Bombay Jayashri - Vennilave.m4a" },
    { title: "Vennelave Vennelave", artist: "Hariharan, Sadhana Sargam", composer: "A. R. Rahman", singers: "Hariharan, Sadhana Sargam", releaseDate: "Jan 14, 1997", duration: "6:00", src: "music/Hariharan, Sadhana Sargam - Vennelave Vennelave.m4a" },
    { title: "Senjudare", artist: "Sai Abhyankkar, Harini, Adesh Krishna", composer: "Sai Abhyankkar", singers: "Sai Abhyankkar, Harini", releaseDate: "Nov 4, 2026", duration: "3:01", src: "music/Sai Abhyankkar, Harini, Adesh Krishna - Senjudare (From O.M Operation Mole ).m4a" },
    { title: "First Sight (Background Score)", artist: "Anirudh Ravichander", composer: "Anirudh Ravichander", singers: "Instrumental (Anirudh Ravichander)", releaseDate: "Sep 5, 2016", duration: "1:30", src: "music/Anirudh Ravichander - First Sight (Background Score).m4a" },
    { title: "Uyirey", artist: "G. V. Prakash, Nakul Abhyankar", composer: "G. V. Prakash Kumar", singers: "Nakul Abhyankar, Ramya Bhat Abhyankar", releaseDate: "Oct 30, 2024", duration: "3:25", src: "music/G. V. Prakash, Nakul Abhyankar, Ramya Bhat Abhyankar, Vivek - Uyirey (From Amaran ) (Tamil).m4a" },
    { title: "Neeyilla Neram", artist: "Sooraj S Kurup, Harinarayanan BK", composer: "Sooraj S. Kurup", singers: "Sooraj S. Kurup, Harinarayanan BK", releaseDate: "Jun 9, 2019", duration: "3:30", src: "music/Sooraj S Kurup, Harinarayanan BK - Neeyilla Neram.m4a" },
    { title: "Hey Minnale", artist: "Haricharan, Shweta Mohan", composer: "G. V. Prakash Kumar", singers: "Haricharan, Shweta Mohan", releaseDate: "Oct 4, 2024", duration: "3:35", src: "music/Haricharan, Shweta Mohan, Karthik Netha - Hey Minnale (From Amaran ) (Tamil).m4a" },
    { title: "Kannil Kannil", artist: "Vishal Chandrashekhar, K.S. Harisankar", composer: "Vishal Chandrashekhar", singers: "K. S. Harisankar, Sinduri Vishal", releaseDate: "Jul 18, 2022", duration: "3:40", src: "music/Vishal Chandrashekhar, K.S. Harisankar, Sinduri Vishal - Kannil Kannil.m4a" },
    { title: "Neela Maalaakhe", artist: "Jakes Bejoy, Keshav Vinod", composer: "Jakes Bejoy", singers: "Keshav Vinod, Jakes Bejoy", releaseDate: "Aug 2, 2019", duration: "4:00", src: "music/Jakes Bejoy, Keshav Vinod - Neela Maalaakhe.m4a" },
    { title: "Thoominnal", artist: "Haricharan", composer: "Rahul Raj", singers: "Haricharan", releaseDate: "May 13, 2016", duration: "4:05", src: "music/Haricharan - Thoominnal.m4a" },
    { title: "Innum Konjam Neram", artist: "A.R. Rahman, Vijay Prakash, Shweta Mohan", composer: "A. R. Rahman", singers: "Vijay Prakash, Shweta Mohan", releaseDate: "May 13, 2013", duration: "4:15", src: "music/A.R. Rahman, Vijay Prakash, Shweta Mohan, Kabilan - Innum Konjam Neram.m4a" }
  ],

  gallery: Array.from({ length: 54 }, (_, i) => ({
    image: `images/memory-${(i % 6) + 1}.svg`,
    caption: `Photo ${i + 1}`
  })),

  // Calendar special dates ("MM-DD": "Note")
  calendarEvents: {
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

    document.querySelectorAll(".page").forEach((section) => {
      section.classList.toggle("active", section.dataset.page === pageName);
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      const isActive = link.dataset.nav === pageName;
      link.classList.toggle("active", isActive);
      link.setAttribute("aria-selected", String(isActive));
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

    // Gallery
    const galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid && CONFIG.gallery) {
      galleryGrid.innerHTML = CONFIG.gallery
        .map(
          (item, idx) => `
          <button
            type="button"
            class="gallery-frame"
            data-index="${idx}"
            aria-label="View photo: ${item.caption}"
          >
            <img src="${item.image}" alt="${item.caption}" loading="lazy" />
          </button>
        `
        )
        .join("");

      galleryGrid.querySelectorAll(".gallery-frame").forEach((frame) => {
        frame.addEventListener("click", () => {
          openLightboxList(CONFIG.gallery, Number(frame.dataset.index));
        });
      });
    }

    // Calendar
    const calGrid = document.getElementById("calendar-grid");
    const calMonthLabel = document.getElementById("cal-month-label");
    const calNote = document.getElementById("calendar-note");
    const calPrevBtn = document.getElementById("cal-prev-btn");
    const calNextBtn = document.getElementById("cal-next-btn");

    if (calGrid && calMonthLabel) {
      const today = new Date();
      let viewYear = today.getFullYear();
      let viewMonth = today.getMonth();
      let selectedKey = `${String(viewMonth + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      function renderCalendar() {
        calMonthLabel.textContent = `${monthNames[viewMonth]} ${viewYear}`;
        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const cells = [];

        for (let i = 0; i < firstDay; i++) {
          cells.push(`<span class="calendar-day empty" aria-hidden="true"></span>`);
        }

        for (let d = 1; d <= daysInMonth; d++) {
          const key = `${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const isToday =
            d === today.getDate() &&
            viewMonth === today.getMonth() &&
            viewYear === today.getFullYear();
          const hasEvent = Boolean(CONFIG.calendarEvents?.[key]);
          const isSelected = key === selectedKey;
          const classes = [
            "calendar-day",
            isToday ? "is-today" : "",
            hasEvent ? "has-event" : "",
            isSelected ? "selected" : ""
          ].filter(Boolean).join(" ");

          cells.push(
            `<button type="button" class="${classes}" data-key="${key}" data-day="${d}" aria-label="${monthNames[viewMonth]} ${d}, ${viewYear}">${d}</button>`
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
              calNote.textContent = note
                ? `${monthNames[viewMonth]} ${btn.dataset.day}: ${note}`
                : `${monthNames[viewMonth]} ${btn.dataset.day}, ${viewYear}`;
            }
          });
        });

        const initialNote = CONFIG.calendarEvents?.[selectedKey];
        if (calNote && initialNote && Number(selectedKey.split("-")[0]) - 1 === viewMonth) {
          calNote.textContent = `${monthNames[viewMonth]} ${Number(selectedKey.split("-")[1])}: ${initialNote}`;
        }
      }

      calPrevBtn?.addEventListener("click", () => {
        viewMonth--;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear--;
        }
        renderCalendar();
      });

      calNextBtn?.addEventListener("click", () => {
        viewMonth++;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear++;
        }
        renderCalendar();
      });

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
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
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
