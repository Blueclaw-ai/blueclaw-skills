import {
  Skill,
  SkillContext,
  SkillResult,
  mergeState,
} from '../core/index.js';

/**
 * Echo skill - returns input as output
 */
export const echo: Skill = {
  id: 'echo',
  name: 'Echo',
  version: '1.0.0',
  async execute(context: SkillContext): Promise<SkillResult> {
    try {
      const input = context.state?.input;

      if (typeof input !== 'string') {
        return {
          success: false,
          error: 'input must be a string',
        };
      }

      return {
        success: true,
        data: {
          output: input,
        },
        state: mergeState(context.state, { echo: true }),
      };
    } catch (err) {
      return {
        success: false,
        error: `Echo skill failed: ${String(err)}`,
      };
    }
  },
};
