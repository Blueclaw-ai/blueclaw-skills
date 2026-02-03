import { Skill, SkillRegistry, ValidationResult } from './types.js';

/**
 * Validates a skill object
 */
export function validateSkill(skill: unknown): ValidationResult {
  const errors: string[] = [];

  if (!skill || typeof skill !== 'object') {
    errors.push('Skill must be a non-null object');
    return { valid: false, errors };
  }

  const s = skill as Record<string, unknown>;

  if (typeof s.id !== 'string' || s.id.length === 0) {
    errors.push('Skill id must be a non-empty string');
  }

  if (typeof s.name !== 'string' || s.name.length === 0) {
    errors.push('Skill name must be a non-empty string');
  }

  if (typeof s.description !== 'string' || s.description.length === 0) {
    errors.push('Skill description must be a non-empty string');
  }

  if (typeof s.category !== 'string' || s.category.length === 0) {
    errors.push('Skill category must be a non-empty string');
  }

  if (typeof s.version !== 'string' || s.version.length === 0) {
    errors.push('Skill version must be a non-empty string');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validates a skill registry
 */
export function validateRegistry(registry: unknown): ValidationResult {
  const errors: string[] = [];

  if (!registry || typeof registry !== 'object') {
    errors.push('Registry must be a non-null object');
    return { valid: false, errors };
  }

  const r = registry as Record<string, unknown>;

  if (typeof r.version !== 'string' || r.version.length === 0) {
    errors.push('Registry version must be a non-empty string');
  }

  if (!Array.isArray(r.skills)) {
    errors.push('Registry skills must be an array');
  } else {
    for (let i = 0; i < r.skills.length; i++) {
      const skillValidation = validateSkill(r.skills[i]);
      if (!skillValidation.valid) {
        errors.push(
          `Skill at index ${i}: ${skillValidation.errors.join(', ')}`
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Creates a new skill
 */
export function createSkill(
  id: string,
  name: string,
  description: string,
  category: string,
  version: string
): Skill {
  return { id, name, description, category, version };
}

/**
 * Creates a new skill registry
 */
export function createRegistry(version: string, skills: Skill[]): SkillRegistry {
  return { version, skills };
}
