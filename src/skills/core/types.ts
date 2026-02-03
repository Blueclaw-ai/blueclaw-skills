/**
 * Runtime environment information
 */
export interface RuntimeEnv {
  platform: string;
  arch: string;
  nodeVersion: string;
  timestamp: number;
}

/**
 * Context passed to a skill execution
 */
export interface SkillContext {
  env: RuntimeEnv;
  state?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

/**
 * Result returned from skill execution
 */
export interface SkillResult {
  success: boolean;
  data?: Record<string, unknown>;
  error?: string;
  state?: Record<string, unknown>;
}

/**
 * Skill interface
 */
export interface Skill {
  id: string;
  name: string;
  version: string;
  execute: (context: SkillContext) => Promise<SkillResult> | SkillResult;
}
