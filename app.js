(function () {
  var cfg = window.EAGLE_SITE_CONFIG || {};

  var THEME_META = {
    sunlit: { name: "Sunlit Editorial", uiImg: "assets/images/ui-sunlit.jpg" },
    nordic: { name: "Nordic Mist", uiImg: "assets/images/ui-nordic.jpg" },
    championship: { name: "Championship Pro", uiImg: "assets/images/ui-championship.jpg" },
    clubhouse: { name: "Classic Clubhouse", uiImg: "assets/images/ui-clubhouse.jpg" }
  };

  var BIOMES = [
    {
      id: "emerald_pines", name: "Emerald Pines", climate: "Temperate",
      obstacle: "Grand Clubhouse Arch",
      dayImg: "assets/images/biomes/emerald_pines_day.jpg",
      nightImg: "assets/images/biomes/emerald_pines_night.jpg",
      desc: "Sunlit pine fairways, timber bridges, sparkling fountains, and classic resort charm—the ideal home for your flagship clubhouse.",
      trackIndex: 0
    },
    {
      id: "red_rock_gulch", name: "Red Rock Gulch", climate: "Arid",
      obstacle: "Walking-Beam Derrick",
      dayImg: "assets/images/biomes/red_rock_gulch_day.jpg",
      nightImg: "assets/images/biomes/red_rock_gulch_night.jpg",
      desc: "Sun-baked canyon mesas, saguaro cacti, desert boardwalks, and sweeping switchbacks under crisp western skies.",
      trackIndex: 0
    },
    {
      id: "skullbone_cove", name: "Skullbone Cove", climate: "Tropical",
      obstacle: "Skullbone Anchor Gate",
      dayImg: "assets/images/biomes/skullbone_cove_day.jpg",
      nightImg: "assets/images/biomes/skullbone_cove_night.jpg",
      desc: "Sandy pirate beaches, turquoise lagoons, swaying palms, wrecked galleons, and swinging anchor gates.",
      trackIndex: 1
    },
    {
      id: "emerald_ziggurat", name: "Emerald Ziggurat", climate: "Tropical",
      obstacle: "Ziggurat Sun Pendulum",
      dayImg: "assets/images/biomes/emerald_ziggurat_day.jpg",
      nightImg: "assets/images/biomes/emerald_ziggurat_night.jpg",
      desc: "Moss-draped limestone ruins, ancient waterfalls, fire braziers, and carved guardian landmarks deep in the jungle.",
      trackIndex: 1
    },
    {
      id: "bayou_bog", name: "Bayou Bog", climate: "Temperate",
      obstacle: "Bayou Paddlewheel Gate",
      dayImg: "assets/images/biomes/bayou_bog_day.jpg",
      nightImg: "assets/images/biomes/bayou_bog_night.jpg",
      desc: "Lantern-lit cypress boardwalks, misty marsh ponds, ironwork bridges, and bluesy evening atmosphere.",
      trackIndex: 1
    },
    {
      id: "north_pole_pines", name: "North Pole Pines", climate: "Alpine",
      obstacle: "Alpine Gondola Gate",
      dayImg: "assets/images/biomes/north_pole_pines_day.jpg",
      nightImg: "assets/images/biomes/north_pole_pines_night.jpg",
      desc: "Crisp snowfall, frosted evergreens, ice-slick greens, warm lodge glow, and sleigh-bell ambience.",
      trackIndex: 3
    },
    {
      id: "ravenwood_manor", name: "Ravenwood Manor", climate: "Gothic",
      obstacle: "Belfry Pendulum",
      dayImg: "assets/images/biomes/ravenwood_manor_day.jpg",
      nightImg: "assets/images/biomes/ravenwood_manor_night.jpg",
      desc: "Wrought-iron estate lanes, glowing jack-o'-lanterns, twilight mist, and spooky swinging bell towers.",
      trackIndex: 2
    },
    {
      id: "cyberglow_arena", name: "CyberGlow Arena", climate: "Night UV",
      obstacle: "Prism Splitter",
      dayImg: "assets/images/biomes/cyberglow_arena_day.jpg",
      nightImg: "assets/images/biomes/cyberglow_arena_night.jpg",
      desc: "Electric neon grid floors, glowing flamingos and crystals, holographic rails, and synthwave outrun energy.",
      trackIndex: 2
    },
    {
      id: "sugar_rush_valley", name: "Sugar Rush Valley", climate: "Candy",
      obstacle: "Peppermint Carousel",
      dayImg: "assets/images/biomes/sugar_rush_valley_day.jpg",
      nightImg: "assets/images/biomes/sugar_rush_valley_night.jpg",
      desc: "Pastel confectionery lanes, spinning peppermint carousels, whimsical props, and playful parade vibes.",
      trackIndex: 0
    },
    {
      id: "magma_ridge_caldera", name: "Magma Ridge Caldera", climate: "Volcano",
      obstacle: "Obsidian Forge Gate",
      dayImg: "assets/images/biomes/magma_ridge_caldera_day.jpg",
      nightImg: "assets/images/biomes/magma_ridge_caldera_night.jpg",
      desc: "Charred basalt ridges, glowing lava fissures, volcanic cups, and roaring ember gates.",
      trackIndex: 2
    },
    {
      id: "sakura_zen_gardens", name: "Sakura Zen Gardens", climate: "Zen",
      obstacle: "Shishi-Odoshi Gate",
      dayImg: "assets/images/biomes/sakura_zen_gardens_day.jpg",
      nightImg: "assets/images/biomes/sakura_zen_gardens_night.jpg",
      desc: "Drifting cherry blossoms, koi ponds, stone lanterns, crimson torii arches, and tranquil bamboo tippers.",
      trackIndex: 3
    },
    {
      id: "lunar_crater_station", name: "Lunar Crater Station", climate: "Space",
      obstacle: "Astro Gimbal Ring",
      dayImg: "assets/images/biomes/lunar_crater_station_day.jpg",
      nightImg: "assets/images/biomes/lunar_crater_station_night.jpg",
      desc: "Low-gravity sci-fi fairways, ceramic domes, orbital boost rings, and starlit crater horizons.",
      trackIndex: 2
    },
    {
      id: "grand_free_build", name: "Grand Free Build", climate: "Sandbox",
      obstacle: "Every Asset Unlocked",
      dayImg: "assets/images/biomes/grand_free_build_day.jpg",
      nightImg: "assets/images/biomes/grand_free_build_night.jpg",
      desc: "Wide-open blank canvas tailored for limitless crazy-golf experiments, blueprints, and shareable mod courses.",
      trackIndex: 0
    }
  ];

  var TRACKS = [
    { title: "Clubhouse Welcome", sub: "Main Menu & Clubhouse Theme", tag: "Clubhouse", src: "assets/audio/clubhouse_main_menu.ogg" },
    { title: "Skullbone Cove Calypso", sub: "Tropical Pirate Biome", tag: "Biome", src: "assets/audio/biome_skullbone_cove.ogg" },
    { title: "CyberGlow Outrun", sub: "Night UV Arena Biome", tag: "Synth", src: "assets/audio/biome_cyberglow_arena.ogg" },
    { title: "Sakura Zen Reflection", sub: "Cherry-Blossom Garden Biome", tag: "Zen", src: "assets/audio/biome_sakura_zen_gardens.ogg" }
  ];

  var POSTS = Array.isArray(window.EAGLE_CONTENT_POSTS) ? window.EAGLE_CONTENT_POSTS : [];
  var NEWS_ITEMS = POSTS.length > 0
    ? POSTS.slice(0, 4).map(function (p) {
        return { slug: p.slug, tag: p.tag, date: p.version || p.date, title: p.title, body: p.excerpt };
      })
    : [
        { slug: "", tag: "NEW", date: "v1.0.4", title: "4 Selectable Modern UI Themes", body: "Switch live between Sunlit Editorial, Nordic Mist, Championship Pro, and Classic Clubhouse in Settings." }
      ];

  var CHANGELOG_ITEMS = Array.isArray(window.EAGLE_CONTENT_CHANGELOG)
    ? window.EAGLE_CONTENT_CHANGELOG.map(function (rel) {
        return { version: rel.version, date: rel.date, title: rel.title, bullets: rel.highlights || [] };
      })
    : [];

  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2800);
  }

  function applyTheme(themeKey, persist) {
    var key = THEME_META[themeKey] ? themeKey : "sunlit";
    document.documentElement.setAttribute("data-theme", key);
    if (persist) {
      try { localStorage.setItem("eagle_ui_theme", key); } catch (e) {}
    }
    var btns = document.querySelectorAll("[data-theme-set]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-theme-set") === key);
    }
    var meta = THEME_META[key];
    var stageUi = document.getElementById("stage-img-ui");
    if (stageUi) stageUi.src = meta.uiImg;
    var pillarArch = document.getElementById("pillar-architect-img");
    if (pillarArch) pillarArch.src = meta.uiImg;
    var stageCaption = document.getElementById("stage-caption");
    if (stageCaption) stageCaption.textContent = "Matching theme: " + meta.name;
  }

  // Initial theme sync
  var currentTheme = document.documentElement.getAttribute("data-theme") || "sunlit";
  applyTheme(currentTheme, false);

  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-set"), true);
    });
  });

  // Wire config links (Steam Wishlist / Discord / Press contact)
  var heroVer = document.getElementById("hero-version");
  if (heroVer && cfg.latestVersion) heroVer.textContent = cfg.latestVersion;
  var pressStatus = document.getElementById("press-status");
  if (pressStatus && cfg.releaseStatus) {
    pressStatus.textContent = cfg.releaseStatus + (cfg.latestVersion ? " (" + cfg.latestVersion + ")" : "");
  }
  var pressContact = document.getElementById("press-contact");
  if (pressContact && cfg.pressEmail) pressContact.textContent = cfg.pressEmail;

  document.querySelectorAll("[data-config-link]").forEach(function (el) {
    var key = el.getAttribute("data-config-link");
    var url = cfg[key] || "";
    var label = el.getAttribute("data-label") || "Link";
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        showToast(label + " coming soon — wire URL in site-config.js");
      });
    }
  });

  // Copy-to-clipboard buttons (press.html)
  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!target) return;
      var text = target.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast("Copied to clipboard");
        }).catch(function () {
          showToast("Select text to copy");
        });
      } else {
        showToast("Select text to copy");
      }
    });
  });

  // Hero Day / Night / UI Stage toggle
  var stageBadge = document.getElementById("stage-badge");
  var stageImgs = {
    day: document.getElementById("stage-img-day"),
    night: document.getElementById("stage-img-night"),
    ui: document.getElementById("stage-img-ui")
  };
  var stageLabels = {
    day: "Sunny Day · Resort View",
    night: "Night Golf · UV Glow",
    ui: "Live In-Game UI Preview"
  };
  document.querySelectorAll("[data-stage-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-stage-mode");
      document.querySelectorAll("[data-stage-mode]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      Object.keys(stageImgs).forEach(function (k) {
        if (stageImgs[k]) stageImgs[k].classList.toggle("is-visible", k === mode);
      });
      if (stageBadge) stageBadge.textContent = stageLabels[mode] || "";
    });
  });

  // 13-Biome Explorer
  var biomePills = document.getElementById("biome-pills");
  var biomeImg = document.getElementById("biome-img");
  var biomeTitle = document.getElementById("biome-title");
  var biomeClimate = document.getElementById("biome-climate");
  var biomeObstacle = document.getElementById("biome-obstacle");
  var biomeDesc = document.getElementById("biome-desc");
  var biomePlayBtn = document.getElementById("biome-play-btn");
  var activeBiomeIdx = 0;
  var activeBiomeTime = "day";

  function selectBiome(idx) {
    activeBiomeIdx = idx;
    var b = BIOMES[idx];
    if (biomeImg) {
      biomeImg.src = activeBiomeTime === "night" ? b.nightImg : b.dayImg;
      biomeImg.alt = b.name + " (" + (activeBiomeTime === "night" ? "Night Golf" : "Day") + ") preview";
    }
    if (biomeTitle) biomeTitle.textContent = b.name;
    if (biomeClimate) biomeClimate.textContent = b.climate;
    if (biomeObstacle) biomeObstacle.textContent = b.obstacle;
    if (biomeDesc) biomeDesc.textContent = b.desc;
    if (biomePills) {
      biomePills.querySelectorAll(".biome-pill").forEach(function (p, i) {
        p.classList.toggle("active", i === idx);
      });
    }
  }

  document.querySelectorAll("[data-biome-time]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeBiomeTime = btn.getAttribute("data-biome-time") === "night" ? "night" : "day";
      document.querySelectorAll("[data-biome-time]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      selectBiome(activeBiomeIdx);
    });
  });

  if (biomePills) {
    BIOMES.forEach(function (b, idx) {
      var pill = document.createElement("button");
      pill.type = "button";
      pill.className = "biome-pill" + (idx === 0 ? " active" : "");
      pill.textContent = b.name;
      pill.addEventListener("click", function () { selectBiome(idx); });
      biomePills.appendChild(pill);
    });
  }

  // Soundtrack Player
  var audio = document.getElementById("ost-audio");
  var ostTitle = document.getElementById("ost-title");
  var ostSub = document.getElementById("ost-sub");
  var ostToggle = document.getElementById("ost-toggle");
  var ostMute = document.getElementById("ost-mute");
  var ostPrev = document.getElementById("ost-prev");
  var ostNext = document.getElementById("ost-next");
  var ostFill = document.getElementById("ost-fill");
  var ostProgress = document.getElementById("ost-progress");
  var ostCur = document.getElementById("ost-cur");
  var ostDur = document.getElementById("ost-dur");
  var eqBars = document.getElementById("eq-bars");
  var ostList = document.getElementById("ost-track-list");
  var trackIdx = 0;

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function loadTrack(idx, autoPlay) {
    trackIdx = (idx + TRACKS.length) % TRACKS.length;
    var t = TRACKS[trackIdx];
    if (ostTitle) ostTitle.textContent = t.title;
    if (ostSub) ostSub.textContent = t.sub;
    if (audio) {
      audio.src = t.src;
      audio.load();
      if (autoPlay) {
        audio.play().catch(function () {
          showToast("Click Play Preview to start audio");
        });
      }
    }
    if (ostFill) ostFill.style.width = "0%";
    if (ostCur) ostCur.textContent = "0:00";
    if (ostDur) ostDur.textContent = "0:00";
    if (ostList) {
      ostList.querySelectorAll(".track-row").forEach(function (r, i) {
        r.classList.toggle("active", i === trackIdx);
      });
    }
  }

  if (ostList && audio) {
    TRACKS.forEach(function (t, i) {
      var row = document.createElement("button");
      row.type = "button";
      row.className = "track-row" + (i === 0 ? " active" : "");
      row.innerHTML = '<span class="track-row-meta"><span class="track-row-title">' + t.title +
        '</span><span class="track-row-sub">' + t.sub + '</span></span>' +
        '<span class="track-row-tag">' + t.tag + '</span>';
      row.addEventListener("click", function () { loadTrack(i, true); });
      ostList.appendChild(row);
    });

    loadTrack(0, false);

    ostToggle.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().catch(function () { showToast("Audio playback blocked by browser"); });
      } else {
        audio.pause();
      }
    });
    ostPrev.addEventListener("click", function () { loadTrack(trackIdx - 1, true); });
    ostNext.addEventListener("click", function () { loadTrack(trackIdx + 1, true); });
    ostMute.addEventListener("click", function () {
      audio.muted = !audio.muted;
      ostMute.textContent = audio.muted ? "Unmute" : "Mute";
    });
    ostProgress.addEventListener("click", function (ev) {
      if (!isFinite(audio.duration) || audio.duration <= 0) return;
      var rect = ostProgress.getBoundingClientRect();
      var frac = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      audio.currentTime = frac * audio.duration;
    });
    audio.addEventListener("play", function () {
      ostToggle.textContent = "Pause";
      eqBars.classList.add("is-playing");
    });
    audio.addEventListener("pause", function () {
      ostToggle.textContent = "Play Preview";
      eqBars.classList.remove("is-playing");
    });
    audio.addEventListener("timeupdate", function () {
      if (!isFinite(audio.duration) || audio.duration <= 0) return;
      ostFill.style.width = ((audio.currentTime / audio.duration) * 100).toFixed(1) + "%";
      ostCur.textContent = fmtTime(audio.currentTime);
      ostDur.textContent = fmtTime(audio.duration);
    });
    audio.addEventListener("ended", function () {
      loadTrack(trackIdx + 1, true);
    });
    if (biomePlayBtn) {
      biomePlayBtn.addEventListener("click", function () {
        var b = BIOMES[activeBiomeIdx];
        loadTrack(b.trackIndex, true);
        var section = document.getElementById("soundtrack");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  // News / Changelog Tabs
  var newsGrid = document.getElementById("news-grid");
  function renderUpdates(mode) {
    if (!newsGrid) return;
    newsGrid.innerHTML = "";
    if (mode === "changelog") {
      CHANGELOG_ITEMS.forEach(function (rel) {
        var card = document.createElement("article");
        card.className = "news-card";
        var bullets = rel.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");
        card.innerHTML = '<div class="news-card-head"><span class="chip chip-gold">' + rel.version +
          '</span><span class="time-label">' + rel.date + '</span></div>' +
          '<h3>' + rel.title + '</h3><ul>' + bullets + '</ul>';
        newsGrid.appendChild(card);
      });
    } else {
      NEWS_ITEMS.forEach(function (item) {
        var card = document.createElement(item.slug ? "a" : "article");
        card.className = "news-card" + (item.slug ? " news-card-link" : "");
        if (item.slug) card.href = "blog.html?post=" + encodeURIComponent(item.slug);
        card.innerHTML = '<div class="news-card-head"><span class="chip">' + item.tag +
          '</span><span class="time-label">' + item.date + '</span></div>' +
          '<h3>' + item.title + '</h3><p>' + item.body + '</p>';
        newsGrid.appendChild(card);
      });
    }
  }
  renderUpdates("news");
  document.querySelectorAll("[data-news-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-news-tab]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      renderUpdates(btn.getAttribute("data-news-tab"));
    });
  });

  // Lightbox Modal
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCaption = document.getElementById("lightbox-caption");
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var lbIdx = 0;

  function openLightbox(idx) {
    if (!lightbox || galleryItems.length === 0) return;
    lbIdx = (idx + galleryItems.length) % galleryItems.length;
    var el = galleryItems[lbIdx];
    lbImg.src = el.getAttribute("data-full");
    lbImg.alt = el.getAttribute("data-caption") || "";
    lbCaption.textContent = el.getAttribute("data-caption") || "";
    lightbox.classList.add("open");
  }
  function closeLightbox() {
    if (lightbox) lightbox.classList.remove("open");
  }
  galleryItems.forEach(function (el, i) {
    el.addEventListener("click", function () { openLightbox(i); });
  });
  if (lightbox) {
    document.getElementById("lb-prev").addEventListener("click", function () { openLightbox(lbIdx - 1); });
    document.getElementById("lb-next").addEventListener("click", function () { openLightbox(lbIdx + 1); });
    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (ev) { if (ev.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", function (ev) {
      if (!lightbox.classList.contains("open")) return;
      if (ev.key === "Escape") closeLightbox();
      if (ev.key === "ArrowLeft") openLightbox(lbIdx - 1);
      if (ev.key === "ArrowRight") openLightbox(lbIdx + 1);
    });
  }

  // =========================================================================
  // Blog Page (blog.html)
  // =========================================================================
  var blogListView = document.getElementById("blog-list-view");
  var blogArticleView = document.getElementById("blog-article-view");
  var blogArticleContent = document.getElementById("blog-article-content");
  var blogFeatured = document.getElementById("blog-featured");
  var blogGrid = document.getElementById("blog-grid");
  var blogCats = document.getElementById("blog-categories");
  var blogSearch = document.getElementById("blog-search");
  var blogEmpty = document.getElementById("blog-empty");
  var blogHero = document.getElementById("blog-hero");

  if (blogListView && blogGrid && POSTS.length > 0) {
    var activeCategory = "All";
    var searchTerm = "";
    var categories = ["All"];
    POSTS.forEach(function (p) {
      if (p.category && categories.indexOf(p.category) === -1) categories.push(p.category);
    });

    function escHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function updateUrlPost(slug) {
      try {
        var url = new URL(window.location.href);
        if (slug) url.searchParams.set("post", slug);
        else url.searchParams.delete("post");
        history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {}
    }

    function showArticle(slug) {
      var idx = -1;
      for (var i = 0; i < POSTS.length; i++) {
        if (POSTS[i].slug === slug) { idx = i; break; }
      }
      if (idx < 0) { showBlogList(); return; }
      var post = POSTS[idx];
      var prev = idx > 0 ? POSTS[idx - 1] : null;
      var next = idx < POSTS.length - 1 ? POSTS[idx + 1] : null;

      var paragraphsHtml = (post.paragraphs || []).map(function (p) { return "<p>" + escHtml(p) + "</p>"; }).join("");
      var highlightsHtml = (post.highlights && post.highlights.length > 0)
        ? '<div class="article-highlights"><h3>Highlights</h3><ul>' +
          post.highlights.map(function (h) { return "<li>" + escHtml(h) + "</li>"; }).join("") +
          '</ul></div>'
        : "";

      var navHtml = '<div class="article-nav">' +
        (prev ? '<button class="article-nav-btn" type="button" data-open-post="' + escHtml(prev.slug) + '"><span class="fact-label">Newer Post</span><strong>' + escHtml(prev.title) + '</strong></button>' : '<div></div>') +
        (next ? '<button class="article-nav-btn is-next" type="button" data-open-post="' + escHtml(next.slug) + '"><span class="fact-label">Older Post</span><strong>' + escHtml(next.title) + '</strong></button>' : '<div></div>') +
        '</div>';

      blogArticleContent.innerHTML =
        '<div class="article-topbar">' +
          '<button class="btn btn-secondary btn-sm" type="button" id="article-back-btn">&larr; All Posts</button>' +
          '<button class="btn btn-secondary btn-sm" type="button" id="article-share-btn">Copy Share Link</button>' +
        '</div>' +
        '<div class="post-meta-row">' +
          '<span class="chip chip-gold">' + escHtml(post.category || post.tag) + '</span>' +
          '<span class="chip">' + escHtml(post.version) + '</span>' +
          '<span>' + escHtml(post.date) + ' · ' + escHtml(post.readTime) + '</span>' +
        '</div>' +
        '<h2 style="margin-top:14px;font-size:clamp(1.6rem,2.8vw,2.3rem);">' + escHtml(post.title) + '</h2>' +
        '<div class="article-cover"><img src="' + escHtml(post.coverImg) + '" alt="' + escHtml(post.coverAlt || post.title) + '"></div>' +
        '<div class="article-prose">' + paragraphsHtml + '</div>' +
        highlightsHtml +
        navHtml;

      blogListView.style.display = "none";
      if (blogHero) blogHero.style.display = "none";
      blogArticleView.style.display = "block";
      updateUrlPost(slug);
      window.scrollTo({ top: 0, behavior: "smooth" });

      document.getElementById("article-back-btn").addEventListener("click", showBlogList);
      document.getElementById("article-share-btn").addEventListener("click", function () {
        var shareUrl = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () { showToast("Post link copied!"); }).catch(function () { showToast("Copy the URL from your address bar"); });
        } else {
          showToast("Copy the URL from your address bar");
        }
      });
      blogArticleContent.querySelectorAll("[data-open-post]").forEach(function (btn) {
        btn.addEventListener("click", function () { showArticle(btn.getAttribute("data-open-post")); });
      });
    }

    function showBlogList() {
      blogArticleView.style.display = "none";
      if (blogHero) blogHero.style.display = "";
      blogListView.style.display = "";
      updateUrlPost("");
      renderBlogList();
    }

    function renderBlogList() {
      var q = searchTerm.trim().toLowerCase();
      var filtered = POSTS.filter(function (p) {
        var catOk = activeCategory === "All" || p.category === activeCategory;
        if (!catOk) return false;
        if (!q) return true;
        var hay = (p.title + " " + p.excerpt + " " + p.category + " " + p.version + " " + (p.highlights || []).join(" ")).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      blogFeatured.innerHTML = "";
      blogGrid.innerHTML = "";

      if (filtered.length === 0) {
        blogEmpty.style.display = "block";
        return;
      }
      blogEmpty.style.display = "none";

      var gridPosts = filtered;
      if (activeCategory === "All" && !q) {
        var fp = filtered[0];
        var feat = document.createElement("article");
        feat.className = "surface-card featured-post";
        feat.innerHTML =
          '<div class="featured-post-media"><img src="' + escHtml(fp.coverImg) + '" alt="' + escHtml(fp.coverAlt || fp.title) + '"></div>' +
          '<div class="featured-post-body">' +
            '<div class="post-meta-row">' +
              '<span class="chip chip-gold">Featured · ' + escHtml(fp.category) + '</span>' +
              '<span class="chip">' + escHtml(fp.version) + '</span>' +
              '<span>' + escHtml(fp.date) + ' · ' + escHtml(fp.readTime) + '</span>' +
            '</div>' +
            '<h2>' + escHtml(fp.title) + '</h2>' +
            '<p>' + escHtml(fp.excerpt) + '</p>' +
            '<div style="margin-top:6px;"><span class="btn btn-primary btn-sm">Read Full Devlog &rarr;</span></div>' +
          '</div>';
        feat.addEventListener("click", function () { showArticle(fp.slug); });
        blogFeatured.appendChild(feat);
        gridPosts = filtered.slice(1);
      }

      gridPosts.forEach(function (p) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "surface-card blog-card";
        card.innerHTML =
          '<div class="blog-card-media"><img src="' + escHtml(p.coverImg) + '" alt="' + escHtml(p.coverAlt || p.title) + '"></div>' +
          '<div class="blog-card-body">' +
            '<div class="post-meta-row">' +
              '<span class="chip">' + escHtml(p.category) + '</span>' +
              '<span class="chip chip-gold">' + escHtml(p.version) + '</span>' +
              '<span>' + escHtml(p.date) + '</span>' +
            '</div>' +
            '<h3>' + escHtml(p.title) + '</h3>' +
            '<p>' + escHtml(p.excerpt) + '</p>' +
            '<div class="blog-card-footer"><span>' + escHtml(p.readTime) + '</span><span>Read &rarr;</span></div>' +
          '</div>';
        card.addEventListener("click", function () { showArticle(p.slug); });
        blogGrid.appendChild(card);
      });
    }

    if (blogCats) {
      categories.forEach(function (cat) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-pill" + (cat === "All" ? " active" : "");
        btn.textContent = cat;
        btn.addEventListener("click", function () {
          activeCategory = cat;
          blogCats.querySelectorAll(".filter-pill").forEach(function (b) { b.classList.toggle("active", b === btn); });
          renderBlogList();
        });
        blogCats.appendChild(btn);
      });
    }

    if (blogSearch) {
      blogSearch.addEventListener("input", function () {
        searchTerm = blogSearch.value || "";
        renderBlogList();
      });
    }

    var urlPost = new URLSearchParams(window.location.search).get("post");
    if (urlPost) showArticle(urlPost);
    else renderBlogList();
  }

  // =========================================================================
  // Roadmap Page (roadmap.html)
  // =========================================================================
  var rmBoard = document.getElementById("roadmap-board");
  var rmStats = document.getElementById("roadmap-stats");
  var rmAreas = document.getElementById("roadmap-areas");
  var rmUpdated = document.getElementById("roadmap-updated");
  var rmData = window.EAGLE_ROADMAP;

  if (rmBoard && rmData && Array.isArray(rmData.columns)) {
    if (rmUpdated && rmData.lastUpdated) rmUpdated.textContent = rmData.lastUpdated;

    var activeArea = "All Areas";
    var areas = ["All Areas"];
    rmData.columns.forEach(function (col) {
      (col.items || []).forEach(function (item) {
        if (item.area && areas.indexOf(item.area) === -1) areas.push(item.area);
      });
    });

    if (rmStats) {
      rmStats.innerHTML = rmData.columns.map(function (col) {
        return '<div class="surface-card rm-stat status-' + col.id + '">' +
          '<span class="rm-stat-num">' + (col.items || []).length + '</span>' +
          '<span class="rm-stat-label">' + col.label + '</span>' +
        '</div>';
      }).join("");
    }

    function renderRoadmap() {
      rmBoard.innerHTML = "";
      rmData.columns.forEach(function (col) {
        var visibleItems = (col.items || []).filter(function (it) {
          return activeArea === "All Areas" || it.area === activeArea;
        });
        var colEl = document.createElement("section");
        colEl.className = "surface-card rm-col status-" + col.id;

        var itemsHtml = visibleItems.map(function (it) {
          var progHtml = (typeof it.progress === "number")
            ? '<div class="rm-progress">' +
                '<div class="rm-progress-row"><span>Progress</span><span>' + it.progress + '%</span></div>' +
                '<div class="rm-progress-track"><div class="rm-progress-fill" style="width:' + Math.max(0, Math.min(100, it.progress)) + '%"></div></div>' +
              '</div>'
            : "";
          return '<article class="rm-card">' +
            '<div class="rm-card-tags">' +
              '<span class="chip">' + it.area + '</span>' +
              '<span class="chip chip-gold">' + it.milestone + '</span>' +
            '</div>' +
            '<h4>' + it.title + '</h4>' +
            '<p>' + it.summary + '</p>' +
            progHtml +
          '</article>';
        }).join("");

        if (!itemsHtml) {
          itemsHtml = '<p style="margin:6px 0;font-size:0.84rem;color:var(--text-muted);">No items in this area.</p>';
        }

        colEl.innerHTML =
          '<div class="rm-col-head">' +
            '<div><div class="rm-col-title">' + col.label + '</div><div class="rm-col-sub">' + col.subtitle + '</div></div>' +
            '<span class="rm-count">' + visibleItems.length + '</span>' +
          '</div>' +
          '<div class="rm-items">' + itemsHtml + '</div>';
        rmBoard.appendChild(colEl);
      });
    }

    if (rmAreas) {
      areas.forEach(function (area) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-pill" + (area === "All Areas" ? " active" : "");
        btn.textContent = area;
        btn.addEventListener("click", function () {
          activeArea = area;
          rmAreas.querySelectorAll(".filter-pill").forEach(function (b) { b.classList.toggle("active", b === btn); });
          renderRoadmap();
        });
        rmAreas.appendChild(btn);
      });
    }

    document.querySelectorAll("[data-rm-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-rm-view");
        document.querySelectorAll("[data-rm-view]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        rmBoard.classList.toggle("is-list", mode === "list");
      });
    });

    renderRoadmap();
  }
})();
