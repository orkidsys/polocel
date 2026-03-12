'use client';

import { useState } from 'react';

interface TradePromptProps {
  onSubmit: (prompt: string) => void;
}

export default function TradePrompt({ onSubmit }: TradePromptProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="cyberpunk-border p-6 rounded-lg bg-black/50">
      <h2 className="text-2xl font-bold mb-4 text-cyan-400">
        Submit Trade Prompt
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Swap 10 USDC to CELO"
          className="w-full px-4 py-2 bg-gray-900 border border-cyan-400 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-cyan-400 text-black font-bold rounded hover:bg-cyan-300 transition"
        >
          Submit to Council
        </button>
      </form>
    </div>
  );
}
