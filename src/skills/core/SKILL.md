# Core Skill Types

🦞 **Shared interfaces and utilities for all skills.**

## Overview

The core skill module provides type definitions and helpers that all skills build upon. It establishes the contract for skill execution, context passing, and result handling.

## Interface

```typescript
interface Skill {
  id: string;
  name: string;
  version: string;
  execute(context: SkillContext): Promise<SkillResult> | SkillResult;
}
```

## Input

**SkillContext:**

| Key | Type | Description |
|-----|------|-------------|
| `env` | `RuntimeEnv` | Runtime environment info (platform, arch, nodeVersion, timestamp) |
| `state` | `Record<string, unknown>` | Optional execution state passed between skills |
| `metadata` | `Record<string, unknown>` | Optional metadata for skill execution |

## Output

**SkillResult:**

| Key | Type | Description |
|-----|------|-------------|
| `success` | `boolean` | Whether the skill executed successfully |
| `data` | `Record<string, unknown>` | Optional result data from skill execution |
| `error` | `string` | Optional error message if success is false |
| `state` | `Record<string, unknown>` | Optional updated state for downstream skills |

## Example

```typescript
import { Skill, SkillContext, SkillResult, mergeState } from 'blueclaw-skills/core';

const mySkill: Skill = {
  id: 'my-skill',
  name: 'My Skill',
  version: '1.0.0',
  async execute(context: SkillContext): Promise<SkillResult> {
    try {
      const result = await doSomething(context.state);
      return {
        success: true,
        data: result,
        state: mergeState(context.state, { processed: true })
      };
    } catch (err) {
      return {
        success: false,
        error: String(err)
      };
    }
  }
};
```

## Utilities

**mergeState(...objects)**

Merges multiple state objects with later objects taking precedence.

```typescript
const merged = mergeState(
  { a: 1, b: 2 },
  { b: 3, c: 4 }
); // { a: 1, b: 3, c: 4 }
```

## Version History

- **0.1.0** - Initial release with RuntimeEnv, SkillContext, SkillResult, Skill interfaces
