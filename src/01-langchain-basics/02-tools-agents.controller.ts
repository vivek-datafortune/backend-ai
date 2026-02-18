import { Controller, Post, Body, Get } from '@nestjs/common';
import { ToolsAgentsService } from './02-tools-agents.service';

@Controller('api/agent')
export class ToolsAgentsController {
  constructor(private readonly agentService: ToolsAgentsService) {}

  /**
   * POST /api/agent/run
   * Run the agent with a query
   * The agent will automatically use tools as needed
   */
  @Post('run')
  async runAgent(@Body('query') query: string) {
    const result = await this.agentService.runAgent(query);
    return {
      query,
      answer: result.output,
      toolsUsed: result.steps.length,
      steps: result.steps,
      timestamp: new Date(),
    };
  }

  /**
   * GET /api/agent/tools
   * List all available tools
   */
  @Get('tools')
  getTools() {
    return {
      tools: this.agentService.getAvailableTools(),
    };
  }
}
