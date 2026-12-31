// Single-source Development Roadmap for Eagle! MiniGolf Architect.
// How to update: move an item between groups ("shipped", "in_progress", "up_next", "exploring")
// and update lastUpdated. Commit directly on GitHub.com or locally and push to main.

window.EAGLE_ROADMAP = {
  lastUpdated: "Dec 31, 2026",
  columns: [
    {
      id: "shipped",
      label: "Shipped",
      subtitle: "Live in current build",
      items: [
        {
          title: "13 Themed Biomes & 16 Prebuilt Courses",
          summary: "Full playable resorts across Classic, Showcase 9/18, Benchmark 25, and 3 Championship 27-hole layouts.",
          area: "Architect",
          milestone: "v1.0.0"
        },
        {
          title: "12 Biome Kinetic Obstacles",
          summary: "Anchor gates, bamboo tippers, prism splitters, forge doors, carousels, pendulums & derricks.",
          area: "Audio & Art",
          milestone: "v1.0.2"
        },
        {
          title: "Shareable 1st-Person Mod Courses",
          summary: "Export Sandbox or Career courses as mod packs with automatic required-mod checks.",
          area: "Modding",
          milestone: "v1.0.3"
        },
        {
          title: "4 Live UI Themes & Fast Boot",
          summary: "Sunlit Editorial, Nordic Mist, Championship Pro & Classic Clubhouse with 6.3× faster startup.",
          area: "Platform",
          milestone: "v1.0.4"
        },
        {
          title: "Sequential 14-Track OST & Accessibility",
          summary: "Full-length stereo soundtrack cycling, 16 languages (incl. RTL Arabic), Dyslexia font & 3 colorblind modes.",
          area: "Audio & Art",
          milestone: "v1.0.4"
        },
        {
          title: "Rebalanced Hole Complexity Curve",
          summary: "Single-counted weights, water edge cap, broad 1.50 Sweet-Spot plateau & smooth severity ramps.",
          area: "Tycoon",
          milestone: "v1.0.4"
        },
        {
          title: "89 New Scenery Props, Statues, Fountains & Over-Course Layer",
          summary: "77 themed props, 12 hero statues/fountains, Tier 4 ambient animations, 22 Over-Course tunnels/roofs & 2-axis Theme × Type sorting.",
          area: "Architect",
          milestone: "v1.0.5"
        },
        {
          title: "Cloud Bug Reporter, EULA & Privacy Policy",
          summary: "GCP Cloud Run + signed GCS 60-day uploads, Discord/GitHub Issue sync, mandatory fields, PII scrubbing & draft legal docs.",
          area: "Platform",
          milestone: "v1.0.5"
        },
        {
          title: "UI Opacity, Resizable News, CyberGlow UV Fix & Win11 Export",
          summary: "40%–100% UI Opacity with HC/XHC floors, resizable News card, night windmill UV fix & verified Win11 build (877 MB / 389 MB zip, 255 FPS @ 4K).",
          area: "Platform",
          milestone: "v1.0.5"
        }
      ]
    },
    {
      id: "in_progress",
      label: "In Progress",
      subtitle: "Actively being built",
      items: [
        {
          title: "Steam Store Page & Wishlist Funnel",
          summary: "Win11 export, specs & legal docs ready; finalizing trailer capture, capsule art polish & live Steam/Discord links.",
          area: "Platform",
          milestone: "Launch Prep",
          progress: 65
        },
        {
          title: "Archetype Complexity & AI Par Check",
          summary: "Let Pro/Thrill-Seeker guests enjoy high-challenge holes and soften Too Hard flags when guests average near par.",
          area: "Tycoon",
          milestone: "v1.1",
          progress: 25
        }
      ]
    },
    {
      id: "up_next",
      label: "Up Next",
      subtitle: "Planned milestones",
      items: [
        {
          title: "Public Community Playtest Build",
          summary: "Open beta build with automatic scrubbed bug reporting, leaderboard snapshots & balance survey.",
          area: "Platform",
          milestone: "Playtest"
        },
        {
          title: "Animated Gameplay Trailer Reel",
          summary: "Short looping muted hero reel plus 60-second showcase trailer covering Build, Manage & Play.",
          area: "Audio & Art",
          milestone: "Launch Prep"
        },
        {
          title: "Online Ghost / Score Challenge Packs",
          summary: "Download community-made 1st-Person holes with optional target par ghosts and medal times.",
          area: "1st-Person",
          milestone: "v1.2"
        },
        {
          title: "In-Game Mod Browser & Pack Validator",
          summary: "Streamlined drag-and-drop ZIP import with preview thumbnails and dependency warnings.",
          area: "Modding",
          milestone: "v1.2"
        }
      ]
    },
    {
      id: "exploring",
      label: "Exploring",
      subtitle: "Early ideas & R&D",
      items: [
        {
          title: "Steam Workshop Integration",
          summary: "One-click publishing and subscribing for custom courses, obstacles, and scenery packs.",
          area: "Modding",
          milestone: "Post-Launch"
        },
        {
          title: "Photo Mode & Postcard Exporter",
          summary: "Free-cam depth-of-field shots with resort name stamps for sharing your favorite holes.",
          area: "Architect",
          milestone: "Post-Launch"
        },
        {
          title: "Online Asynchronous Tournaments",
          summary: "Weekly curated 9-hole clubhouse tournaments across rotating themed biomes.",
          area: "1st-Person",
          milestone: "Post-Launch"
        },
        {
          title: "Seasonal Resort Events & Challenges",
          summary: "Holiday guest waves, limited-time objective chains & special trophy landmarks.",
          area: "Tycoon",
          milestone: "Post-Launch"
        }
      ]
    }
  ]
};
