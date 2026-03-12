"""Base agent class."""
from crewai import Agent
from langchain_community.llms import Groq
from app.config import settings


def get_groq_llm():
    """Get Groq LLM instance."""
    return Groq(
        groq_api_key=settings.GROQ_API_KEY,
        model_name=settings.GROQ_MODEL,
        temperature=0.7,
    )


class BaseAgent:
    """Base class for all agents."""
    
    def __init__(self, role: str, goal: str, backstory: str):
        """Initialize base agent."""
        self.role = role
        self.goal = goal
        self.backstory = backstory
        self.llm = get_groq_llm()
        self.agent = Agent(
            role=role,
            goal=goal,
            backstory=backstory,
            llm=self.llm,
            verbose=True,
            allow_delegation=False,
        )
