'use client';

import { useParams } from 'next/navigation';

export default function ChallengePage() {
  const { id } = useParams();

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">Challenge {id}</h2>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <p className="text-gray-500">Challenge details will be displayed here.</p>
      </div>
    </div>
  );
}