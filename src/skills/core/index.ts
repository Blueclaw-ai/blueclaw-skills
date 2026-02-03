/**
 * Shared skill types and utilities
 */

export type {
  RuntimeEnv,
  SkillContext,
  SkillResult,
  Skill,
} from './types.js';

/**
 * Merges state objects, with later objects taking precedence
 */
export function mergeState(
  ...objects: (Record<string, unknown> | undefined)[]
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const obj of objects) {
    if (obj && typeof obj === 'object') {
      Object.assign(result, obj);
    }
  }

  return result;
}
