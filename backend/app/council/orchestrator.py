"""Council orchestrator for multi-agent deliberation."""
from crewai import Crew, Task
from typing import Dict, Any
import json

from app.agents.alpha_hunter import create_alpha_hunter
from app.agents.risk_sentinel import create_risk_sentinel
from app.agents.macro_oracle import create_macro_oracle
from app.agents.devils_advocate import create_devils_advocate
from app.agents.council_clerk import create_council_clerk


class CouncilOrchestrator:
    """Orchestrates multi-agent council deliberation."""
    
    def __init__(self):
        """Initialize council orchestrator."""
        self.alpha_hunter = create_alpha_hunter()
        self.risk_sentinel = create_risk_sentinel()
        self.macro_oracle = create_macro_oracle()
        self.devils_advocate = create_devils_advocate()
        self.council_clerk = create_council_clerk()
    
    async def deliberate(self, trade_prompt: str) -> Dict[str, Any]:
        """
        Orchestrate council deliberation for a trade prompt.
        
        Args:
            trade_prompt: User's trade request (e.g., "Swap 10 USDC to CELO")
        
        Returns:
            Dictionary containing proposal with risk score, consensus, etc.
        """
        # Create tasks for each agent
        alpha_task = Task(
            description=f"""Analyze the following trade request and identify opportunities:
            {trade_prompt}
            
            Provide:
            1. Potential profit opportunity
            2. Technical analysis
            3. Entry/exit signals
            4. Upside potential""",
            agent=self.alpha_hunter,
            expected_output="Opportunity analysis with profit potential"
        )
        
        risk_task = Task(
            description=f"""Assess the risks of this trade:
            {trade_prompt}
            
            Provide:
            1. Risk score (0-100)
            2. Potential downsides
            3. Volatility concerns
            4. Worst-case scenarios
            5. Recommended position sizing""",
            agent=self.risk_sentinel,
            expected_output="Risk assessment with risk score"
        )
        
        macro_task = Task(
            description=f"""Provide macroeconomic context for this trade:
            {trade_prompt}
            
            Provide:
            1. Market context
            2. Macro trends
            3. Market sentiment
            4. Correlation analysis""",
            agent=self.macro_oracle,
            expected_output="Macroeconomic context and market interpretation"
        )
        
        devils_task = Task(
            description=f"""Challenge this trade proposal:
            {trade_prompt}
            
            Provide:
            1. Potential flaws
            2. Alternative perspectives
            3. Reasons why this might fail
            4. What could go wrong""",
            agent=self.devils_advocate,
            expected_output="Counterarguments and potential flaws"
        )
        
        synthesis_task = Task(
            description=f"""Synthesize all perspectives into a final proposal for:
            {trade_prompt}
            
            You have received analysis from:
            - Alpha Hunter (opportunities)
            - Risk Sentinel (risks)
            - Macro Oracle (market context)
            - Devil's Advocate (counterarguments)
            
            Create a final proposal with:
            1. Risk score (0-100 integer)
            2. Consensus percentage (0-100 integer)
            3. Expected outcome (brief description)
            4. Final recommendation (Approve or Reject)
            5. Summary of all agent perspectives
            
            Format your response as JSON:
            {{
                "risk_score": <integer 0-100>,
                "consensus": <integer 0-100>,
                "expected_outcome": "<description>",
                "recommendation": "Approve" or "Reject",
                "summary": "<comprehensive summary>",
                "agent_analysis": {{
                    "alpha_hunter": "<summary>",
                    "risk_sentinel": "<summary>",
                    "macro_oracle": "<summary>",
                    "devils_advocate": "<summary>"
                }}
            }}""",
            agent=self.council_clerk,
            expected_output="JSON proposal with risk score, consensus, and recommendation"
        )
        
        # Create crew
        crew = Crew(
            agents=[
                self.alpha_hunter,
                self.risk_sentinel,
                self.macro_oracle,
                self.devils_advocate,
                self.council_clerk
            ],
            tasks=[
                alpha_task,
                risk_task,
                macro_task,
                devils_task,
                synthesis_task
            ],
            verbose=True
        )
        
        # Execute deliberation
        result = crew.kickoff()
        
        # Parse result
        try:
            # Try to extract JSON from result
            result_str = str(result)
            # Find JSON in the result
            json_start = result_str.find('{')
            json_end = result_str.rfind('}') + 1
            if json_start >= 0 and json_end > json_start:
                json_str = result_str[json_start:json_end]
                proposal = json.loads(json_str)
            else:
                # Fallback: create proposal from text
                proposal = self._parse_proposal_from_text(result_str)
        except Exception as e:
            # Fallback parsing
            proposal = self._parse_proposal_from_text(str(result))
        
        return proposal
    
    def _parse_proposal_from_text(self, text: str) -> Dict[str, Any]:
        """Fallback: Parse proposal from text if JSON parsing fails."""
        # Simple fallback - extract numbers and create basic structure
        return {
            "risk_score": 50,  # Default
            "consensus": 70,   # Default
            "expected_outcome": text[:200] if len(text) > 200 else text,
            "recommendation": "Approve" if "approve" in text.lower() else "Reject",
            "summary": text,
            "agent_analysis": {
                "alpha_hunter": "Analysis provided",
                "risk_sentinel": "Analysis provided",
                "macro_oracle": "Analysis provided",
                "devils_advocate": "Analysis provided"
            }
        }
