# Watcher

🦞 **Observes and records events with timestamps. MVP scaffold for external integrations.**

## Overview

The Watcher skill captures observations from various sources and records them with precise timestamps. Designed as a central point for monitoring and observability, it currently provides a clean interface and local event recording. Future versions will support external API integrations for persistence and real-time alerts.

## Interface

```typescript
interface WatcherSkill extends Skill {
  id: 'watcher';
  name: 'Watcher';
  version: '1.0.0';
  execute(context: SkillContext): Promise<SkillResult>;
}

interface WatcherInput {
  source?: string;
  payload?: unknown;
}
```

## Input

**SkillContext state:**

| Key | Type | Description |
|-----|------|-------------|
| `input` | `WatcherInput` | Observation event with optional source and payload |
| `input.source` | `string?` | Source identifier (e.g., 'webhook', 'sensor', 'api') - defaults to 'unknown' |
| `input.payload` | `unknown?` | Optional event payload for future integration |

## Output

**SkillResult data:**

| Key | Type | Description |
|-----|------|-------------|
| `observed` | `boolean` | Always `true` when observation succeeds |
| `source` | `string` | Source of the observation |
| `ts` | `number` | Unix timestamp (milliseconds) of observation |

**SkillResult state:**

| Key | Type | Description |
|-----|------|-------------|
| `watcher_last_ts` | `number` | Timestamp of last successful observation |
| `watcher_last_source` | `string` | Source of last successful observation |

## Example

```typescript
import { watcher } from 'blueclaw-skills/skills/watcher';

const result = await watcher.execute({
  env: { platform: 'linux', arch: 'x64', nodeVersion: '20.0.0', timestamp: Date.now() },
  state: {
    input: {
      source: 'webhook',
      payload: { event: 'user_login', user_id: 42 }
    }
  }
});

console.log(result);
// {
//   success: true,
//   data: {
//     observed: true,
//     source: 'webhook',
//     ts: 1707008400123
//   },
//   state: {
//     input: { source: 'webhook', payload: { ... } },
//     watcher_last_ts: 1707008400123,
//     watcher_last_source: 'webhook'
//   }
// }
```

## Error Handling

The skill returns `success: false` if:

- `input` is provided but is not an object - returns `"input must be an object with optional source and payload"`
- Any unexpected error occurs during execution

## Notes

- **MVP Phase**: Currently provides in-memory observation recording
- **No External Calls**: This version has no network or API dependencies
- **Future Enhancements**: Planned support for external storage, webhooks, and real-time streaming

## Version History

- **1.0.0** - Initial MVP scaffold with local timestamp recording
