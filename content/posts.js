// Single-source News, Devlogs & Patch Notes for Eagle! MiniGolf Architect.
// How to add a post:
// 1. Copy one object inside EAGLE_CONTENT_POSTS and paste it at the TOP of the list.
// 2. Give it a unique slug, title, date, category, coverImg, excerpt, paragraphs, and highlights.
// 3. Save locally or commit directly on GitHub.com — GitHub Pages / Firebase updates automatically.

window.EAGLE_CONTENT_POSTS = [
  {
    slug: "scenery-expansion-over-course-and-ui-polish",
    tag: "NEW",
    category: "Patch Notes",
    date: "Dec 31, 2026",
    version: "v1.0.5",
    readTime: "3 min read",
    title: "89 New Scenery Props, Over-Course Tunnels, UI Opacity & Cloud Bug Reports",
    excerpt: "Our biggest art and polish pass yet: 77 new themed props, 12 hero statues and fountains, 22 Over-Course roofs and tunnels, UI Opacity controls, resizable News, and a verified Windows 11 release build.",
    coverImg: "assets/images/ui-sunlit.jpg",
    coverAlt: "Eagle! MiniGolf Architect v1.0.5 scenery expansion and polished UI",
    paragraphs: [
      "Every biome just received a major decorative upgrade: 77 brand-new themed scenery props refined across three concept-to-3D polish passes, plus 6 hero statues and 6 hero fountains—all brought to life with Tier 4 ambient, wind, and water animations. To keep the expanded catalog effortless to browse, the Scenery dock now uses a 2-axis Theme × Type filter layout with 338 freshly baked studio-slate thumbnails.",
      "We also introduced the Over-Course layer: 22 roof, tunnel, cave, and arch pieces that place directly over fairways, tees, cups, curves, and banked turns without obstructing 1st-Person or Tycoon play. Deleting one is just as clean—your first Bulldoze removes only the overhead piece, Undo restores it, and a second Bulldoze clears the track beneath.",
      "On the UI and platform side, Settings -> Display now features a live UI Opacity scale (40%–100%) with automatic High Contrast and Extra High Contrast readability floors, and the Main Menu News & Change Log card can be dragged and resized with a one-click reset. Our Cloud Run Bug Reporter is now wired up alongside mandatory fields, automatic PII scrubbing, and draft EULA/Privacy documentation—and CyberGlow Arena's night windmill UV lighting has been fixed.",
      "Finally, we shipped our verified Windows 11 Release Export: 877 MB uncompressed (389 MB zipped), averaging 255.3 FPS at 4K across 4 dense 18-hole courses with peak 1.32 GB VRAM and 2.31 GB RAM on our RX 9070 XT test rig, backed by 856/856 unit tests, 204/204 headless QA assertions, and a 20-year economy soak."
    ],
    highlights: [
      "89 new 3-iteration-polished models (77 themed props, 6 statues, 6 fountains) + 22 Over-Course tunnels/roofs & 2-axis Theme × Type Scenery UI.",
      "UI Opacity scale (40%–100%) with HC/XHC floors, resizable Main Menu News & Change Log card & 4-theme contrast/popup fixes.",
      "Live Cloud Run Bug Reporter with mandatory fields & PII scrubbing, CyberGlow night windmill UV fix, and verified Win11 export (877 MB / 389 MB zip, 255 FPS @ 4K)."
    ]
  },
  {
    slug: "four-ui-themes-and-fast-boot",
    tag: "NEW",
    category: "Devlog",
    date: "Dec 30, 2026",
    version: "v1.0.4",
    readTime: "3 min read",
    title: "4 Live UI Themes, Faster Boot & White-Theme Polish",
    excerpt: "Switch instantaneously between Sunlit Editorial, Nordic Mist, Championship Pro, and Classic Clubhouse—with cold boot 6× faster and crisp WCAG contrast across every dock.",
    coverImg: "assets/images/ui-sunlit.jpg",
    coverAlt: "Sunlit Editorial UI theme live inside Architect Mode",
    paragraphs: [
      "After testing three modern UI directions alongside the original dark slate interface, we shipped all four presets live inside Settings -> Display. Whether you prefer the warm editorial clubhouse feel of Sunlit Editorial, frosted spruce glass in Nordic Mist, bold broadcast contrast in Championship Pro, or the classic navy HUD, every panel updates live without a restart.",
      "Benchmarking across all modes also uncovered redundant theme rebuilds during cold startup and accessibility toggles. Eliminating those rebuilds cut cold boot from 25.88s down to 4.12s (6.3× faster) and sped up theme switching by 59–79× while keeping 722/722 visible labels in Sunlit Editorial above 4.5:1 WCAG AA contrast.",
      "You can preview all four visual styles right here on the website using the top-bar switcher—and the site persists your choice across the Overview, Blog, Roadmap, and Press Kit pages."
    ],
    highlights: [
      "4 live-switchable UI themes: Sunlit Editorial (default), Nordic Mist, Championship Pro & Classic Clubhouse.",
      "Cold boot sped up 6.3× (25.88s -> 4.12s) and colorblind/theme switches sped up 59–186×.",
      "Fixed white-theme contrast across Hole, Scenery, Build Tools, Variant Pickers, and Course HUD headers."
    ]
  },
  {
    slug: "day-night-biome-showcase",
    tag: "ART & AUDIO",
    category: "Art & Audio",
    date: "Dec 30, 2026",
    version: "v1.0.4",
    readTime: "2 min read",
    title: "Sequential 14-Track OST & Full-Res Day/Night Biomes",
    excerpt: "All 14 original stereo tracks now play sequentially across every biome and menu, paired with fresh Vulkan Day & Night Golf lighting across all 13 environments.",
    coverImg: "assets/images/biomes/skullbone_cove_night.jpg",
    coverAlt: "Skullbone Cove night golf scene with blazing lighthouse beams",
    paragraphs: [
      "Instead of looping a single track forever on each biome map, the music player now queues all 14 shipped stereo Ogg Vorbis tracks sequentially—always starting on your current biome's signature theme before cycling smoothly through the rest of the soundtrack.",
      "We also dialed back ambient guest sound effects by an extra 25% volume and lowered their pitch by 5%, keeping bustling 60-guest parks lively without fatiguing long build sessions.",
      "On the website, you can now flip any of the 13 biomes between fresh 16:9 Day and Night Golf Vulkan captures directly inside the Biome Explorer."
    ],
    highlights: [
      "Full 14-track sequential playlist rotation on Main Menu, Free Build, and all 12 themed biomes.",
      "Guest SFX volume reduced by 25% (0.70 -> 0.525) and pitch lowered 5% (0.95×).",
      "26 fresh live Vulkan 16:9 Day & Night Golf biome screenshots published to the site & Press Kit."
    ]
  },
  {
    slug: "hole-complexity-rebalance",
    tag: "PATCH",
    category: "Patch Notes",
    date: "Dec 30, 2026",
    version: "v1.0.4",
    readTime: "3 min read",
    title: "Fairer Hole Complexity & Smooth Difficulty Ramps",
    excerpt: "Fun multi-obstacle holes no longer trigger sudden Too Hard penalties. Single-counted piece weights, a broad Sweet-Spot plateau, and smooth ramps reward creative design.",
    coverImg: "assets/images/pillar-firstperson.jpg",
    coverAlt: "1st-person view looking toward a windmill obstacle on a themed hole",
    paragraphs: [
      "Playtesting showed it was far too easy to push a fun, themed hole over the old 1.08 Too Hard threshold—mostly because curved corners, ramps, combo kinetic pieces, and water edges were double- or triple-counting inside the challenge formula.",
      "Every obstacle and surface now contributes a single fair weight, open water edges are capped at one per lane tile, and the Sweet-Spot curve stretches across a wide plateau up to 1.50 density. Crossing 1.50 no longer triggers an instant fee or mood cliff; penalties ramp gradually with severity.",
      "All 16 shipped Showcase, Championship, and Benchmark courses remain solidly inside their 85–100% and 95–100% quality gates."
    ],
    highlights: [
      "Re-tiered single-counted weights (e.g. Pinball Flipper Deck 4.60 -> 2.20, Steep Ramp 2.85 -> 1.55, Curved Corner 0.85 -> 0.45).",
      "Too Hard threshold raised from 1.08 -> 1.50 with a broad 95–100% Sweet-Spot plateau.",
      "Smooth fee, mood, and AI rating severity ramp above 1.50 (with a 0.80× cushion for pipe/split routes)."
    ]
  },
  {
    slug: "twelve-biome-kinetic-obstacles",
    tag: "CONTENT",
    category: "Art & Audio",
    date: "Dec 29, 2026",
    version: "v1.0.2",
    readTime: "2 min read",
    title: "12 New Biome-Themed Kinetic Obstacles",
    excerpt: "Swinging anchor gates, bamboo tippers, obsidian forge doors, prism splitters, and peppermint carousels bring fresh physics and personality to every biome.",
    coverImg: "assets/images/obstacles/pirate-anchor.jpg",
    coverAlt: "Skullbone Anchor Gate kinetic obstacle render",
    paragraphs: [
      "Every environment in Eagle! MiniGolf Architect now has its own signature kinetic setpiece built through our multi-stage concept-to-3D pipeline. Each gate, pendulum, and spinner brings distinct timing windows, materials, and silhouette readability from both Architect isometric view and 1st-person tee height.",
      "Pair them with pipe shortcuts, half-pipes, banked turns, and steep ramps—all verified with live AI shot-line simulation so every hole remains winnable and fair."
    ],
    highlights: [
      "Added Skullbone Anchor Gate, CyberGlow Prism Splitter, Shishi-Odoshi Bamboo Gate & Obsidian Forge Gate.",
      "Added Alpine Gondola Gate, Red Rock Walking-Beam Derrick, Bayou Paddlewheel & Ravenwood Belfry Pendulum.",
      "Added Peppermint Carousel, Ziggurat Sun Pendulum, Astro Gimbal Boost Ring & Grand Clubhouse Arch."
    ]
  },
  {
    slug: "mod-courses-and-bug-reporter",
    tag: "COMMUNITY",
    category: "Community",
    date: "Dec 29, 2026",
    version: "v1.0.3",
    readTime: "3 min read",
    title: "Shareable 1st-Person Mod Courses & Offline Bug Reporter",
    excerpt: "Export any Sandbox or Career course as a shareable 1P pack with required-mod checks, plus attach up to 4 screenshots and scrubbed logs to offline diagnostic reports.",
    coverImg: "assets/images/accessibility-ui.jpg",
    coverAlt: "In-game accessibility and diagnostics settings screen",
    paragraphs: [
      "Community creators can now export any custom Sandbox or Career resort straight into the Mods menu as a shareable 1st-Person course pack. Safeguards automatically flag any required custom mods so players never load a broken layout missing pieces.",
      "To prepare for broader playtests, we also added an in-game Bug Reporter that bundles automatically scrubbed logs, session context, and up to 4 screenshots (20 MB each) into a single offline ZIP—ready to connect to our upcoming Cloud Run upload endpoint."
    ],
    highlights: [
      "Export and share 1st-Person courses directly from Sandbox or Career with required-mod verification.",
      "Offline Bug Reporter ZIP export with automatic PII scrubbing and 4 screenshot attachment slots.",
      "16 complete language packs including full RTL Arabic layout, plus Dyslexia font and 3 colorblind palettes."
    ]
  }
];

