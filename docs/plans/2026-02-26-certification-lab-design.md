# Design: Claude Certification Lab

**Date:** 2026-02-26
**Goal:** Study project for Claude Certified Architect - Foundations exam

## Decisions
- **Language:** TypeScript / Node.js
- **Theme:** Mini Customer Support Agent (Exam Scenario 1)
- **Approach:** Monorepo with progressive modules
- **Learning order:** D3 → D2 → D1 → D4 → D5

## Architecture
Monorepo with workspace packages. Each package maps to exam exercises:
- `packages/mcp-server/` — Custom MCP tools (Domain 2)
- `packages/agent-core/` — Agentic loop + Agent SDK (Domain 1)
- `packages/multi-agent/` — Coordinator-subagent system (Domain 1+5)

The `.claude/` directory IS the Domain 3 exercise — configuring it is the first learning module.

Domains 4 (Prompt Engineering) and 5 (Context Management) are practiced transversally across all packages.

## Study Method
For each domain:
1. Theory — review task statements from exam guide
2. Concepts — explain with examples
3. Hands-on — build in the project
4. Exam questions — review sample questions
5. Track progress — update CLAUDE.md checkboxes
