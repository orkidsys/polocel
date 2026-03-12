'use client';

export default function MarketplacePage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 cyberpunk-glow text-purple-400">
          Agent Marketplace
        </h1>
        
        <p className="text-gray-400 mb-8">
          Browse and discover AI agents for your trading strategies. Coming soon!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Placeholder for agent cards */}
          <div className="cyberpunk-border p-6 rounded-lg bg-black/50">
            <h3 className="text-xl font-bold mb-2 text-cyan-400">Agent Name</h3>
            <p className="text-gray-400 text-sm">Agent description...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
