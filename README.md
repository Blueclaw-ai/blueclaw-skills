# blueclaw-skills

Professional skill registry for Blueclaw AI.

## Overview

Repository foundation for managing and validating AI agent skills. Built with TypeScript ESM, Node 20+, and zero runtime dependencies.

## Skills

| Skill | Description |
|-------|-------------|
| **core** | Shared types and utilities (Skill, SkillContext, SkillResult, mergeState) |
| **echo** | Simple reference skill that echoes input as output |
| **watcher** | Observes and records events with timestamps (MVP scaffold) |
| **publisher** | Prepares publish payloads with metadata (MVP scaffold) |

## Quick Start

### Installation

```bash
npm install @blueclaw/skills
```

### Basic Usage

```typescript
import { echo, publisher, Skill, SkillContext } from '@blueclaw/skills';

// Use a built-in skill
const result = await echo.execute({
  env: { platform: 'linux', arch: 'x64', nodeVersion: '20.0.0', timestamp: Date.now() },
  state: { input: 'Hello' }
});

console.log(result); // { success: true, data: { output: 'Hello' }, ... }

// Import types for custom skills
const mySkill: Skill = {
  id: 'my-skill',
  name: 'My Skill',
  version: '1.0.0',
  async execute(context: SkillContext) {
    return { success: true, data: { greeting: 'Hello!' } };
  }
};
```

### Import Options

```typescript
// Everything from root
import { echo, watcher, publisher, Skill, SkillContext, mergeState } from '@blueclaw/skills';

// Core types only
import { Skill, SkillContext, SkillResult, mergeState } from '@blueclaw/skills/core';

// Individual skills
import { echo } from '@blueclaw/skills/skills/echo';
import { watcher } from '@blueclaw/skills/skills/watcher';
import { publisher } from '@blueclaw/skills/skills/publisher';
```

## Development

```bash
npm run dev        # Watch mode
npm run build      # Build TypeScript
npm run typecheck  # Type check
npm run lint       # Lint (placeholder)
npm run test       # Tests (placeholder)
```

## Documentation

- [Architecture Overview](./docs/overview.md) - Repository structure and design principles
- [Security Guidelines](./docs/security.md) - Security, determinism, and best practices
- [Skill Template](./src/skills/_template/SKILL.md) - Template for new skills

## License

MIT
