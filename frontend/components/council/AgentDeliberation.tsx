'use client';

interface AgentDeliberationProps {
  prompt: string;
}

export default function AgentDeliberation({ prompt }: AgentDeliberationProps) {
  return (
    <div className="cyberpunk-border p-6 rounded-lg bg-black/50">
      <h2 className="text-2xl font-bold mb-4 text-purple-400">
        Council Deliberation
      </h2>
      <p className="text-gray-400 mb-4">Analyzing: {prompt}</p>
      
      <div className="space-y-4">
        <div className="p-4 bg-gray-900/50 rounded border border-cyan-400/30">
          <p className="text-cyan-400 font-bold">Alpha Hunter analyzing...</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded border border-red-400/30">
          <p className="text-red-400 font-bold">Risk Sentinel assessing...</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded border border-blue-400/30">
          <p className="text-blue-400 font-bold">Macro Oracle evaluating...</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded border border-yellow-400/30">
          <p className="text-yellow-400 font-bold">Devil&apos;s Advocate challenging...</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded border border-green-400/30">
          <p className="text-green-400 font-bold">Council Clerk synthesizing...</p>
        </div>
      </div>
      
      <p className="mt-4 text-gray-500 text-sm">
        Agents are deliberating... This may take 30-60 seconds.
      </p>
    </div>
  );
}
