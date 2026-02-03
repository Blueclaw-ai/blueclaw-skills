# [Skill Name]

🦞 **[Short description of what this skill does.]**

## Overview

One or two sentences explaining the skill's purpose and use case.

## Interface

```typescript
interface [SkillName] extends Skill {
  id: string;
  name: string;
  version: string;
  execute(context: SkillContext): Promise<SkillResult>;
}
```

## Input

**SkillContext state:**

| Key | Type | Description |
|-----|------|-------------|
| `input` | `string` | (example) Description |

## Output

**SkillResult data:**

| Key | Type | Description |
|-----|------|-------------|
| `result` | `string` | (example) Description |

## Example

```typescript
import { [skillName] } from 'blueclaw-skills/skills/[skill-id]';

const result = await [skillName].execute({
  env: { platform: 'linux', arch: 'x64', nodeVersion: '20.0.0', timestamp: Date.now() },
  state: { input: 'example' }
});

console.log(result); // { success: true, data: { ... } }
```

## Error Handling

The skill returns `success: false` and an `error` message if:

- Input validation fails
- Processing encounters an error

## Version History

- **0.1.0** - Initial release
