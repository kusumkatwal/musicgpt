# MusicGPT v6 Pro - AI Audio Generation Platform

A modern, responsive web application for generating AI-created music using the latest MusicGPT v6 Pro model. Built with React, TypeScript, and real-time socket communication.

---

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Architecture Rationale](#architecture-rationale)
- [Setup & Installation](#setup--installation)
- [Building & Running](#building--running)
- [Design Notes](#design-notes)
- [Project Structure](#project-structure)

---

## 🛠 Tech Stack

### Frontend

- **Next.js 16.2.0** - React framework with server/client rendering, API routes
- **React 19.2.4** - UI library with latest hooks and concurrent features
- **TypeScript 5.7.3** - Type-safe JavaScript
- **Tailwind CSS 4.2.0** - Utility-first CSS framework
- **Framer Motion 11.15.0** - Animation library with spring physics and gesture support
- **Radix UI 1.x** - Unstyled, accessible component primitives

### State Management

- **Zustand 5.0.12** - Lightweight, modular state management
- **useGenerationStore** - Custom hook for managing music generation state

### Real-Time Communication

- **Socket.io 4.8.3** - WebSocket library for real-time generation updates
- **Socket.io Client 4.8.3** - Client-side WebSocket handler

### Build & Development

- **Concurrently** - Run multiple processes in parallel (Next.js + Socket server)
- **tsx 4.21.0** - TypeScript execution for Node.js
- **ESLint** - Code linting and quality checks

### UI/UX Components

- Radix UI (Alert Dialog, Avatar, Checkbox, Collapsible, Dialog, Dropdown, etc.)
- Lucide React - Icon library
- Sonner - Toast notifications
- Recharts - Data visualization

### Analytics

- **Vercel Analytics 1.6.1** - Performance and usage tracking

---

## 🏗 Architecture Rationale

### Component Structure

The app is organized into logical, reusable components:

```
components/
├── main/                    # Main input area
│   ├── main.tsx            # Layout wrapper
│   ├── GlowBar.tsx         # Animated gradient glow effect
│   └── prompt-input.tsx    # Input form with controls
├── UserProfile/            # User profile panel
│   ├── UserAvatar.tsx      # Avatar button with pulsating dot
│   ├── AvatarButton.tsx    # Avatar clickable element
│   └── UserProfile.tsx     # Profile modal
├── music-player-popup.tsx  # Bottom-sheet music player
├── RecentGenerationItem.tsx # Individual generation card
├── recent-generations.tsx  # List container with scroll
└── generation-loading/     # Loading animation variants (Loaders 1-6)
```

### State Management (Zustand)

- **Single store** (`useGenerationStore`) manages:
  - All generation items (queue + history)
  - Profile modal open/close state
  - Generation CRUD operations (add, update, clear)
- Reason: Lightweight, no boilerplate, perfect for this use case

### Real-Time Updates (Socket.io)

- Server emits generation progress events as backend processes audio
- Client listeners update state immediately
- Non-blocking UI updates via Zustand
- Auto-reconnection and error handling built-in

### Animation Framework (Framer Motion)

- Used for:
  - Glow bar color transitions and gradient sweeps
  - Profile modal entrance/exit
  - Generation loader rotations
  - Pulsating avatar dot
  - UI element reveals on hover
- Centralized easing and duration constants in component files

### Responsive Design

- Mobile-first Tailwind breakpoints
- Viewport constraints with max-width caps
- Adaptive spacing and typography scales
- Hidden/shown elements based on screen size

---

## 📦 Setup & Installation

### Prerequisites

- Node.js 18+ (tested on 20.x)
- npm or yarn
- A music generation backend (Socket.io server endpoint)

### Installation Steps

1. **Clone and Navigate**

   ```bash
   cd d:\work\musicgpt
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root:

   ```env
   NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
   ```

   Replace `localhost:3001` with your backend Socket.io server URL.

4. **Verify Build** (Optional)
   ```bash
   npm run build
   ```
   This ensures there are no TypeScript or Next.js compilation errors.

---

## 🚀 Building & Running

### Development Mode

Run both the Next.js dev server and Socket.io server in parallel:

```bash
npm run dev
```

- Next.js: `http://localhost:3000`
- Socket.io server: `localhost:3001`

### Production Build

```bash
npm run build
npm run start
```

### Lint Check

```bash
npm run lint
```

### Socket Server Only

If you need to run just the backend listener:

```bash
npm run dev:socket
```

### Next.js Only

If you need to run just the frontend dev server:

```bash
npm run dev:next
```

---

## 🎨 Design Notes

### Animation Specifications

#### 1. **GlowBar Component** (`components/main/GlowBar.tsx`)

**Glow Sweep Animation**

- **Duration**: 2.1s
- **Easing**: linear (animated by internal bell curve function)
- **Motion**: Gradient peak sweeps left to right (-15% → 115% of container)
- **Color Interpolation**: orange → purple → orange (non-linear based on position)
- **Intensity Curve**: Bell curve (sin wave) for smooth fade in/out

**Layer Configuration** (4 stacked blur layers):

- Layer 1 (outer bloom): blur 52px, opacity 0.55, screen mode
- Layer 2 (mid): blur 22px, opacity 0.7, screen mode
- Layer 3 (inner): blur 8px, opacity 0.85, screen mode
- Layer 4 (base): blur 0px, opacity 1, normal blend

**Color Stops**:

- t=0.35: Orange (#FF7B16)
- t=0.60: Purple (#EA2EFF)
- t=0.85: Orange (#FF7B16)

#### 2. **Pulsating Dot Avatar** (`components/user-avatar.tsx`)

**Pulse Animation**

- **Duration**: 2s
- **Easing**: ease-in-out
- **Scale**: 1 → 2 (200% expansion)
- **Opacity**: 0.5 → 0 (fade out while expanding)
- **Repeat**: Infinite loop

**SVG Structure**:

- `<i>` element: animated pulse ring
- `<b>` element: static center dot
- Both positioned absolutely, transform-centered

#### 3. **Generation Loader Rotation** (`components/GenerationItem.tsx`)

**Rotation Animation**

- **Duration**: 1.8s
- **Easing**: linear
- **Scale**: 0.95 → 1 (subtle entry pulse)
- **Rotation**: proportional to progress (0° → 360°)
- **Timing**: Matches progress state (progress \* 3.6 = degrees)

**Example**:

- 0% progress: 0° rotation
- 50% progress: 180° rotation
- 100% progress: 360° rotation

#### 4. **User Profile Modal** (`components/UserProfile.tsx`)

**Entrance Animation**

- **Initial**: scale 0.95, opacity 0, y -10px
- **Animate**: scale 1, opacity 1, y 0px
- **Duration**: 0.2s
- **Easing**: easeOut
- **Exit**: reverses to initial state

#### 5. **Music Player Popup Bottom Sheet** (`components/music-player-popup.tsx`)

**Slide Up Animation**

- **Initial**: y +40px (below screen), opacity 0
- **Animate**: y 0px, opacity 1
- **Duration**: 0.3s
- **Easing**: default (ease-out implied)

**Glass Effect**:

- Background: `rgba(26, 26, 46, 0.45)`
- Blur: 16px (with -webkit fallback)
- Border: 1px `rgba(255,255,255,0.22)`

**Hover Interactions**:

- Close button: opacity 0 → 100% on hover (300ms+transition)
- Icon color: #303438 → white on hover (300ms transition)

#### 6. **UI Element Hover States**

**General Pattern**:

- **Duration**: 200–300ms
- **Easing**: ease (Tailwind default)
- **Properties**: color, opacity, scale, background

**Examples**:

- Play button: `scale 1.1` on hover, `0.95` on tap
- Control buttons: color fade + opacity transition
- Share button: `scale 1.05` on hover

---

## 📂 Project Structure

```
musicgpt/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   └── api/
│       └── generate/
│           └── route.ts        # Music generation API endpoint
├── components/
│   ├── main/
│   │   ├── main.tsx
│   │   ├── GlowBar.tsx         # Animated glow effect
│   │   └── prompt-input.tsx
│   ├── UserProfile/
│   │   ├── UserAvatar.tsx
│   │   ├── AvatarButton.tsx
│   │   ├── UserProfile.tsx
│   │   └── PulsatingDot.tsx
│   ├── generation-loading/     # Svg animation loaders
│   ├── music-player-popup.tsx  # Bottom sheet player
│   ├── RecentGenerationItem.tsx
│   ├── recent-generations.tsx
│   ├── SocketInitializer.tsx   # Socket.io init
│   └── ... (other UI components)
├── hooks/
│   └── use-mobile.ts           # Mobile detection hook
├── lib/
│   ├── socket_client.ts        # Socket.io client config
│   ├── socket_server.ts        # Node Socket.io server
│   ├── socket_listeners.ts     # Event handlers
│   └── utils.ts                # Utility functions
├── store/
│   └── useGenerationStore.ts   # Zustand state
├── types/
│   └── generation.ts           # TypeScript interfaces
├── styles/
│   └── globals.css
├── server/
│   └── server.ts               # Backend listener (if separate)
├── public/
│   └── (static assets)
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.js
└── package.json
```

---

## 🔧 Configuration Files

### `tsconfig.json`

- Strict mode enabled
- Path aliases: `@/*` maps to project root
- ES2020 target

### `tailwind.config.ts`

- Custom colors dark theme (#0A0C0D, #1D2125, etc.)
- Extended animation timings for Framer Motion compatibility

### `next.config.mjs`

- Image optimization
- Asset handling

---

## 📱 Responsive Breakpoints

| Breakpoint  | Target           | Notes                                  |
| ----------- | ---------------- | -------------------------------------- |
| **Default** | Mobile (< 640px) | Tight spacing, essential elements only |
| **sm**      | Small (640px+)   | Tablet portrait, more controls shown   |
| **md**      | Medium (768px+)  | Tablet landscape, balanced layout      |
| **lg**      | Large (1024px+)  | Desktop, full-width optimal experience |

---

## 🔐 Security & Performance

- **CSP**: Set via Next.js headers (recommended)
- **Analytics**: Vercel Analytics with privacy-first design
- **Socket Auth**: Add token-based authentication to Socket.io connections
- **Type Safety**: Full TypeScript coverage prevents runtime errors
- **Code Splitting**: Next.js automatic splitting per route

---

## 📝 Development Workflow

1. **Feature Branch**: Create feature branch for new features
2. **Lint**: Run `npm run lint` before commit
3. **Build**: Verify `npm run build` succeeds
4. **Test**: Manual testing on multiple breakpoints
5. **Deploy**: Push to main branch (CI/CD handles rest)

---

## 🚨 Known Issues & TODOs

- [ ] Add unit tests (Jest + React Testing Library)
- [ ] Implement error boundary component
- [ ] Add service worker for offline support
- [ ] Optimize bundle size (tree-shake unused Radix UI components)
- [ ] Add dark mode toggle (currently dark-only)

---

## 📞 Support & Contributing

For bugs or feature requests, open an issue in the repository.

---

## 📄 License

MusicGPT v6 Pro © 2026. All Rights Reserved.

---

**Built with ❤️ using React, Next.js, and Framer Motion**
