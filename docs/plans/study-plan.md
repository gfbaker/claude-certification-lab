# Plan de Estudio — Claude Certified Architect: Foundations

**Examen:** Multiple choice, puntaje minimo 720/1000
**Escenarios:** 4 de 6 random (scenario-based questions)
**Fecha objetivo:** Marzo 2026

---

## Modulo 1: Claude Code Configuration & Workflows (20% del examen)

### 1.1 — CLAUDE.md: jerarquia, scoping y organizacion modular
**Task Statement 3.1**
- [ ] Teoria: jerarquia user-level (~/.claude/CLAUDE.md), project-level (.claude/CLAUDE.md), directory-level
- [ ] Teoria: user-level NO se comparte via version control
- [ ] Teoria: @import syntax para modularizar
- [ ] Teoria: .claude/rules/ como alternativa a CLAUDE.md monolitico
- [ ] Practica: configurar el CLAUDE.md del proyecto (ya hecho!)
- [ ] Practica: crear .claude/rules/ con archivos por tema
- [ ] Practica: usar /memory para verificar que archivos se cargan
- [ ] Pregunta de examen: Q6 (path-specific rules vs subdirectory CLAUDE.md)

### 1.2 — Custom slash commands y skills
**Task Statement 3.2**
- [ ] Teoria: .claude/commands/ (project-scoped, version control) vs ~/.claude/commands/ (personal)
- [ ] Teoria: .claude/skills/ con SKILL.md — frontmatter: context: fork, allowed-tools, argument-hint
- [ ] Teoria: context: fork para aislar output verbose del main conversation
- [ ] Teoria: skills (on-demand) vs CLAUDE.md (always-loaded)
- [ ] Practica: crear command /study-status en .claude/commands/
- [ ] Practica: crear command /quiz para generar preguntas de practica
- [ ] Practica: crear skill con context: fork y allowed-tools
- [ ] Pregunta de examen: Q4 (donde crear un /review command)

### 1.3 — Path-specific rules
**Task Statement 3.3**
- [ ] Teoria: .claude/rules/ con YAML frontmatter paths + glob patterns
- [ ] Teoria: se cargan SOLO cuando editas archivos que matchean
- [ ] Teoria: ventaja sobre directory-level CLAUDE.md para archivos dispersos (ej: tests)
- [ ] Practica: crear rule para **/*.test.ts con convenciones de testing
- [ ] Practica: crear rule para packages/mcp-server/**/* con convenciones MCP

### 1.4 — Plan mode vs direct execution
**Task Statement 3.4**
- [ ] Teoria: plan mode para cambios grandes, multiples approaches, decisiones arquitecturales
- [ ] Teoria: direct execution para cambios simples, bien definidos
- [ ] Teoria: Explore subagent para discovery verbose sin contaminar el contexto
- [ ] Practica: usar plan mode para disenar el MCP server (Domain 2)
- [ ] Practica: usar direct execution para un fix simple
- [ ] Pregunta de examen: Q5 (monolith to microservices — plan mode)

### 1.5 — Iterative refinement
**Task Statement 3.5**
- [ ] Teoria: input/output examples > prose descriptions para comunicar transformaciones
- [ ] Teoria: test-driven iteration — tests primero, iterar con failures
- [ ] Teoria: interview pattern — Claude hace preguntas antes de implementar
- [ ] Teoria: issues interrelacionados en un mensaje vs issues independientes secuenciales
- [ ] Practica: dar examples concretos de input/output para una transformacion
- [ ] Practica: escribir tests antes de implementar un tool del MCP server

### 1.6 — CI/CD integration
**Task Statement 3.6**
- [ ] Teoria: -p flag (--print) para modo no-interactivo en pipelines
- [ ] Teoria: --output-format json + --json-schema para output estructurado en CI
- [ ] Teoria: CLAUDE.md como contexto para CI (testing standards, review criteria)
- [ ] Teoria: session context isolation — instancia generadora != instancia revisora
- [ ] Teoria: incluir findings previos para evitar duplicados en re-reviews
- [ ] Practica: simular un CI review command con -p flag
- [ ] Pregunta de examen: Q10 (pipeline hangs — usar -p flag)

