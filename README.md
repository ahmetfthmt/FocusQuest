
![Header](https://capsule-render.vercel.app/api?type=egg&height=287&color=timeGradient&text=FocusQuest&textBg=false&animation=fadeIn)


# FocusQuest ⚔️🍅

FocusQuest is a gamified Pomodoro timer that turns your daily productivity into an epic RPG adventure. Level up your character, earn gold, collect rare gems, and maintain your focus streak—all while getting your real-world tasks done!

## ✨ Features

* **Gamified Productivity:** Complete focus sessions to earn XP and Gold.
* **Character Evolution:** Watch your avatar evolve and gain new titles as you level up.
* **Loot & Rewards:** 20% chance to discover a Rare Gem after a successful focus session!
* **In-Game Shop:** Spend your hard-earned Gold on cosmetics like the "Forest Theme", "Lofi Chill Music Pack", or "Ghost Mode".
* **Cloud Sync & Offline Mode:** Play as a guest with local storage, or log in with Google via Firebase to sync your progress across devices.
* **Share Your Glory:** Generate and download a "Glory Card" image of your victory to share with friends.
* **Immersive Audio & Visuals:** Enjoy synthesized sound effects, dynamic Framer Motion animations, and confetti celebrations.

## 🛠️ Tech Stack

* **Frontend:** React 19, Vite, TypeScript
* **Styling:** Tailwind CSS, Framer Motion (Animations), Lucide React (Icons)
* **State Management:** Zustand (with local persistence)
* **Backend/BaaS:** Firebase (Authentication, Firestore)
* **Utilities:** `html-to-image` (for sharing cards), `canvas-confetti`

## 🚀 Getting Started

### Prerequisites

* Node.js (v18 or higher)
* npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/focusquest.git
   cd focusquest
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Firebase:
   * Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/)
   * Enable Google Authentication and Firestore.
   * Rename `.env.example` to `.env` and fill in your Firebase configuration:
     ```env
     VITE_FIREBASE_API_KEY=your_api_key
     VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
     VITE_FIREBASE_PROJECT_ID=your_project_id
     VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
     VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
     VITE_FIREBASE_APP_ID=your_app_id
     VITE_FIRESTORE_DATABASE_ID=(default)
     ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## ☁️ Deployment (Render / Vercel)

When deploying to platforms like Render or Vercel, your `.env` file will not be uploaded (since it's in `.gitignore`). You must configure these environment variables in your hosting provider's dashboard:

1. Connect your GitHub repository to Render/Vercel.
2. Set the Build Command to `npm run build` and the Publish Directory to `dist`.
3. Go to the **Environment Variables** section in your Render/Vercel project settings.
4. Add all the variables from your `.env` file (e.g., `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, etc.).
5. **Important:** Once deployed, copy your new live URL (e.g., `https://focusquest.onrender.com`). Go to your Firebase Console -> Authentication -> Settings -> **Authorized domains** and add your new URL. Otherwise, Google Login will not work in production!

## 🎮 How to Play

1. **Start a Session:** Click the play button to start your focus timer.
2. **Don't Give Up:** If you try to stop the timer early, you'll lose potential XP and break your streak!
3. **Claim Rewards:** When the timer finishes, claim your XP, Gold, and potential Gems.
4. **Visit the Shop:** Use your Gold to unlock new features and themes.
5. **Level Up:** Keep focusing to reach Level 30 and unlock the ultimate glowing Crown avatar!

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
