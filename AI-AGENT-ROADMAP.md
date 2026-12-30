# AI Agent & RAG Learning Roadmap (Python + Ollama)

Day-by-day DIY build checklist to learn and code the **codestorywithMIK** AI project stack locally (100% free using **Ollama** — e.g. `qwen3:4b`).

## Part 1: AI Fundamentals (Before Coding)
- [ ] **Day 1:** How LLMs work, tokens, embeddings & cosine similarity (Lec 1–3)
- [ ] **Day 2:** Vector databases & what RAG solves (Lec 4–5)
- [ ] **Day 3:** Transformers, Q/K/V self-attention & context windows (Lec 6–9)
- [ ] **Day 4:** Parameters, fine-tuning vs. RAG vs. prompting, hallucinations, LangChain/LangGraph (Lec 10–13)

## Part 2: Local Python + Ollama Agent & Tool Calling
- [ ] **Day 5:** Set up VS Code, Python `venv`, install Ollama & pull `qwen3:4b`; build first assistant using OpenAI-compatible client (Lec 1–3)
- [ ] **Day 6:** Chat loop, conversation memory & system prompt design (Lec 4–6)
- [ ] **Day 7:** Function / tool calling, weather API tool & chained multi-tool calls (Lec 7–9)
- [ ] **Day 8:** Debug logging, word-by-word streaming output & clean `Ctrl+C` handling (Lec 10–12)

## Part 3: RAG from Scratch, ChromaDB & FastMCP
- [ ] **Day 9:** Build RAG from scratch in pure Python (chunking, embeddings, cosine similarity, retrieval tool) (Lec 13–16)
- [ ] **Day 10:** Swap in **ChromaDB** vector store & add persistent save/resume chat memory (Lec 17–18)
- [ ] **Day 11:** Build a **FastMCP Server** (exposing RAG) + **MCP Client** (Lec 19–22)

## Rules for Learning
- Write every file and line yourself (no blind copy-pasting).
- Keep one small commit per day as you finish each step.
- Test edge cases (empty input, missing API/model errors, `Ctrl+C` exit).
