import {
  Skill,
  SkillContext,
  SkillResult,
  mergeState,
} from '../core/index.js';

interface WatcherInput {
  source?: string;
  payload?: unknown;
}

/**
 * Watcher skill - observes and records events with timestamps
 * MVP: placeholder for future external API integration
 */
export const watcher: Skill = {
  id: 'watcher',
  name: 'Watcher',
  version: '1.0.0',
  async execute(context: SkillContext): Promise<SkillResult> {
    try {
      const input = context.state?.input as Partial<WatcherInput> | undefined;

      // Validate input structure
      if (input !== undefined && typeof input !== 'object') {
        return {
          success: false,
          error: 'input must be an object with optional source and payload',
        };
      }

      const source = input?.source || 'unknown';
      const ts = Date.now();

      return {
        success: true,
        data: {
          observed: true,
          source,
          ts,
        },
        state: mergeState(context.state, {
          watcher_last_ts: ts,
          watcher_last_source: source,
        }),
      };
    } catch (err) {
      return {
        success: false,
        error: `Watcher skill failed: ${String(err)}`,
      };
    }
  },
};
