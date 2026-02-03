# blueclaw-skills

Professional skill registry for blueclaw-dockyard.

## Features

- **Type-safe**: Full TypeScript support with strict type checking
- **Lightweight**: Zero runtime dependencies, only dev dependencies
- **Validation**: Built-in skill and registry validation
- **Extensible**: Easy to add new skills and categories

## Installation

```bash
npm install @blueclaw/skills
```

## Usage

### Create a skill

```typescript
import { createSkill, createRegistry } from '@blueclaw/skills';

const analysisSkill = createSkill(
  'analysis',
  'Data Analysis',
  'Analyze and interpret data patterns',
  'analytics',
  '1.0.0'
);
```

### Validate a skill

```typescript
import { validateSkill } from '@blueclaw/skills';

const result = validateSkill(mySkill);
if (!result.valid) {
  console.error('Validation errors:', result.errors);
}
```

### Create a registry

```typescript
import { createRegistry, exampleSkills } from '@blueclaw/skills';

const registry = createRegistry('1.0.0', exampleSkills);
```

### Validate a registry

```typescript
import { validateRegistry } from '@blueclaw/skills';

const result = validateRegistry(myRegistry);
if (!result.valid) {
  console.error('Validation errors:', result.errors);
}
```

## API

### Types

- `Skill`: Represents a single skill with id, name, description, category, and version
- `SkillRegistry`: Contains a version and array of skills
- `ValidationResult`: Result of validation with valid flag and error messages

### Functions

- `createSkill(id, name, description, category, version)`: Creates a new skill
- `createRegistry(version, skills)`: Creates a new skill registry
- `validateSkill(skill)`: Validates a skill object
- `validateRegistry(registry)`: Validates a skill registry

## Development

```bash
# Build
npm run build

# Type check
npm run typecheck

# Watch mode
npm run dev
```

## License

MIT