---

## Modulo 2: Tool Design & MCP Integration (18% del examen)

### 2.1 — Disenar tool interfaces claras
**Task Statement 2.1**
- [ ] Teoria: tool descriptions = mecanismo principal para tool selection
- [ ] Teoria: descriptions minimales → selection unreliable entre tools similares
- [ ] Teoria: incluir input formats, example queries, edge cases, boundaries
- [ ] Teoria: tools ambiguos/overlapping causan misrouting
- [ ] Teoria: system prompt wording afecta tool selection (keyword-sensitive)
- [ ] Practica: disenar get_customer vs lookup_order con descriptions claras
- [ ] Practica: renombrar/splitear tools para eliminar overlap
- [ ] Pregunta de examen: Q2 (minimal descriptions → expand descriptions)

### 2.2 — Structured error responses para MCP tools
**Task Statement 2.2**
- [ ] Teoria: isError flag en MCP para comunicar failures
- [ ] Teoria: tipos de error: transient, validation, business, permission
- [ ] Teoria: errores uniformes ("Operation failed") impiden recovery decisions
- [ ] Teoria: retryable vs non-retryable — metadata previene retries inutiles
- [ ] Practica: implementar error responses con errorCategory, isRetryable, description
- [ ] Practica: diferenciar access failure vs valid empty result

### 2.3 — Distribuir tools entre agents + tool_choice
**Task Statement 2.3**
- [ ] Teoria: demasiadas tools (18 vs 4-5) degrada reliability
- [ ] Teoria: agents con tools fuera de su especializacion tienden a mal-usarlas
- [ ] Teoria: scoped tool access — solo tools relevantes al rol
- [ ] Teoria: tool_choice: "auto" vs "any" vs forced {"type":"tool","name":"..."}
- [ ] Practica: configurar tool_choice forced para primer paso obligatorio
- [ ] Practica: usar tool_choice: "any" para garantizar tool call

### 2.4 — MCP servers en Claude Code y agent workflows
**Task Statement 2.4**
- [ ] Teoria: .mcp.json (project-level, shared) vs ~/.claude.json (user-level, personal)
- [ ] Teoria: environment variable expansion (${GITHUB_TOKEN})
- [ ] Teoria: tools de todos los MCP servers disponibles simultaneamente
- [ ] Teoria: MCP resources para content catalogs (reducir exploratory tool calls)
- [ ] Practica: crear .mcp.json con el MCP server del proyecto
- [ ] Practica: configurar env vars para credentials
- [ ] Practica: exponer un MCP resource (ej: customer catalog)

### 2.5 — Built-in tools (Read, Write, Edit, Bash, Grep, Glob)
**Task Statement 2.5**
- [ ] Teoria: Grep = content search (patrones en contenido de archivos)
- [ ] Teoria: Glob = file path pattern matching (buscar archivos por nombre/extension)
- [ ] Teoria: Read/Write = full file ops; Edit = targeted modifications (unique text match)
- [ ] Teoria: Edit falla con non-unique text → fallback Read + Write
- [ ] Teoria: incremental codebase understanding (Grep entry points → Read imports → trace)
- [ ] Practica: ejercicio usando cada tool en su caso correcto

---

## Modulo 3: Agentic Architecture & Orchestration (27% del examen)

### 3.1 — Agentic loop para ejecucion autonoma
**Task Statement 1.1**
- [ ] Teoria: lifecycle — send request → check stop_reason → execute tool → return result → repeat
- [ ] Teoria: stop_reason "tool_use" → continuar, "end_turn" → terminar
- [ ] Teoria: tool results se agregan al conversation history
- [ ] Teoria: model-driven decisions vs pre-configured sequences
- [ ] Teoria: anti-patterns: parsear NL para terminar loop, iteration caps arbitrarios
- [ ] Practica: implementar agentic loop basico en packages/agent-core/
- [ ] Practica: manejar stop_reason correctamente

