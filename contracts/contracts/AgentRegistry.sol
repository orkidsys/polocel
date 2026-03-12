// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AgentRegistry
 * @dev Registry for AI agents with metadata and reputation
 */
contract AgentRegistry is Ownable {
    struct Agent {
        address owner;
        string name;
        string description;
        string endpoint; // API endpoint for external agents
        uint256 reputationScore;
        uint256 totalTrades;
        uint256 successfulTrades;
        bool isActive;
        uint256 createdAt;
    }

    mapping(address => Agent) public agents;
    mapping(address => bool) public registeredAgents;
    address[] public agentList;

    event AgentRegistered(address indexed agentAddress, string name);
    event AgentUpdated(address indexed agentAddress, uint256 reputationScore);
    event AgentDeactivated(address indexed agentAddress);

    /**
     * @dev Register a new AI agent
     */
    function registerAgent(
        address agentAddress,
        string memory name,
        string memory description,
        string memory endpoint
    ) external {
        require(!registeredAgents[agentAddress], "Agent already registered");
        require(bytes(name).length > 0, "Name cannot be empty");

        agents[agentAddress] = Agent({
            owner: msg.sender,
            name: name,
            description: description,
            endpoint: endpoint,
            reputationScore: 0,
            totalTrades: 0,
            successfulTrades: 0,
            isActive: true,
            createdAt: block.timestamp
        });

        registeredAgents[agentAddress] = true;
        agentList.push(agentAddress);

        emit AgentRegistered(agentAddress, name);
    }

    /**
     * @dev Update agent reputation after a trade
     */
    function updateReputation(
        address agentAddress,
        bool success
    ) external onlyOwner {
        require(registeredAgents[agentAddress], "Agent not registered");
        
        Agent storage agent = agents[agentAddress];
        agent.totalTrades++;
        
        if (success) {
            agent.successfulTrades++;
        }

        // Calculate reputation score (success rate * 100)
        if (agent.totalTrades > 0) {
            agent.reputationScore = (agent.successfulTrades * 100) / agent.totalTrades;
        }

        emit AgentUpdated(agentAddress, agent.reputationScore);
    }

    /**
     * @dev Deactivate an agent
     */
    function deactivateAgent(address agentAddress) external {
        require(
            agents[agentAddress].owner == msg.sender || msg.sender == owner(),
            "Not authorized"
        );
        agents[agentAddress].isActive = false;
        emit AgentDeactivated(agentAddress);
    }

    /**
     * @dev Get agent count
     */
    function getAgentCount() external view returns (uint256) {
        return agentList.length;
    }

    /**
     * @dev Get agent by index
     */
    function getAgentByIndex(uint256 index) external view returns (Agent memory) {
        require(index < agentList.length, "Index out of bounds");
        return agents[agentList[index]];
    }
}
