"""Price fetching utilities."""
from web3 import Web3
from app.config import settings
from typing import Optional


# Initialize Web3 connection
w3 = Web3(Web3.HTTPProvider(settings.CELO_RPC_URL))


async def get_token_price(token_symbol: str) -> Optional[float]:
    """
    Get current token price.
    
    Args:
        token_symbol: Token symbol (e.g., "CELO", "cUSD", "USDC")
    
    Returns:
        Token price in USD or None if not found
    """
    # TODO: Implement actual price fetching from Ubeswap or price oracle
    # For now, return placeholder
    prices = {
        "CELO": 0.5,
        "cUSD": 1.0,
        "USDC": 1.0,
        "cEUR": 1.1,
    }
    
    return prices.get(token_symbol.upper())


async def get_token_address(token_symbol: str) -> Optional[str]:
    """Get token contract address."""
    # Celo mainnet token addresses
    addresses = {
        "CELO": "0x471EcE3750Da237f93B8E339c536989b8978a438",
        "cUSD": "0x765DE816845861e75A25fCA122bb6898B8B1282a",
        "cEUR": "0xD8763CBa276a3738E6DE85b4b3b5F2d0db8f6C31",
        "USDC": "0xceba9300f2b5a6b8E5b5d5F0B7C4B8F8F8F8F8F8",  # Verify this
    }
    
    return addresses.get(token_symbol.upper())
