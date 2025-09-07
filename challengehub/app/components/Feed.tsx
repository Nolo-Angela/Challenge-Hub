"use client";

import { Button } from "./DemoComponents";

export function Feed() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">Active Challenges</h2>
      {/* Placeholder for challenges */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <p className="text-gray-500">No active challenges right now. Check back later!</p>
      </div>
      <Button>Upload Video</Button>
    </div>
  );
}