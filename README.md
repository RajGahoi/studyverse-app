# 🛰️ StudyVerse — Cross-Platform App (Desktop & Mobile)

StudyVerse is an all-in-one gamified productivity, study room, focus tracker, and distraction manager app built to run everywhere: on **Android**, **iOS**, **Windows**, **macOS**, and **Linux**.

---

## 🌟 Key Features
- **Study Timer & Pomodoro**: Visual countdown, ambient soundscapes, full mission tracker.
- **Study Rooms & Together Mode**: Realtime multiplayer study rooms with synchronized timers and shared study whiteboards.
- **Gamified Progression**: Level up your pet companion, unlock ranks, badges, and streaks.
- **Distraction Replay & Mission Reports**: Log sessions, review focus ratios, and visualize study habits.
- **AI Study Insights**: Smart recommendations and personalized study advice.
- **Flashcards & Habit Tracker**: Spaced repetition flashcards and daily habit streaks.
- **Universal Cloud Sync**: Seamless cross-device synchronization powered by the live global cloud backend (`https://studyverse-backend-d0f4.onrender.com`).

---

## 📱 How to Install on Mobile (Phone & Tablet)
No app store fee required! StudyVerse is a Progressive Web App (PWA):
1. Open the live app link in **Chrome**, **Safari**, or **Brave** on your phone.
2. Tap the menu (**⋮** or Share button) and select **"Add to Home Screen"** or **"Install App"**.
3. StudyVerse will install directly onto your home screen and run full-screen just like a native app.

---

## 💻 How to Run on Desktop (PC / Mac / Linux)
### Option A: Install from Browser (PWA)
1. Open the live app URL in Chrome or Edge on your PC.
2. Click the install icon in the URL bar (or the in-app "Install" banner).
3. The app opens in its own standalone desktop window.

### Option B: Run via Electron
```bash
git clone https://github.com/RajGahoi/studyverse-app.git
cd studyverse-app
npm install
npm start
```

---

## 🌐 Live Backend Service
- Global Cloud API: `https://studyverse-backend-d0f4.onrender.com`
- Health check: `https://studyverse-backend-d0f4.onrender.com/health`
- WebSocket server: Socket.io on port 443 (SSL/WSS)
