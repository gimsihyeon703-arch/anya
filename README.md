# agentsys

**19 specialized plugins for AI workflow automation.**

Task orchestration, PR workflow, slop detection, code review, drift detection, enhancement analysis, documentation sync, unified static analysis, perf investigations, topic research, agent config linting, cross-tool AI consultation, structured AI debate, workflow pattern learning, codebase onboarding, and contributor guidance.

- **Version:** 5.8.3
- **Author:** [Avi Fenesh](https://github.com/avifenesh)
- **Repository:** https://github.com/agent-sh/agentsys

---

## Install

```bash
# Install all 19 plugins into ~/.claude/skills/
node install.js

# Install only a specific category
node install.js --filter productivity
node install.js --filter development
node install.js --filter deployment
node install.js --filter automation

# Preview what would be installed
node install.js --dry-run

# List available plugins
node install.js --list
```

---

## Plugins

### Productivity

| Plugin | Version | Description |
|--------|---------|-------------|
| [next-task](https://github.com/agent-sh/next-task) | 1.1.1 | Master workflow orchestrator: autonomous workflow with model optimization (opus/sonnet/haiku), two-file state management, workflow enforcement gates, 8 specialist agents |
| [prepare-delivery](https://github.com/agent-sh/prepare-delivery) | 0.1.0 | Pre-ship quality gates: deslop, simplify, agnix, enhance, review loop, delivery validation, docs sync |
| [gate-and-ship](https://github.com/agent-sh/gate-and-ship) | 0.1.0 | Quality gates then ship - chains /prepare-delivery then /ship in one command |
| [drift-detect](https://github.com/agent-sh/drift-detect) | 1.0.0 | Deep repository analysis to realign project plans with code reality - detects drift, gaps, and creates prioritized reconstruction plans |
| [learn](https://github.com/agent-sh/learn) | 1.0.0 | Research topics online and create comprehensive learning guides with RAG-optimized indexes |
| [consult](https://github.com/agent-sh/consult) | 1.0.0 | Cross-tool AI consultation: get second opinions from Gemini CLI, Codex CLI, Claude Code, OpenCode, or Copilot CLI with model and thinking effort control |
| [debate](https://github.com/agent-sh/debate) | 1.0.0 | Structured multi-round debate between AI tools with proposer/challenger roles and verdict |
| [skillers](https://github.com/agent-sh/skillers) | 1.0.0 | Learn from workflow patterns across sessions and suggest skills, hooks, and agents to automate repetitive work |
| [onboard](https://github.com/agent-sh/onboard) | 0.1.0 | Codebase onboarding - automated data collection and interactive project orientation |
| [can-i-help](https://github.com/agent-sh/can-i-help) | 0.1.0 | Find where to contribute to any project - matches developer skills to test gaps, stale docs, bugspots, and open issues |

### Development

| Plugin | Version | Description |
|--------|---------|-------------|
| [deslop](https://github.com/agent-sh/deslop) | 1.0.0 | 3-phase AI slop detection: regex patterns (HIGH), multi-pass analyzers (MEDIUM), CLI tools (LOW) |
| [audit-project](https://github.com/agent-sh/audit-project) | 1.0.0 | Multi-agent iterative code review until zero issues remain |
| [enhance](https://github.com/agent-sh/enhance) | 1.0.0 | Master enhancement orchestrator: parallel analyzer execution for plugins, agents, docs, CLAUDE.md, and prompts with unified reporting |
| [sync-docs](https://github.com/agent-sh/sync-docs) | 1.0.0 | Standalone documentation sync: find outdated refs, update CHANGELOG, flag stale examples based on code changes |
| [repo-intel](https://github.com/agent-sh/repo-intel) | 0.2.0 | Unified static analysis via agent-analyzer - git history, AST symbols, project metadata, and doc-code sync |
| [perf](https://github.com/agent-sh/perf) | 1.0.0 | Rigorous performance investigation workflow with baselines, profiling, hypotheses, and evidence-backed decisions |
| [agnix](https://github.com/agent-sh/agnix) | 1.0.0 | Lint agent configuration files (SKILL.md, CLAUDE.md, hooks, MCP) against 385 rules across 10+ AI tools |

### Deployment

| Plugin | Version | Description |
|--------|---------|-------------|
| [ship](https://github.com/agent-sh/ship) | 1.0.0 | Complete PR workflow: commit to production, skips review when called from next-task, removes task from registry on cleanup, automatic rollback |

### Automation

| Plugin | Version | Description |
|--------|---------|-------------|
| [web-ctl](https://github.com/agent-sh/web-ctl) | 1.0.0 | Browser automation and web testing toolkit for AI agents - headless browser control, persistent sessions, auth handoff, and prompt injection defense |

---

## Programmatic API

```js
const agentsys = require('agentsys');

// All plugins
agentsys.list();

// Filter by category
agentsys.byCategory('development');

// Lookup by name
agentsys.get('next-task');

// Registry metadata
agentsys.meta(); // { name: 'agentsys', version: '5.8.3' }
```

---

## Requirements

- Node.js >= 18
- Git (for `install.js`)
- Claude Code (for running installed skills)
