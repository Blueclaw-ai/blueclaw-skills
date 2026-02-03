/**
 * @blueclaw/skills - Professional skill registry
 */

export type { Skill, SkillRegistry, ValidationResult } from './types.js';
export {
  validateSkill,
  validateRegistry,
  createSkill,
  createRegistry,
} from './registry.js';
export { exampleSkills } from './examples.js';