window.EAGLE_CONTENT_CHANGELOG = [
  {
    version: "v1.0.5",
    date: "Dec 2026",
    title: "Scenery Expansion, Over-Course Layer, Cloud Bug Reporter & UI Opacity",
    highlights: [
      "Added 89 polished scenery, statue & fountain models, Tier 4 ambient animations, 22 Over-Course tunnels/roofs & 2-axis Theme × Type sorting.",
      "Added UI Opacity scale (40%–100%) with HC/XHC floors, resizable Main Menu News card & 4-theme contrast/popup fixes.",
      "Wired Cloud Run Bug Reporter with mandatory fields & PII protection, fixed CyberGlow night windmill UV lighting & verified Win11 export (877 MB / 389 MB zip)."
    ]
  },
  {
    version: "v1.0.4",
    date: "Dec 2026",
    title: "UI Themes, Bug Reporter, Audio & Complexity Balance",
    highlights: [
      "4 live-switchable UI themes in Settings -> Display with Sunlit Editorial as default.",
      "Startup 6.3× faster and UI theme switching 59–79× faster; white-theme text contrast polished.",
      "Sequential 14-track music rotation, -25% guest SFX volume / -5% pitch, and fairer hole complexity curve."
    ]
  },
  {
    version: "v1.0.3",
    date: "Dec 2026",
    title: "1st-Person Mod Courses & Smooth Menu Preload",
    highlights: [
      "Added shareable 1st-Person course packs to Mods with required-mod safeguards.",
      "Added smooth 60s Main Menu showcase cycling with background preloading (disabled in gameplay).",
      "Fixed Physics Test Rig exit cleanup to maintain zero leaked physics shapes."
    ]
  },
  {
    version: "v1.0.2",
    date: "Dec 2026",
    title: "Build Tools, Tutorials & Performance",
    highlights: [
      "Added dedicated Build Tools dock category (Inspect, Rotate, Bulldoze, Terrain & Paint) and draggable tutorial cards.",
      "Moved Benchmarks into Settings and optimized live graphics/video switching.",
      "Added 12 biome-themed kinetic obstacles and improved objective completion feedback."
    ]
  },
  {
    version: "v1.0.1",
    date: "Dec 2026",
    title: "1st-Person Putting & Course Balance",
    highlights: [
      "Added Forfeit Hole / Match, Hold [Alt] cursor hint, NPC visibility toggle, and mid-match save/restore.",
      "Rebalanced building/staff costs, single active character perk, and showcase biome music tracks."
    ]
  }
];
