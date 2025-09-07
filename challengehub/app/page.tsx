"use client";

import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Leaderboard } from "./components/Leaderboard";
import { Profile } from "./components/Profile";

export default function App() {
  const [activeTab, setActiveTab] = useState("feed");

  return (
    <div className="flex flex-col min-h-screen font-sans text-[var(--app-foreground)] mini-app-theme from-[var(--app-background)] to-[var(--app-gray)]">
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1">
          {activeTab === "feed" && <Feed />}
          {activeTab === "leaderboard" && <Leaderboard />}
          {activeTab === "profile" && <Profile />}
        </main>
      </div>
    </div>
  );
}