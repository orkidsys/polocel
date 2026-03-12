'use client';

interface TradeProposalProps {
  proposal: {
    risk_score: number;
    consensus: number;
    expected_outcome: string;
    recommendation: string;
    summary?: string;
    agent_analysis?: Record<string, string>;
  };
}

export default function TradeProposal({ proposal }: TradeProposalProps) {
  const isApproved = proposal.recommendation.toLowerCase() === 'approve';

  return (
    <div className="cyberpunk-border p-6 rounded-lg bg-black/50">
      <h2 className="text-3xl font-bold mb-6 text-cyan-400">
        Council Proposal
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="p-4 bg-gray-900/50 rounded">
          <p className="text-gray-400 mb-2">Risk Score</p>
          <p className="text-4xl font-bold text-red-400">{proposal.risk_score}/100</p>
        </div>
        
        <div className="p-4 bg-gray-900/50 rounded">
          <p className="text-gray-400 mb-2">Consensus</p>
          <p className="text-4xl font-bold text-green-400">{proposal.consensus}%</p>
        </div>
      </div>
      
      <div className="mb-6">
        <p className="text-gray-400 mb-2">Expected Outcome</p>
        <p className="text-lg text-white">{proposal.expected_outcome}</p>
      </div>
      
      {proposal.summary && (
        <div className="mb-6">
          <p className="text-gray-400 mb-2">Summary</p>
          <p className="text-white">{proposal.summary}</p>
        </div>
      )}
      
      <div className="flex gap-4">
        <button
          className={`px-8 py-3 font-bold rounded transition ${
            isApproved
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-600 text-gray-300 cursor-not-allowed'
          }`}
          disabled={!isApproved}
        >
          Approve Trade
        </button>
        <button
          className="px-8 py-3 bg-red-500 text-white font-bold rounded hover:bg-red-600 transition"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
