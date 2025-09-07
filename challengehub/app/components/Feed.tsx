"use client";

import { useState } from "react";
import { Button } from "./DemoComponents";
import { ChallengeCard } from "./ChallengeCard";
import { UploadModal } from "./UploadModal";

const mockChallenges = [
  {
    id: 1,
    title: "#IceBucketChallenge",
    description: "Raise awareness for ALS by dumping a bucket of ice water on your head!",
    videoCount: 1500000,
  },
  {
    id: 2,
    title: "#MannequinChallenge",
    description: "Freeze in place like a mannequin with your friends.",
    videoCount: 2300000,
  },
  {
    id: 3,
    title: "#InMyFeelingsChallenge",
    description: "Dance alongside a moving car to Drake's song.",
    videoCount: 1700000,
  },
];

export function Feed() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Active Challenges</h2>
        <Button onClick={() => setIsUploadModalOpen(true)}>Upload Video</Button>
      </div>
      <div className="space-y-4">
        {mockChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </div>
      {isUploadModalOpen && <UploadModal onClose={() => setIsUploadModalOpen(false)} />}
    </div>
  );
}