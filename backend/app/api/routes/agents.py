"""Agent-related API endpoints."""
from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def list_agents():
    """List all registered agents."""
    # TODO: Query AgentRegistry contract
    return {
        "agents": [],
        "total": 0
    }


@router.get("/{agent_id}")
async def get_agent(agent_id: str):
    """Get agent details."""
    # TODO: Query AgentRegistry contract
    return {
        "id": agent_id,
        "name": "",
        "reputation": 0
    }
