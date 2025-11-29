# Game Hosting Website - Documentation

This document explains the **Game Hosting Website** project built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Zustand**. It covers setup, usage, features, and project structure.

---

## 1. Project Overview

The website allows users to:

- Browse a collection of HTML5 games.
- Search games in real-time by title.
- Filter games by categories (Action, Puzzle, Arcade, etc.).
- Play games embedded via iframe from [GameDistribution.com](https://gamedistribution.com/).
- Use bonus features like dark mode, favorites, recently played games, infinite scroll, and game ratings.

The project is fully **responsive**, designed for both desktop and mobile devices.

---

## 2. Features & How to Use Them

### **Core Features**

1. **Home Page (`/`)**
   - **Browse Games:** Scroll through the grid of games. Infinite scroll loads more as you reach the bottom.
   - **Search:** Type the game name in the search bar; results update in real-time.
   - **Filter:** Select one or multiple categories using the filter bar to narrow down games.
   - **Featured Games:** The top section displays featured/popular games.

2. **Game Detail / Play Page (`/games/[slug]`)**
   - Click a game card or "Play" button to navigate here.
   - **Game Iframe:** Embedded game loads inside a responsive container.
   - **Fullscreen Mode:** Click the "Fullscreen" button to expand the game to full screen.
   - **Centered & No Scroll:** The iframe container is centered and sized to avoid scrolling.
   - **Related Games:** Displayed at the bottom for quick navigation to similar games.
   - **Error Handling:** If the game fails to load, an error message and reload option appear.

3. **Navigation**
   - **Header:** Contains logo, navigation, and a **favorites icon (heart)**.
   - **Breadcrumbs:** Show the path on the game page.
   - **Back Button:** Return to the home page.
   - **Favorites Page:** Click the heart icon in the header to navigate to the Favorites page.

---

### **Bonus Features**

1. **Dark Mode Toggle**
   - Switch between light and dark themes via the header.
   - The selection is saved using `localStorage`.

2. **Favorite Games**
   - **From Game Card:** Click the heart icon on a game card to add/remove it from favorites.
   - **From Header:** Click the heart icon in the header to go to the Favorites page.
   - Favorites are persisted using `localStorage` via Zustand.

3. **Recently Played Games**
   - Automatically tracks games you have played.
   - Stored in the Zustand store with persistence.

4. **Game Ratings**
   - Rate games using **star icons** directly on the game card or on the game page.
   - Ratings are stored in Zustand (optionally persist in `localStorage`).

5. **Infinite Scroll**
   - Only a subset of games is loaded initially.
   - Scroll down to load additional games automatically.

6. **Smooth Page Transitions**
   - Animations make navigation between pages visually smooth.

7. **Lazy Loading of Images**
   - Game thumbnails are optimized and lazy-loaded for performance.
   - Featured games load faster using `priority` in `next/image`.

8. **Share Game Link**
   - Share any game with a friend using the **Share button** on the game page.
   - Clicking the Share button copies the game’s link to the clipboard.
   - A small “Link copied!” popup appears to confirm success.
   - Allows quick sharing through messaging apps or social media.
---

## 3. Setup Instructions

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd <project-folder>

Install dependencies:
npm install
# or
yarn


Run the development server:
npm run dev
# or
yarn dev


Open the app in a browser

Visit http://localhost:3000


How to Use :

Browse Games: Scroll through the home page or use infinite scroll to load more.

Search: Type the game name in the search bar; results update in real-time.

Filter: Select one or multiple categories to filter games.

Play a Game: Click on a game card or the play button to open the Game Detail page.

Use fullscreen mode for better experience.

Related games are displayed at the bottom.

Dark Mode: Toggle from header (persists using localStorage zustand).

Favorites:

Click the start icon on a game card to add/remove a game to favorites.

Click the heart icon in the header to navigate to the Favorites page.

Game Ratings:

Click on star icons on a game card or game page to rate the game.

Ratings are saved in state (zustand).

Recently Played: Automatically tracked when a game is opened.







=========================================THE END================================================================"# my-game-hosting" 
