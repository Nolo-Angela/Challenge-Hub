"use client";

import { Flame, Medal, TrendingUp } from "lucide-react";

const mockUser = {
  username: "ChallengeChampion",
  points: 25000,
  completedChallenges: 30,
  streak: 15,
  badges: ["Top 1% Contributor", "Challenge Master", "Viral Sensation"],
};

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="bg-[var(--app-card-bg)] backdrop-blur-md p-6 rounded-xl flex flex-col items-center justify-center text-center border border-[var(--app-card-border)]">
      <div className="text-[var(--app-accent)] mb-2">{icon}</div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-[var(--app-foreground-muted)]">{label}</p>
    </div>
  );
}

export function Profile() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-6">
        <div className="w-24 h-24 rounded-full bg-gray-300"></div>
        <div>
          <h2 className="text-3xl font-bold">{mockUser.username}</h2>
          <p className="text-[var(--app-foreground-muted)]">Challenge Enthusiast</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<Medal size={32} />} label="Challenges Completed" value={mockUser.completedChallenges} />
        <StatCard icon={<TrendingUp size={32} />} label="Total Points" value={mockUser.points.toLocaleString()} />
        <StatCard icon={<Flame size={32} />} label="Current Streak" value={`${mockUser.streak} days`} />
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4">Badges</h3>
        <div className="flex flex-wrap gap-4">
          {mockUser.badges.map((badge) => (
            <div key={badge} className="bg-[var(--app-card-bg)] backdrop-blur-md border border-[var(--app-card-border)] px-4 py-2 rounded-full text-sm font-medium">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}