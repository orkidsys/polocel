"""Market data API endpoints."""
from fastapi import APIRouter
from app.market.prices import get_token_price

router = APIRouter()


@router.get("/price/{token}")
async def get_price(token: str):
    """Get current token price."""
    try:
        price = await get_token_price(token)
        return {
            "token": token,
            "price": price,
            "timestamp": None  # TODO: Add timestamp
        }
    except Exception as e:
        return {
            "error": str(e),
            "token": token
        }
