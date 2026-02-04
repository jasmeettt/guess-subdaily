# Guess the Subreddit (Reddit Devvit Game)

A learning project built on the [Reddit Developer Platform (Devvit)](https://developers.reddit.com/) using the Web SDK Game template. This project explores the integration of React-based frontends within the Reddit ecosystem.

## Project Overview

**Guess the Subreddit** is an interactive Reddit game where players are presented with redacted post titles and top comments, and they must correctly identify which subreddit the content originated from.

### Technical Stack
- **Platform:** Reddit Devvit (Game SDK)
- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS 4.0
- **Backend:** Node.js, Express (via Devvit's server utilities)

## Project Structure

```text
guess-subdaily/
├── src/
│   ├── client/          # Frontend (React + Vite)
│   │   ├── splash/      # Splash screen entry point
│   │   ├── game/        # Main game mode logic (App.tsx)
│   │   ├── hooks/       # Custom React hooks (e.g., useCounter)
│   │   └── index.css    # Global styles (Tailwind)
│   ├── server/          # Backend (Devvit Server)
│   │   ├── core/        # Core logic (e.g., post creation)
│   │   └── index.ts     # API endpoints and middleware
│   └── shared/          # Shared types and utilities
└── devvit.json          # Devvit app configuration
```

## How It Works: Splash to Game Flow

The application utilizes Devvit's interactive post capabilities to transition between two distinct modes:

1.  **Splash Mode (`splash.tsx`)**:
    *   The initial view rendered in the Reddit feed.
    *   Uses `requestExpandedMode(e.nativeEvent, 'game')` from `@devvit/web/client` to trigger the transition to a full-screen/expanded game experience.
2.  **Game Mode (`game.tsx`)**:
    *   The immersive experience that opens after the splash screen.
    *   The Devvit SDK expects the client script to export or define a `startGame(container)` function which receives an `HTMLElement` container to mount the application.

## Current Project Status

### What Works
- ✅ **Splash Screen**: Renders correctly with full Tailwind styling.
- ✅ **Interaction**: The "Tap to Start" button successfully triggers the mode transition.
- ✅ **Backend**: Core API endpoints (increment/decrement) and Reddit post creation are implemented.

### Known Issue: Blank Game Screen
Currently, transitioning from Splash to Game mode results in a **blank white screen** within the game panel. 

#### Investigation Details:
- **Symptom**: The game panel opens successfully, but the `App.tsx` component does not render its content.
- **Observations**: 
    - No runtime errors are caught in the console.
    - React is confirmed functional (as it powers the Splash screen).
    - The `startGame` function in `game.tsx` is correctly exported and contains standard React mounting logic.
- **Current Hypothesis**: This appears to be a lifecycle or mounting synchronization issue between the Devvit Web SDK and the bundled React entry point. We are currently investigating whether the `startGame` function needs to be explicitly exposed to the global scope or if the container lifecycle requires a specific timing hook.

## Learning Goals
- **Devvit Lifecycle**: Understanding the hand-off between Splash (Blocks/Inline) and Game (Web View) modes.
- **Embedded Apps**: Managing React mount points within a restricted host environment (Reddit).
- **Client-Server Communication**: Utilizing Devvit's specific Redis and Reddit API abstractions.

## Getting Started

### Prerequisites
- [Node.js 22+](https://nodejs.org/)
- [Devvit CLI](https://developers.reddit.com/docs/cli)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/guess-subdaily.git
   cd guess-subdaily
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
To run the project in development mode:
```bash
npm run dev
```

The app will be available for playtesting in your configured subreddit (see `devvit.json`).