### 3.2 — Multi-agent: coordinator-subagent
**Task Statement 1.2**
- [ ] Teoria: hub-and-spoke — coordinator maneja toda la comunicacion
- [ ] Teoria: subagents tienen contexto aislado (NO heredan del coordinator)
- [ ] Teoria: coordinator: task decomposition, delegation, result aggregation
- [ ] Teoria: riesgo de decomposicion demasiado narrow → coverage incompleta
- [ ] Practica: disenar coordinator que selecciona subagents dinamicamente
- [ ] Practica: implementar iterative refinement loop
- [ ] Pregunta de examen: Q7 (narrow decomposition → missing coverage)

### 3.3 — Subagent invocation, context passing, spawning
**Task Statement 1.3**
- [ ] Teoria: Task tool para spawning; allowedTools debe incluir "Task"
- [ ] Teoria: contexto debe ser explicito en el prompt — NO herencia automatica
- [ ] Teoria: AgentDefinition: descriptions, system prompts, tool restrictions
- [ ] Teoria: fork_session para branches paralelos de exploracion
- [ ] Practica: pasar findings completos en el prompt del subagent
- [ ] Practica: structured data separando content de metadata (URLs, pages)
- [ ] Practica: spawning paralelo — multiples Task calls en una respuesta

### 3.4 — Multi-step workflows con enforcement y handoff
**Task Statement 1.4**
- [ ] Teoria: programmatic enforcement (hooks, prerequisite gates) vs prompt-based guidance
- [ ] Teoria: compliance deterministica requerida → prompts solos tienen failure rate
- [ ] Teoria: structured handoff protocols (customer ID, root cause, refund, action)
- [ ] Practica: implementar prerequisito que bloquea process_refund hasta get_customer
- [ ] Practica: compilar handoff summary para escalation
- [ ] Pregunta de examen: Q1 (programmatic prerequisite para tool ordering)

### 3.5 — Agent SDK hooks
**Task Statement 1.5**
- [ ] Teoria: PostToolUse hooks — interceptar tool results para transformacion
- [ ] Teoria: tool call interception — interceptar outgoing calls para compliance
- [ ] Teoria: hooks = deterministic guarantees vs prompts = probabilistic compliance
- [ ] Practica: PostToolUse hook para normalizar formatos (timestamps, status codes)
- [ ] Practica: hook que bloquea refunds > $500 y redirige a escalation

### 3.6 — Task decomposition
**Task Statement 1.6**
- [ ] Teoria: prompt chaining (fixed sequential) vs dynamic adaptive decomposition
- [ ] Teoria: prompt chaining para reviews multi-aspecto predecibles
- [ ] Teoria: dynamic decomposition para investigaciones open-ended
- [ ] Practica: splitear code review en per-file analysis + cross-file integration pass
- [ ] Pregunta de examen: Q12 (14 files review → split into focused passes)

### 3.7 — Session state, resumption, forking
**Task Statement 1.7**
- [ ] Teoria: --resume <session-name> para continuar conversaciones
- [ ] Teoria: fork_session para branches independientes
- [ ] Teoria: informar al agent sobre cambios en archivos al resumir
- [ ] Teoria: nueva sesion con summary > resumir con tool results stale
- [ ] Practica: usar --resume con session names
- [ ] Practica: usar fork_session para comparar dos approaches

---

## Modulo 4: Prompt Engineering & Structured Output (20% del examen)

### 4.1 — Prompts con criterios explicitos
**Task Statement 4.1**
- [ ] Teoria: criterios explicitos > instrucciones vagas
- [ ] Teoria: "be conservative" NO mejora precision — criterios categoricos si
- [ ] Teoria: false positives altos destruyen confianza en todas las categorias
- [ ] Practica: escribir review criteria especifico (bugs/security: reportar, style: skip)
- [ ] Practica: definir severity criteria con code examples concretos
- [ ] Pregunta de examen: Q3 (escalation calibration — few-shot examples)

