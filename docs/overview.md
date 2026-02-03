# Architecture Overview

## Repository Structure

- **src/** - TypeScript source files
- **dist/** - Compiled JavaScript output (generated)
- **docs/** - Documentation

## Technology Stack

- **Language:** TypeScript 5.3+
- **Module System:** ESM (NodeNext)
- **Node Version:** 20+
- **Build Tool:** TypeScript Compiler (tsc)
- **Runtime Dependencies:** None

## Build Process

TypeScript source files are compiled to JavaScript with:
- Declaration files (`.d.ts`) for type information
- Source maps for debugging
- Strict type checking enabled

```bash
npm run build      # Compile once
npm run dev        # Watch mode with incremental compilation
npm run typecheck  # Type check without output
```

## Design Principles

1. **Zero Runtime Dependencies** - Lightweight and secure
2. **Strict Type Safety** - Compile-time error detection
3. **ESM First** - Modern JavaScript module system
4. **Deterministic Output** - Reproducible builds
5. **Minimal Surface Area** - Clear public API boundaries
