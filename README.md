# UrbanRank Digital — Local Business Growth Engine

UrbanRank Digital is a modern, high-performance, and visually stunning SaaS digital agency landing page tailored for local business growth. The site features high-fidelity visual elements, 3D interactive device mockups, a dynamic growth hub connection network, and live reporting dashboards.

---

## 🚀 Key Features

* **3D Device Mockup Switcher**:
  * **Desktop Viewports**: Renders a custom 3D CSS Laptop Mockup rotating in parallax space, containing a live-syncing mini dashboard (organic rank #1 and +248% traffic metrics with custom operations logs).
  * **Mobile Viewports (< 768px)**: Automatically converts into a high-fidelity Mobile Phone Mockup demonstrating a local Google Search Maps query (`"dentist near chandigarh"`) where our active client clinic claims the #1 Rank Spot.
* **Growth Hub Connectivity**:
  * An interactive network graph with SVG connection lines that highlight node channels on click or hover, feeding corresponding operations records to an active terminal console.
* **Onboarding Cockpit Matrix**:
  * A roadmap checklist dashboard showing completed and pending agent tasks, with interactive approval toggles.
* **Performance Dashboard Preview**:
  * Switching tabs between Organic Traffic, Maps Visibility, Google Ads PPC ROI, and Lighthouse Speed Audit dynamically renders simulated scan radar loaders.
* **Zero-Lag GPU Acceleration**:
  * Leverages composited layer transformations (`translate3d`, `will-change`, and `backface-visibility`) to maintain 60fps scrolling reveals and zero rendering stutters on both Windows and mobile devices.

---

## 🛠️ Technology Stack

* **Core**: React 18 & Vite
* **Styling**: Pure, optimized Vanilla CSS (zero heavy utility frameworks to load)
* **Icons**: Lucide React
* **Build Tool**: Rollup / Vite Compiler

---

## 📦 Setup & Development

### 1. Installation
Clone the repository and install the development dependencies:
```bash
npm install
```

### 2. Run Local Development Server
Spin up the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) inside your browser.

### 3. Production Bundling
Compile and compress layout files into an optimized production package:
```bash
npm run build
```
The output bundle will be generated under the `dist/` directory.