### 4.2 — Few-shot prompting
**Task Statement 4.2**
- [ ] Teoria: few-shot = tecnica mas efectiva para output consistente
- [ ] Teoria: demostrar handling de casos ambiguos con razonamiento
- [ ] Teoria: few-shot permite generalizacion a patrones nuevos
- [ ] Teoria: reduce hallucination en extraction tasks
- [ ] Practica: crear 2-4 few-shot examples para tool selection ambiguo
- [ ] Practica: few-shot examples para distinguir acceptable patterns vs genuine issues

### 4.3 — Structured output con tool_use y JSON schemas
**Task Statement 4.3**
- [ ] Teoria: tool_use con JSON schemas = approach mas confiable para structured output
- [ ] Teoria: tool_choice "auto" vs "any" vs forced — diferencias
- [ ] Teoria: strict schemas eliminan syntax errors, NO semantic errors
- [ ] Teoria: schema design: required vs optional, enums, nullable, "other" + detail
- [ ] Practica: definir extraction tool con JSON schema completo
- [ ] Practica: usar tool_choice "any" para garantizar structured output
- [ ] Practica: campos nullable para info que puede no existir en el source

### 4.4 — Validation, retry y feedback loops
**Task Statement 4.4**
- [ ] Teoria: retry-with-error-feedback — append validation errors al prompt
- [ ] Teoria: retries inutiles cuando info no existe en el source (vs format errors)
- [ ] Teoria: detected_pattern para analizar dismissal patterns
- [ ] Teoria: self-correction: calculated_total vs stated_total, conflict_detected booleans
- [ ] Practica: implementar validation-retry loop con error feedback
- [ ] Practica: distinguir cuando retry va a funcionar vs cuando no

### 4.5 — Batch processing
**Task Statement 4.5**
- [ ] Teoria: Message Batches API — 50% ahorro, hasta 24h, sin SLA de latencia
- [ ] Teoria: apropiado para non-blocking (overnight reports) vs blocking (pre-merge)
- [ ] Teoria: NO soporta multi-turn tool calling dentro de un request
- [ ] Teoria: custom_id para correlacionar request/response pairs
- [ ] Practica: disenar estrategia batch — calcular submission frequency para SLA
- [ ] Practica: manejar failures por custom_id, resubmit con modificaciones
- [ ] Pregunta de examen: Q11 (batch para tech debt reports, real-time para pre-merge)

### 4.6 — Multi-instance y multi-pass review
**Task Statement 4.6**
- [ ] Teoria: self-review limitado — retiene reasoning context de generacion
- [ ] Teoria: independent review instances (sin prior reasoning) son mas efectivas
- [ ] Teoria: multi-pass: per-file local analysis + cross-file integration
- [ ] Practica: usar segunda instancia de Claude para review sin contexto del generador

---

## Modulo 5: Context Management & Reliability (15% del examen)

### 5.1 — Manejar contexto en interacciones largas
**Task Statement 5.1**
- [ ] Teoria: progressive summarization pierde numeros, porcentajes, fechas
- [ ] Teoria: "lost in the middle" — modelo procesa bien inicio y fin, omite el medio
- [ ] Teoria: tool results acumulan tokens desproporcionalmente
- [ ] Teoria: conversation history completo en cada API request para coherencia
- [ ] Practica: extraer "case facts" block con datos transaccionales persistentes
- [ ] Practica: trimear tool outputs a solo campos relevantes
- [ ] Practica: colocar key findings al inicio + section headers

