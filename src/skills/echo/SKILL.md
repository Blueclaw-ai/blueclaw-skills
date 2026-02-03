# Echo

🦞 **Returns the input as output. Simple reference skill.**

## Overview

The Echo skill is a basic reference implementation that echoes back whatever input it receives. It demonstrates core skill patterns: input validation, state merging, and error handling. Perfect for testing and as a template for simple skills.

## Interface

```typescript
interface EchoSkill extends Skill {
  id: 'echo';
  name: 'Echo';
  version: '1.0.0';
  execute(context: SkillContext): Promise<SkillResult>;
}
```

## Input

**SkillContext state:**

| Key | Type | Description |
|-----|------|-------------|
| `input` | `string` | Text to echo back |

## Output

**SkillResult data:**

| Key | Type | Description |
|-----|------|-------------|
| `output` | `string` | The echoed input text |

**SkillResult state:**

| Key | Type | Description |
|-----|------|-------------|
| `echo` | `boolean` | Always `true` after execution |

## Example

```typescript
import { echo } from 'blueclaw-skills/skills/echo';

const result = await echo.execute({
  env: { platform: 'linux', arch: 'x64', nodeVersion: '20.0.0', timestamp: Date.now() },
  state: { input: 'Hello, World!' }
});

console.log(result);
// {
//   success: true,
//   data: { output: 'Hello, World!' },
//   state: { input: 'Hello, World!', echo: true }
// }
```

## Error Handling

The skill returns `success: false` if:

- `input` is not provided or not a string - returns `"input must be a string"`
- Any unexpected error occurs during execution

## Version History

- **1.0.0** - Initial release
