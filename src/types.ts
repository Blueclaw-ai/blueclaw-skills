/**
 * Represents a single skill in the registry
 */
export interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
  version: string;
}

/**
 * Skill registry interface
 */
export interface SkillRegistry {
  version: string;
  skills: Skill[];
}

/**
 * Result of skill registry validation
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
