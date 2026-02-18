import { Injectable } from '@nestjs/common';
import { ChatAnthropic } from '@langchain/anthropic';
import { HumanMessage, AIMessage } from '@langchain/core/messages';

/**
 * LEARNING: Simple Chatbot Service
 * 
 * Concepts covered:
 * - Creating LLM instances (Anthropic Claude)
 * - Message history/conversation memory
 * - Calling LLM with messages
 */

@Injectable()
export class SimpleChatbotService {
  private llm: ChatAnthropic;
  private conversationHistory: (HumanMessage | AIMessage)[] = [];

  constructor() {
    // Initialize Anthropic Claude
    this.llm = new ChatAnthropic({
      modelName: 'claude-3-haiku-20240307',
      temperature: 0.7,
    });

    console.log('✓ Using Anthropic Claude 3 Haiku');

    if (!process.env.ANTHROPIC_API_KEY) {
      console.warn('⚠️  WARNING: ANTHROPIC_API_KEY not found in .env file');
    }
  }

  /**
   * Send a message and get a response
   * Maintains conversation history for context
   */
  async chat(userMessage: string): Promise<string> {
    try {
      // Add user message to history
      this.conversationHistory.push(new HumanMessage(userMessage));

      // Call LLM with full conversation history
      const response = await this.llm.invoke(this.conversationHistory);

      // Extract text response
      const assistantMessage = response.content as string;

      // Add AI response to history
      this.conversationHistory.push(new AIMessage(assistantMessage));

      return assistantMessage;
    } catch (error) {
      throw new Error(`Chat failed: ${error.message}`);
    }
  }

  /**
   * Get current conversation history
   */
  getHistory() {
    return this.conversationHistory;
  }

  /**
   * Reset conversation (start fresh)
   */
  resetConversation() {
    this.conversationHistory = [];
  }

  /**
   * Single turn chat (no history)
   */
  async singleTurnChat(message: string): Promise<string> {
    const response = await this.llm.invoke([new HumanMessage(message)]);
    return response.content as string;
  }
}
