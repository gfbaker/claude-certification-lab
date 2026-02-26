# Claude Certification Lab

## Purpose
Hands-on study project for the **Claude Certified Architect - Foundations** certification exam.
This repo is a sandbox where we practice every exam domain with real code and exercises.

## Project Structure
- `packages/` — code modules created as we progress through domains
- `docs/study-notes/` — notes and summaries per domain
- `docs/plans/` — design docs and study plan
- `.claude/` — Claude Code configuration (rules, commands, skills)

## Tech Stack
- TypeScript / Node.js
- Claude Agent SDK (`@anthropic-ai/agent-sdk`)
- Claude API (`@anthropic-ai/sdk`)
- MCP SDK (`@modelcontextprotocol/sdk`)

## Theme
Mini Customer Support Agent — Scenario 1 from the exam. Covers 4/5 domains naturally.

## Study Progress

### Domain 3: Claude Code Configuration & Workflows (20%)
- [ ] CLAUDE.md hierarchy (user/project/directory)
- [ ] .claude/rules/ with YAML frontmatter path-scoping
- [ ] .claude/commands/ — custom slash commands
- [ ] .claude/skills/ — SKILL.md with frontmatter (context: fork, allowed-tools)
- [ ] @import syntax for modular config
- [ ] Plan mode vs direct execution
- [ ] Iterative refinement techniques
- [ ] CI/CD integration (-p flag, --output-format json, --json-schema)

### Domain 2: Tool Design & MCP Integration (18%)
- [ ] Tool descriptions — clear boundaries and differentiation
- [ ] Structured error responses (isError, errorCategory, isRetryable)
- [ ] Tool distribution across agents (4-5 max per agent)
- [ ] tool_choice config (auto, any, forced)
- [ ] MCP server config (.mcp.json vs ~/.claude.json)
- [ ] MCP resources for content catalogs
- [ ] Built-in tools (Read, Write, Edit, Bash, Grep, Glob)

### Domain 1: Agentic Architecture & Orchestration (27%)
- [ ] Agentic loop lifecycle (stop_reason: tool_use vs end_turn)
- [ ] Tool results in conversation history
- [ ] Coordinator-subagent patterns (hub-and-spoke)
- [ ] Subagent context isolation — explicit context passing
- [ ] AgentDefinition configuration
- [ ] Parallel subagent execution (multiple Task calls)
- [ ] Programmatic enforcement (hooks) vs prompt-based guidance
- [ ] PostToolUse hooks — data normalization
- [ ] Tool call interception — policy enforcement
- [ ] Task decomposition (prompt chaining vs dynamic)
- [ ] Session management (--resume, fork_session)
- [ ] Handoff patterns — structured escalation summaries

### Domain 4: Prompt Engineering & Structured Output (20%)
- [ ] Explicit criteria over vague instructions
- [ ] Few-shot prompting for ambiguous scenarios
- [ ] tool_use with JSON schemas for structured output
- [ ] tool_choice: auto vs any vs forced
- [ ] Schema design (required/optional, enums, nullable, "other" + detail)
- [ ] Validation-retry loops with error feedback
- [ ] Batch processing (Message Batches API, custom_id)
- [ ] Multi-instance review (independent review sessions)
- [ ] Multi-pass review (per-file + cross-file integration)

### Domain 5: Context Management & Reliability (15%)
- [ ] Progressive summarization risks
- [ ] "Lost in the middle" effect
- [ ] Trimming verbose tool outputs
- [ ] Persistent "case facts" blocks
- [ ] Escalation triggers and calibration
- [ ] Structured error propagation across agents
- [ ] Scratchpad files for long sessions
- [ ] /compact for context reduction
- [ ] Human review workflows — confidence calibration
- [ ] Information provenance — claim-source mappings
