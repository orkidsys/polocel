"""Trade-related API endpoints."""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.council.orchestrator import CouncilOrchestrator

router = APIRouter()


class TradePrompt(BaseModel):
    """Trade prompt model."""
    prompt: str
    user_address: Optional[str] = None


class TradeProposal(BaseModel):
    """Trade proposal model."""
    risk_score: int
    consensus: int
    expected_outcome: str
    recommendation: str
    agent_analysis: dict


@router.post("/deliberate")
async def deliberate_trade(prompt: TradePrompt):
    """
    Initiate council deliberation for a trade.
    
    Example prompt: "Swap 10 USDC to CELO"
    """
    try:
        orchestrator = CouncilOrchestrator()
        proposal = await orchestrator.deliberate(prompt.prompt)
        
        return {
            "proposal": proposal,
            "status": "completed"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history")
async def get_trade_history(user_address: Optional[str] = None):
    """Get trade history for a user."""
    # TODO: Implement database query
    return {
        "trades": [],
        "total": 0
    }
