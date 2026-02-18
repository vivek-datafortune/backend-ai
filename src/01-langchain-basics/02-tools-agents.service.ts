import { Injectable } from '@nestjs/common';
import { ChatAnthropic } from '@langchain/anthropic';
import { DynamicStructuredTool } from '@langchain/core/tools';
import { z } from 'zod';

/**
 * LEARNING: Tools & Agents
 *
 * Concepts covered:
 * - Creating custom tools (functions AI can call)
 * - Defining tool schemas with Zod
 * - Tool calling with Claude
 * - Binding tools to LLM
 */

export interface ToolCallStep {
  type: 'tool_call';
  tool: string;
  args: Record<string, unknown>;
  result: string;
}

export interface LLMResponseStep {
  type: 'llm_response';
  content: string;
}

export type AgentStep = ToolCallStep | LLMResponseStep;

@Injectable()
export class ToolsAgentsService {
  private llm: ChatAnthropic;
  private llmWithTools: any;
  private tools: DynamicStructuredTool[];

  constructor() {
    // Initialize LLM with tool support
    this.llm = new ChatAnthropic({
      modelName: 'claude-3-haiku-20240307',
      temperature: 0,
    });

    // Create tools
    this.tools = this.createTools();

    // Bind tools to create a version with tool calling
    this.llmWithTools = this.llm.bindTools(this.tools);

    console.log(
      '✓ Tools & Agents initialized with',
      this.tools.length,
      'tools',
    );
  }

  /**
   * Create custom tools for the agent
   */
  private createTools(): DynamicStructuredTool[] {
    // Tool 1: Calculator
    const calculatorTool = new DynamicStructuredTool({
      name: 'calculator',
      description:
        'Performs basic math calculations. Input should be a mathematical expression like "2 + 2" or "10 * 5".',
      schema: z.object({
        expression: z
          .string()
          .describe('The mathematical expression to evaluate'),
      }),
      func: async ({ expression }) => {
        try {
          // Safe eval using Function constructor
          // eslint-disable-next-line @typescript-eslint/no-implied-eval
          const result = Function(`'use strict'; return (${expression})`)();
          return Promise.resolve(`${expression} = ${result}`);
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : 'Unknown error';
          return Promise.resolve(`Error calculating: ${errorMessage}`);
        }
      },
    });

    // Tool 2: Get current date/time
    const dateTimeTool = new DynamicStructuredTool({
      name: 'get_current_datetime',
      description: 'Gets the current date and time. No input required.',
      schema: z.object({}),
      func: async () => {
        const now = new Date();
        const dateString = now.toLocaleString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZoneName: 'short',
        });
        return Promise.resolve(`Current date and time: ${dateString}`);
      },
    });

    // Tool 3: String length counter
    const stringLengthTool = new DynamicStructuredTool({
      name: 'count_string_length',
      description: 'Counts the number of characters in a string.',
      schema: z.object({
        text: z.string().describe('The text to count characters for'),
      }),
      func: async ({ text }) => {
        return Promise.resolve(
          `The text "${text}" has ${text.length} characters.`,
        );
      },
    });

    // Tool 4: Reverse string
    const reverseStringTool = new DynamicStructuredTool({
      name: 'reverse_string',
      description: 'Reverses a string.',
      schema: z.object({
        text: z.string().describe('The text to reverse'),
      }),
      func: async ({ text }) => {
        return Promise.resolve(text.split('').reverse().join(''));
      },
    });

    // Tool 5: Generate random number
    const randomNumberTool = new DynamicStructuredTool({
      name: 'generate_random_number',
      description: 'Generates a random number between min and max (inclusive).',
      schema: z.object({
        min: z.number().describe('Minimum value'),
        max: z.number().describe('Maximum value'),
      }),
      func: async ({ min, max }) => {
        const random = Math.floor(Math.random() * (max - min + 1)) + min;
        return Promise.resolve(
          `Random number between ${min} and ${max}: ${random}`,
        );
      },
    });

    return [
      calculatorTool,
      dateTimeTool,
      stringLengthTool,
      reverseStringTool,
      randomNumberTool,
    ];
  }

  /**
   * Run the agent with a query
   * The agent will decide which tools to use
   * Implements ReAct loop: Reason -> Act -> Observe -> repeat
   */
  async runAgent(
    query: string,
  ): Promise<{ output: string; steps: AgentStep[] }> {
    try {
      const steps: AgentStep[] = [];
      const messages: any[] = [{ role: 'user', content: query }];

      let iterations = 0;
      const maxIterations = 10; // Prevent infinite loops

      // ReAct loop: keep calling until no more tool calls
      while (iterations < maxIterations) {
        iterations++;

        console.log(`\n🔄 Iteration ${iterations}`);

        // Call the LLM
        const response = await this.llmWithTools.invoke(messages);

        // Add AI message to conversation
        messages.push(response);

        // Extract tool calls from response
        let toolCalls = response.tool_calls as
          | Array<{
              name: string;
              args: Record<string, unknown>;
              id?: string;
            }>
          | undefined;

        // Also check content array for tool_use objects (Claude format)
        if ((!toolCalls || toolCalls.length === 0) && Array.isArray(response.content)) {
          const toolUseItems = response.content.filter(
            (item: any) => item.type === 'tool_use',
          );
          if (toolUseItems.length > 0) {
            toolCalls = toolUseItems.map((item: any) => ({
              name: item.name,
              args: item.input || {},
              id: item.id,
            }));
          }
        }

        console.log(`📞 Tool calls found: ${toolCalls?.length || 0}`);

        if (!toolCalls || toolCalls.length === 0) {
          // No more tools needed - extract final answer
          const finalContent =
            typeof response.content === 'string'
              ? response.content
              : Array.isArray(response.content)
              ? response.content
                  .filter((item: any) => item.type === 'text')
                  .map((item: any) => item.text)
                  .join(' ')
              : JSON.stringify(response.content);

          console.log(`✅ Final answer: ${finalContent.substring(0, 100)}...`);

          steps.push({ type: 'llm_response', content: finalContent });

          return {
            output: finalContent,
            steps,
          };
        }

        // Execute each tool call
        for (const toolCall of toolCalls) {
          console.log(`🔧 Calling tool: ${toolCall.name}`);
          
          const tool = this.tools.find((t) => t.name === toolCall.name);
          if (tool) {
            const toolResult = await tool.invoke(toolCall.args);
            console.log(`   Result: ${toolResult}`);
            
            steps.push({
              type: 'tool_call',
              tool: toolCall.name,
              args: toolCall.args,
              result: toolResult,
            });

            // Add tool result to conversation
            messages.push({
              role: 'tool',
              content: toolResult,
              tool_call_id: toolCall.id || '',
            });
          }
        }
      }

      // Max iterations reached
      throw new Error(
        `Agent exceeded maximum iterations (${maxIterations}). The agent may be stuck in a loop.`,
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Agent execution failed: ${errorMessage}`);
    }
  }

  /**
   * List available tools
   */
  getAvailableTools() {
    return this.tools.map((tool) => ({
      name: tool.name,
      description: tool.description,
    }));
  }
}
