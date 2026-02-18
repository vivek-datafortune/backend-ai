import { Controller, Post, Body, Get } from '@nestjs/common';
import { SimpleChatbotService } from './01-simple-chatbot.service';

@Controller('api/chatbot')
export class SimpleChatbotController {
  constructor(private readonly chatbotService: SimpleChatbotService) {}

  /**
   * POST /api/chatbot/chat
   * Send a message to the chatbot
   */
  @Post('chat')
  async chat(@Body('message') message: string) {
    const response = await this.chatbotService.chat(message);
    return {
      userMessage: message,
      assistantResponse: response,
      timestamp: new Date(),
    };
  }

  /**
   * GET /api/chatbot/history
   * Get full conversation history
   */
  @Get('history')
  getHistory() {
    return {
      history: this.chatbotService.getHistory(),
    };
  }

  /**
   * POST /api/chatbot/reset
   * Reset conversation
   */
  @Post('reset')
  resetConversation() {
    this.chatbotService.resetConversation();
    return { message: 'Conversation reset' };
  }

  /**
   * POST /api/chatbot/single-turn
   * One-off chat without history
   */
  @Post('single-turn')
  async singleTurn(@Body('message') message: string) {
    const response = await this.chatbotService.singleTurnChat(message);
    return {
      userMessage: message,
      assistantResponse: response,
    };
  }
}
