"use client";

import Link from "next/link";
import { Button } from "./DemoComponents";

export type Challenge = {
  id: number;
  title: string;
  description: string;
  videoCount: number;
};

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <div className="bg-[var(--app-card-bg)] backdrop-blur-md rounded-xl shadow-lg p-6 flex items-center justify-between border border-[var(--app-card-border)]">
      <div>
        <h3 className="text-xl font-bold">{challenge.title}</h3>
        <p className="text-[var(--app-foreground-muted)]">{challenge.description}</p>
        <p className="text-sm text-[var(--app-foreground-muted)] mt-2">{challenge.videoCount.toLocaleString()} videos</p>
      </div>
      <Link href={`/challenge/${challenge.id}`} passHref>
        <Button>View Challenge</Button>
      </Link>
    </div>
  );
}