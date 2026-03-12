// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SentimentOracle
 * @dev Records council's market outlook on-chain
 */
contract SentimentOracle is Ownable {
    struct MarketSentiment {
        uint256 timestamp;
        uint256 bullishScore; // 0-100
        uint256 bearishScore; // 0-100
        string marketOutlook; // "Bullish", "Bearish", "Neutral"
        bytes32 tradeHash;
    }

    MarketSentiment[] public sentimentHistory;
    MarketSentiment public latestSentiment;

    event SentimentRecorded(
        uint256 indexed timestamp,
        uint256 bullishScore,
        uint256 bearishScore,
        string marketOutlook
    );

    /**
     * @dev Record market sentiment from council
     */
    function recordSentiment(
        uint256 bullishScore,
        uint256 bearishScore,
        string memory marketOutlook,
        bytes32 tradeHash
    ) external onlyOwner {
        require(bullishScore <= 100, "Bullish score out of range");
        require(bearishScore <= 100, "Bearish score out of range");

        MarketSentiment memory sentiment = MarketSentiment({
            timestamp: block.timestamp,
            bullishScore: bullishScore,
            bearishScore: bearishScore,
            marketOutlook: marketOutlook,
            tradeHash: tradeHash
        });

        sentimentHistory.push(sentiment);
        latestSentiment = sentiment;

        emit SentimentRecorded(
            block.timestamp,
            bullishScore,
            bearishScore,
            marketOutlook
        );
    }

    /**
     * @dev Get sentiment history count
     */
    function getSentimentCount() external view returns (uint256) {
        return sentimentHistory.length;
    }

    /**
     * @dev Get sentiment by index
     */
    function getSentimentByIndex(
        uint256 index
    ) external view returns (MarketSentiment memory) {
        require(index < sentimentHistory.length, "Index out of bounds");
        return sentimentHistory[index];
    }
}
