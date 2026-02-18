# Tools & Agents - Learning Guide

## What You'll Learn
- How to create custom tools (functions) for AI to use
- How agents decide which tools to call
- Tool schemas with Zod validation
- Function calling / Tool calling pattern

## Key Concepts

### 1. Tools = Functions AI Can Call
Tools are like giving the AI superpowers. Instead of just generating text, it can:
- Do math calculations
- Get current date/time
- Call APIs
- Query databases
- Run code

### 2. Agents = AI That Decides Which Tools to Use
```
User: "What's 25 * 17 + 100?"
Agent thinks: "I need the calculator tool"
Agent calls: calculator("25 * 17 + 100")
Tool returns: "525"
Agent responds: "The answer is 525"
```

### 3. Tool Schema (Zod)
Defines what inputs a tool accepts:
```typescript
schema: z.object({
  expression: z.string().describe('The math expression'),
})
```

## Available Tools

### 1. Calculator
- **Purpose:** Solve math problems
- **Input:** Mathematical expression as string
- **Example:** "2 + 2", "100 * 5 - 20"

### 2. Get Current DateTime
- **Purpose:** Get current date/time
- **Input:** None
- **Example:** No input needed

### 3. Count String Length
- **Purpose:** Count characters in text
- **Input:** Text string
- **Example:** "Hello World"

### 4. Reverse String
- **Purpose:** Reverse text
- **Input:** Text string
- **Example:** "LangChain" → "niahCgnaL"

### 5. Generate Random Number
- **Purpose:** Generate random number in range
- **Input:** min and max numbers
- **Example:** min: 1, max: 100

## Testing the Agent

### See Available Tools
```bash
curl http://localhost:3000/api/agent/tools
```

### Example Queries

**Math calculation:**
```bash
curl -X POST http://localhost:3000/api/agent/run \
  -H "Content-Type: application/json" \
  -d '{"query": "What is 157 * 23?"}'
```

**Current date/time:**
```bash
curl -X POST http://localhost:3000/api/agent/run \
  -H "Content-Type: application/json" \
  -d '{"query": "What time is it right now?"}'
```

**Multiple tools:**
```bash
curl -X POST http://localhost:3000/api/agent/run \
  -H "Content-Type: application/json" \
  -d '{"query": "Calculate 50 * 2, then reverse the result as a string"}'
```

**String manipulation:**
```bash
curl -X POST http://localhost:3000/api/agent/run \
  -H "Content-Type: application/json" \
  -d '{"query": "How many characters are in the word LangChain?"}'
```

**Random number:**
```bash
curl -X POST http://localhost:3000/api/agent/run \
  -H "Content-Type: application/json" \
  -d '{"query": "Give me a random number between 1 and 100"}'
```

## How It Works

1. **User asks a question** → "What is 25 * 17?"
2. **Agent analyzes** → "I need to use the calculator tool"
3. **Agent calls tool** → `calculator("25 * 17")`
4. **Tool executes** → Returns "425"
5. **Agent responds** → "The answer is 425"

## PowerShell Testing

```powershell
# List tools
curl http://localhost:3000/api/agent/tools

# Ask the agent to do math
curl -X POST http://localhost:3000/api/agent/run `
  -H "Content-Type: application/json" `
  -d '{"query": "What is 999 + 1?"}'

# Complex query using multiple tools
curl -X POST http://localhost:3000/api/agent/run `
  -H "Content-Type: application/json" `
  -d '{"query": "Calculate 10 * 5, then tell me how many characters are in the result"}'
```

## Expected Response Format

```json
{
  "query": "What is 25 * 17?",
  "answer": "The answer is 425",
  "toolsUsed": 1,
  "steps": [
    {
      "action": "calculator",
      "input": {"expression": "25 * 17"},
      "observation": "425"
    }
  ],
  "timestamp": "2026-02-18T..."
}
```

## Key Differences from Simple Chatbot

| Feature | Simple Chatbot | Tools & Agents |
|---------|---------------|----------------|
| Can do math | ❌ No (just guesses) | ✅ Yes (uses calculator) |
| Gets real-time data | ❌ No | ✅ Yes (tools can fetch data) |
| Function calling | ❌ No | ✅ Yes |
| Verbose logging | ❌ No | ✅ Yes (shows thinking) |

## Next Steps

Once you master this, you can create tools for:
- 🔍 Web search (Google, Bing)
- 🗄️ Database queries
- 📧 Sending emails
- 🌤️ Weather API
- 📊 Data analysis
- 🔗 Any API integration!

## Important Notes

- Set `verbose: true` in AgentExecutor to see agent's thinking process
- Tools should have clear descriptions (helps agent decide when to use them)
- Tool schemas define expected inputs with type safety
- Agent automatically handles tool selection and orchestration
