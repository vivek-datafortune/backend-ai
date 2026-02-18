# LangChain Basics - Learning Guide

## What You'll Learn
- How to initialize LLM providers (OpenAI, Anthropic)
- Message-based conversation patterns
- Conversation memory/history
- Basic prompt handling

## Key Concepts

### 1. Language Models (LLMs)
```typescript
const llm = new ChatOpenAI({ modelName: 'gpt-4' });
```
- LLMs are the core AI component
- Different providers: OpenAI, Anthropic, Ollama, etc.
- Different models have different capabilities/costs

### 2. Messages
- `HumanMessage`: User input
- `AIMessage`: Assistant response
- `SystemMessage`: Instructions for the AI
- Messages form a conversation history/context

### 3. Invoke Pattern
```typescript
const response = await llm.invoke([messages]);
```
- `.invoke()` sends messages to LLM
- Returns the model's response
- Maintains context through message array

### 4. Temperature
- Range: 0.0 to 2.0
- 0.0 = deterministic (same answer always)
- 1.0 = balanced creativity
- 2.0 = highly creative/random

## Next Steps After This Module

1. **Add Prompt Templates** - Structure prompts dynamically
2. **Add Output Parsers** - Parse structured responses
3. **Add Chains** - Combine LLMs into workflows
4. **Add Tools/Agents** - Let AI use external tools

## Environment Setup

Required:
- `OPENAI_API_KEY` - OpenAI API key
- Or `ANTHROPIC_API_KEY` - Anthropic API key

## Testing Locally

```bash
# Run the app
npm run start:dev

# Test the chatbot
curl -X POST http://localhost:3000/api/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello! What is LangChain?"}'
```

## Files in This Module

- `01-simple-chatbot.service.ts` - Core chatbot logic
- `01-simple-chatbot.controller.ts` - API endpoints
- `concepts.md` - This file (learning guide)
