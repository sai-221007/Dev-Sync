# DevSync — Collaborative Coding Workspace
> **Code Together. Build Beyond.**

DevSync is a developer collaboration platform that bridges the best qualities of Linear, GitHub, and VS Code into a collaborative engineering studio. Built with React, TypeScript, Tailwind CSS, Three.js WebGL, and Monaco Editor.

---

## Key Highlights

- **Production 3D Animated Hero Background (`DevSync3DBackground.tsx`)**:
  - Genuinely animated Three.js WebGL canvas running seamlessly in browser.
  - Deep space navy background with real-time multi-point illumination (Electric Cyan, Digital Blue, Neon Violet, Mint).
  - Procedural floating geometry: wireframe/glass cubes, glass spheres with specular highlights, and concentric orbital gimbal rings.
  - Traveling photon light pulses and smooth 300+ particle constellation with additive blending.
  - Dynamic pointer-based parallax tracking with smooth linear interpolation (lerp).
  - Accessibility compliant: detects `prefers-reduced-motion` and provides static CSS fallback for low-power devices.
- **Floating Collaborative Code Editor (`FloatingCollaborativeEditor.tsx`)**:
  - Perspective 3D tilt responding in real time to mouse positioning.
  - Abstract syntax highlighting for TypeScript CRDT synchronization code.
  - Live contributor presence markers (Alex, Elena, Marcus) with animated typing cursors.
  - Floating contextual inline review thread with beacon indicator and spatial audio presence.
- **Original DevSync Visual Identity**: Custom SVG monogram and wordmark uniting interlocking code brackets (`<` and `>`), developer peer nodes, and a continuous synchronization aura.
- **Full Monaco Code Editor**:
  - Multi-language syntax highlighting (TypeScript, Rust, Python, React, JSON, Markdown).
  - Collapsible file explorer with inline file creation and deletion.
  - Live peer cursor positions and line cues (Elena Rostova, Marcus Thorne).
  - Sandboxed client execution demo with live console logging.
  - File download, copy-to-clipboard, minimap toggle, and shortcut support (`⌘S` / `Ctrl+S`).
- **Real-Time Collaboration Engine**:
  - Deterministic Conflict-Free Replicated Data Type (CRDT) engine with Lamport clock vector synchronization.
  - Interactive "Simulate Peer Sync" button demonstrating incoming peer edits with sub-2ms latency telemetry.
  - Live room chat and line-level comment threads with instant replies and resolve toggles.
- **Integrated Sprint Kanban Board**:
  - Four columns: *To Do*, *In Progress*, *In Review*, and *Done*.
  - Priority badges (*Urgent*, *High*, *Medium*, *Low*), assignees, due dates, and tags.
  - Accessible progression controls and sprint completion progress bar.
- **Line-Level Code Reviews & Pull Requests**:
  - Visual side-by-side code diffs with additions/deletions counts.
  - Approval and change-request states with celebration confetti on PR merge.
- **Universal OmniSearch (`⌘K` / `Ctrl+K`)**:
  - Live instantaneous search across projects, source files, sprint tasks, and teammates.
- **Developer Profiles & Holographic Badges**:
  - Skill badges, coding streak tracker, and 3D collectible milestone awards.
- **Customizable Appearance & Settings**:
  - Page-specific themes (Deep Space Navy, Midnight Slate, Cool Daylight).
  - Monaco editor font size, tab sizing, and mesh encryption toggles.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + Glassmorphic UI tokens
- **3D Graphics**: Three.js WebGL with responsive canvas and graceful fallbacks
- **Editor**: Monaco Editor (`@monaco-editor/react`)
- **Icons**: Lucide React
- **Animations & Effects**: Custom CSS Keyframes + `canvas-confetti`
- **Routing**: React Router v7 (`react-router-dom`)

---

## Project Structure

```
DevSync/
├── public/
│   └── favicon.svg                  # Custom DevSync SVG favicon
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── DevSyncLogo.tsx      # Scalable SVG brand mark & monogram
│   │   │   ├── DevSyncHero3D.tsx    # Three.js 3D WebGL hero visualization
│   │   │   ├── GlobalSearchModal.tsx# ⌘K / Ctrl+K OmniSearch modal
│   │   │   └── NewProjectModal.tsx  # Multi-language project initializer
│   │   └── layout/
│   │       ├── AppLayout.tsx        # Shell with background ambience
│   │       ├── AppNavbar.tsx        # Top navigation with live sync telemetry
│   │       └── AppSidebar.tsx       # Collapsible navigation & active peers
│   ├── context/
│   │   └── DevSyncContext.tsx       # Data store, CRDT sync simulator, search
│   ├── pages/
│   │   ├── LandingPage.tsx          # Premium marketing landing page
│   │   ├── DashboardPage.tsx        # Workspace overview & activity stream
│   │   ├── WorkspacePage.tsx        # Monaco editor, file tree & peer panel
│   │   ├── ProjectsPage.tsx         # Repository catalog & filtering
│   │   ├── TasksPage.tsx            # Sprint Kanban board
│   │   ├── TeamPage.tsx             # Member directory & role permissions
│   │   ├── ReviewsPage.tsx          # Pull requests & visual code diffs
│   │   ├── AnalyticsPage.tsx        # Mesh telemetry & commit cadence
│   │   ├── ProfilePage.tsx          # Developer profile & 3D badges
│   │   ├── SettingsPage.tsx         # Preferences & theme switcher
│   │   ├── NotificationsPage.tsx    # Filtered notification center
│   │   └── AuthPage.tsx             # 1-Click demo authentication
│   ├── services/
│   │   └── mockData.ts              # Rich seed data for projects and CRDT code
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces & domain models
│   ├── App.tsx                      # Application router
│   ├── index.css                    # Tailwind v4 theme variables & utilities
│   └── main.tsx                     # React application entrypoint
├── index.html                       # Fonts, metadata & SEO setup
├── package.json
└── vite.config.ts                   # Vite configuration with Tailwind plugin
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:5173/`.

### 3. Verify Production Build
```bash
npm run build
```
Creates an optimized, tree-shaken production bundle in `dist/`.

---

## Keyboard Shortcuts

- `⌘K` or `Ctrl+K`: Open Universal OmniSearch modal
- `⌘S` or `Ctrl+S`: Save active document and synchronize state across peers
- `Esc`: Close modals and search overlays

---

## 3D Asset Attribution & Design Licenses

- **ThreeUI ([https://threeui.com/](https://threeui.com/))**:
  - Explored WebGL shader aesthetics, particle matrix architectures, and orbital torus kinematics.
  - Procedurally synthesized in Three.js without third-party asset bloat.
- **CGTrader ([https://www.cgtrader.com/](https://www.cgtrader.com/))**:
  - Design cues inspired by sci-fi holographic developer monitors and abstract polyhedral geometric objects.
  - Implemented 100% procedurally (BoxGeometry, EdgesGeometry, SphereGeometry, TorusGeometry) to prevent asset copyright encumbrance.
- **Uiverse ([https://uiverse.io/](https://uiverse.io/))**:
  - Adapted modern glassmorphism UI card styling, luminous glowing borders, micro-interaction hover states, and animated CTA buttons.

