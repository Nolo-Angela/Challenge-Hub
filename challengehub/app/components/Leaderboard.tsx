"use client";

type LeaderboardEntry = {
  id: number;
  username: string;
  points: number;
  completedChallenges: number;
  rank: number;
};

const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: 1,
    username: "ChallengeKing",
    points: 15000,
    completedChallenges: 25,
    rank: 1,
  },
  {
    id: 2,
    username: "VideoQueen",
    points: 12500,
    completedChallenges: 20,
    rank: 2,
  },
  {
    id: 3,
    username: "TrendSetter",
    points: 10000,
    completedChallenges: 18,
    rank: 3,
  },
];

function LeaderboardRow({ entry }: { entry: LeaderboardEntry }) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-[var(--app-card-border)] last:border-b-0">
      <div className="flex items-center space-x-4">
        <span className="text-2xl font-bold text-[var(--app-accent)]">#{entry.rank}</span>
        <div>
          <h3 className="font-medium">{entry.username}</h3>
          <p className="text-sm text-[var(--app-foreground-muted)]">{entry.completedChallenges} challenges completed</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold">{entry.points.toLocaleString()}</p>
        <p className="text-sm text-[var(--app-foreground-muted)]">points</p>
      </div>
    </div>
  );
}

export function Leaderboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">Leaderboard</h2>
      <div className="bg-[var(--app-card-bg)] backdrop-blur-md rounded-xl shadow-lg border border-[var(--app-card-border)] overflow-hidden">
        {mockLeaderboard.map((entry) => (
          <LeaderboardRow key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}