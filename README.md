<div align="center">

# ⚡ NEXUS-7 — Cyborg-Themed Landing Page · **3D Edition**

### *Humanity 2.0 — Engineered for Supremacy*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)](https://www.khronos.org/webgl/)
[![License: MIT](https://img.shields.io/badge/License-MIT-00e5ff?style=for-the-badge)](LICENSE)

---

### 🌐 Live Demo

**➡️ [https://rajsingh2006-git.github.io/Cyborg-Themed-Landing-Page-Development](https://rajsingh2006-git.github.io/Cyborg-Themed-Landing-Page-Development)**

---

![NEXUS-7 Preview](cyborg_hero.jpg)

</div>

---

## 📖 Overview

**NEXUS-7 3D Edition** is a fully-animated, premium cyborg-themed landing page powered by **Three.js + WebGL**. It features a full 3D hero scene with bloom post-processing, an interactive DNA helix, a 3D rotating cyborg orb, CSS perspective card tilts — all layered over a dark cyberpunk aesthetic with neon glows and glitch effects.

> Built with **HTML5, CSS3, Vanilla JS + Three.js r160**. Zero build step — open `index.html` and it runs.

> Inspired by cyberpunk aesthetics from Deus Ex, Cyberpunk 2077, and Ghost in the Shell.

---

## 🚀 Quick Start

### Option 1 — Open Directly
```bash
# Clone the repository
git clone https://github.com/RajSingh2006-git/Cyborg-Themed-Landing-Page-Development.git

# Navigate into the project
cd Cyborg-Themed-Landing-Page-Development

# Open in your browser (macOS)
open index.html

# Open in your browser (Linux)
xdg-open index.html

# Open in your browser (Windows)
start index.html
```

### Option 2 — Live Server (VS Code)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option 3 — Python HTTP Server
```bash
# Python 3
python3 -m http.server 8080

# Then visit:
# http://localhost:8080
```

---

## ✨ Features

### 🧊 Three.js 3D Scenes (WebGL + Bloom)
| Scene | Description |
|-------|-------------|
| **Hero 3D Scene** | Full-viewport WebGL — cyborg wireframe IcosahedronGeometry (detail 5+2), 4 orbital TorusGeometry rings with node markers, 45 floating debris fragments, 8 000-point particle field, animated grid floor, orbiting cyan/red/purple PointLights, mouse-parallax camera, `UnrealBloomPass` |
| **DNA Helix (Tech)** | 3D rotating double helix — 90 nodes per strand (cyan + red `MeshPhongMaterial`), cross rungs, backbone polylines, floating data cubes, bloom |
| **Cyborg Orb (Specs)** | 3D rotating orb — IcosahedronGeometry + OctahedronGeometry wireframes, inner glow sphere, 4 rings, 14 orbiting cubes, pulsing center, bloom |

### 🎨 Visual Design
| Feature | Description |
|---------|-------------|
| **Dark Cyberpunk Theme** | Deep `#050709` void + neon cyan, red & purple accents |
| **Glassmorphism Cards** | `backdrop-filter: blur` on product and testimonial cards |
| **CSS 3D Card Tilt** | `perspective(800px) rotateX/Y` driven by mousemove on all cards |
| **Neon Glow Effects** | Box/text shadows on all interactive elements |
| **CRT Scanline Overlay** | Retro scan-line texture across the full viewport |
| **Clip-path Geometry** | Angular polygon cuts on buttons and cards |
| **AI-Generated Images** | 4 cinematic cyborg visuals as real page assets |

### ⚡ Animations & Interactions
| Feature | Description |
|---------|-------------|
| **Custom Cursor** | Lagging outer ring + instant inner dot |
| **Magnetic Buttons** | CTAs subtly follow the cursor on hover |
| **Glitch Effect** | RGB-split title randomly re-triggered |
| **Parallax Hero Image** | Photo moves at 15% scroll speed |
| **Scroll Reveal** | Cards fade/slide in with staggered delays |
| **Counter Animation** | Stats count from 0 on viewport enter |
| **Terminal Typing** | Boot sequence types itself live |
| **HUD Overlays** | Cyberpunk data overlays on hero image |
| **Bloom Pulse** | UnrealBloom strength pulses on sine wave |

### 🔧 UI Components
- Fixed glassmorphism **Navbar** (transparent → frosted glass on scroll)
- **Mobile hamburger menu** with smooth open/close animation
- **Active section highlighting** in the nav bar as you scroll
- **Contact form** with loading state and success toast notification
- **Live UTC timestamp** in the footer (updates every second)

---

## 📁 Project Structure

```
Cyborg-Themed-Landing-Page-Development/
│
├── index.html          # Main HTML — all 8 sections + Three.js importmap
├── style.css           # Full stylesheet — design system, 3D canvas slots
├── script.js           # UI JS — cursor, card tilt, counters, terminal, form
├── three-scene.js      # Three.js ES module — Hero orb, DNA helix, Specs orb
│
├── cyborg_hero.jpg     # Hero — half-human, half-machine portrait
├── cyborg_arm.jpg      # Product — titanium bionic arm
├── neural_chip.jpg     # Product — neural cortex interface chip
├── cyber_eye.jpg       # Product — cybernetic optic enhancement eye
│
└── README.md           # This file
```

### 🧊 Three.js Architecture (`three-scene.js`)

```
initHeroScene()
  ├── WebGLRenderer (ACESFilmic tone mapping)
  ├── EffectComposer → RenderPass → UnrealBloomPass → OutputPass
  ├── IcosahedronGeometry (detail=5, wireframe, cyan)  ← outer orb
  ├── IcosahedronGeometry (detail=2, wireframe, red)   ← mid orb
  ├── SphereGeometry (inner glow)
  ├── TorusGeometry × 4 (orbital rings + node markers)
  ├── Debris: BoxGeometry / TetrahedronGeometry / OctahedronGeometry × 45
  ├── Points (BufferGeometry, 8 000 particles, vertex colors)
  ├── GridHelper (floor)
  └── Mouse parallax camera + orbiting PointLights

initTechScene()
  └── DNA double helix: 90 SphereGeometry nodes × 2 strands +
      BufferGeometry lines (rungs + backbone) + floating BoxGeometry cubes

initSpecsScene()
  └── IcosahedronGeometry + OctahedronGeometry wireframes +
      SphereGeometry glow core + TorusGeometry × 4 rings +
      orbiting fragment cubes × 14
```

---

## 📐 Page Sections

```
┌─────────────────────────────────┐
│  NAV  — Fixed frosted glass bar │
├─────────────────────────────────┤
│  HERO — Cyborg portrait + HUDs  │
│         Stats · CTAs · Particles│
├─────────────────────────────────┤
│  AUGMENTS — 3 product cards     │
│  Bionics · Neural · Optic       │
├─────────────────────────────────┤
│  TECHNOLOGY — 3-step process    │
│  + Live terminal animation      │
├─────────────────────────────────┤
│  SPECS — Data table + Hex ring  │
├─────────────────────────────────┤
│  TESTIMONIALS — 3 subject cards │
├─────────────────────────────────┤
│  CONTACT — Form + feature list  │
├─────────────────────────────────┤
│  FOOTER — Brand · Nav · Clock   │
└─────────────────────────────────┘
```

---

## 🎨 Design System

### Color Palette
```css
--bg-void:   #050709   /* Base background        */
--bg-deep:   #080c12   /* Section backgrounds     */
--cyan:      #00e5ff   /* Primary accent / glow   */
--red:       #ff2d55   /* Secondary accent        */
--purple:    #a855f7   /* Tertiary accent         */
--white:     #f0f4f8   /* Primary text            */
--grey-bright: #9badbe /* Secondary text          */
```

### Typography
```
Orbitron     — Display headings (Google Fonts)
Exo 2        — Body text (Google Fonts)
Share Tech Mono — UI labels & terminal text (Google Fonts)
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Changes |
|-----------|----------------|
| `> 1100px` | Full 3-column layouts across all grids |
| `≤ 1100px` | 2-column product cards, stacked specs visual |
| `≤ 900px` | Hero image fades, tech steps stack vertically |
| `≤ 768px` | Mobile nav hamburger, single-column layouts |
| `≤ 480px` | Compact font sizes, footer columns stacked |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure, ARIA accessibility, ES Module importmap
- **CSS3** — Custom properties, Grid, Flexbox, `clip-path`, `backdrop-filter`, `perspective`, animations
- **Vanilla JavaScript (ES6+)** — IntersectionObserver, requestAnimationFrame, ResizeObserver
- **Three.js r160** — WebGLRenderer, EffectComposer, UnrealBloomPass, IcosahedronGeometry, TorusGeometry, Points, BufferGeometry
- **WebGL** — Hardware-accelerated 3D rendering with neon bloom post-processing

> Zero local dependencies. Zero build step. Three.js loaded via CDN importmap.

---

## 🌐 Deployment (GitHub Pages)

This project is deployed via **GitHub Pages**. To deploy your own fork:

1. Fork this repository
2. Go to **Settings → Pages**
3. Set source to **`main` branch / `root` folder**
4. Visit `https://<your-username>.github.io/Cyborg-Themed-Landing-Page-Development`

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

---

<div align="center">

Made with ⚡ by [Raj Singh](https://github.com/RajSingh2006-git)

*"The machine does not isolate man from the great problems of nature but plunges him more deeply into them."*

</div>
