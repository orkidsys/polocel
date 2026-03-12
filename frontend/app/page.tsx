'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-bold mb-4 cyberpunk-glow text-cyan-400">
          Polocel
        </h1>
        <p className="text-xl mb-8 text-gray-300">
          AI-Powered DeFi Trading on Celo
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            href="/council"
            className="p-6 border-2 border-cyan-400 rounded-lg hover:bg-cyan-400/10 transition"
          >
            <h2 className="text-2xl font-bold mb-2 text-cyan-400">
              Council Room
            </h2>
            <p className="text-gray-400">
              Enter the Council Room and submit trade prompts for AI deliberation
            </p>
          </Link>
          
          <Link
            href="/marketplace"
            className="p-6 border-2 border-purple-400 rounded-lg hover:bg-purple-400/10 transition"
          >
            <h2 className="text-2xl font-bold mb-2 text-purple-400">
              Agent Marketplace
            </h2>
            <p className="text-gray-400">
              Browse and discover AI agents for your trading strategies
            </p>
          </Link>
        </div>
        
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-4">How It Works</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-300">
            <li>Submit a trade prompt (e.g., &quot;Swap 10 USDC to CELO&quot;)</li>
            <li>Five AI agents debate the trade in real-time</li>
            <li>Review the proposal with risk score and consensus</li>
            <li>Approve or reject the trade</li>
            <li>If approved, trade executes on-chain via Ubeswap</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
