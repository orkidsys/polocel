'use client';

import { useState } from 'react';
import TradePrompt from '@/components/council/TradePrompt';
import AgentDeliberation from '@/components/council/AgentDeliberation';
import TradeProposal from '@/components/council/TradeProposal';

export default function CouncilPage() {
  const [tradePrompt, setTradePrompt] = useState<string>('');
  const [deliberating, setDeliberating] = useState(false);
  const [proposal, setProposal] = useState<any>(null);

  const handleSubmitPrompt = async (prompt: string) => {
    setTradePrompt(prompt);
    setDeliberating(true);
    setProposal(null);
    
    try {
      const response = await fetch('http://localhost:8000/api/trade/deliberate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      
      const data = await response.json();
      setProposal(data.proposal);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setDeliberating(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 cyberpunk-glow text-cyan-400">
          Council Room
        </h1>
        
        <TradePrompt onSubmit={handleSubmitPrompt} />
        
        {deliberating && (
          <div className="mt-8">
            <AgentDeliberation prompt={tradePrompt} />
          </div>
        )}
        
        {proposal && (
          <div className="mt-8">
            <TradeProposal proposal={proposal} />
          </div>
        )}
      </div>
    </div>
  );
}