### 5.2 — Escalation y ambiguity resolution
**Task Statement 5.2**
- [ ] Teoria: triggers: customer pide humano, policy gaps, unable to progress
- [ ] Teoria: escalar inmediatamente si customer lo pide explicitamente
- [ ] Teoria: sentiment-based escalation y self-reported confidence son unreliable
- [ ] Teoria: multiples customer matches → pedir mas identifiers, NO heuristics
- [ ] Practica: agregar escalation criteria con few-shot al system prompt
- [ ] Practica: manejar multiple customer matches pidiendo additional identifiers

### 5.3 — Error propagation en multi-agent systems
**Task Statement 5.3**
- [ ] Teoria: structured error context (failure type, query, partial results, alternatives)
- [ ] Teoria: access failures (timeout, retry) vs valid empty results (no matches)
- [ ] Teoria: generic errors ocultan contexto valioso del coordinator
- [ ] Teoria: anti-patterns: suprimir errors silenciosamente O terminar todo el workflow
- [ ] Practica: retornar structured error context desde subagent
- [ ] Practica: coordinator que procede con partial results y anota coverage gaps
- [ ] Pregunta de examen: Q8 (structured error context para intelligent recovery)

### 5.4 — Context en large codebase exploration
**Task Statement 5.4**
- [ ] Teoria: context degradation en sessions largas — respuestas inconsistentes
- [ ] Teoria: scratchpad files para persistir findings entre context boundaries
- [ ] Teoria: subagent delegation para aislar verbose exploration
- [ ] Teoria: structured state persistence para crash recovery (manifests)
- [ ] Practica: spawning subagents para investigar preguntas especificas
- [ ] Practica: mantener scratchpad con key findings
- [ ] Practica: usar /compact para reducir context

### 5.5 — Human review workflows y confidence calibration
**Task Statement 5.5**
- [ ] Teoria: aggregate accuracy (97%) puede ocultar poor performance por tipo
- [ ] Teoria: stratified random sampling para medir error rates
- [ ] Teoria: field-level confidence scores calibrados con validation sets
- [ ] Practica: implementar modelo con field-level confidence
- [ ] Practica: routing low-confidence → human review

### 5.6 — Information provenance en multi-source synthesis
**Task Statement 5.6**
- [ ] Teoria: source attribution se pierde en summarization sin claim-source mappings
- [ ] Teoria: conflictos entre fuentes credibles → anotar con source attribution
- [ ] Teoria: temporal data — requerir publication/collection dates
- [ ] Practica: subagents outputean structured claim-source mappings
- [ ] Practica: synthesis con secciones well-established vs contested

---

## Escenarios del Examen (4 de 6 random)

- [ ] Scenario 1: Customer Support Resolution Agent (D1, D2, D5)
- [ ] Scenario 2: Code Generation with Claude Code (D3, D5)
- [ ] Scenario 3: Multi-Agent Research System (D1, D2, D5)
- [ ] Scenario 4: Developer Productivity with Claude (D2, D3, D1)
- [ ] Scenario 5: Claude Code for Continuous Integration (D3, D4)
- [ ] Scenario 6: Structured Data Extraction (D4, D5)

---

## Sample Questions Review

- [ ] Q1: Programmatic prerequisite for tool ordering (Answer: A)
- [ ] Q2: Expand tool descriptions for reliable selection (Answer: B)
- [ ] Q3: Escalation calibration with few-shot examples (Answer: A)
- [ ] Q4: Custom /review command in .claude/commands/ (Answer: A)
- [ ] Q5: Plan mode for monolith-to-microservices (Answer: A)
- [ ] Q6: .claude/rules/ with glob patterns for cross-directory conventions (Answer: A)
- [ ] Q7: Narrow coordinator decomposition as root cause (Answer: B)
- [ ] Q8: Structured error context for intelligent recovery (Answer: A)
- [ ] Q9: Scoped verify_fact tool for synthesis agent (Answer: A)
- [ ] Q10: -p flag for non-interactive CI pipelines (Answer: A)
- [ ] Q11: Batch API for overnight, real-time for blocking (Answer: A)
- [ ] Q12: Split review into per-file + cross-file passes (Answer: A)
