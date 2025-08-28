# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Slidev presentation project** with a custom theme called "cloudticity-theme". Slidev is a slides maker and presenter designed for developers that uses Markdown to create presentations.

### Architecture

- **Root presentation**: Main slides are in `slides.md` using the seriph theme
- **Custom theme**: Located in `theme/` directory with its own package.json
- **Components**: Vue components in `components/` for interactive elements
- **External snippets**: Code snippets in `snippets/` directory that can be embedded in slides

The project structure follows Slidev conventions:
- `slides.md` - Main presentation content with frontmatter configuration
- `components/` - Custom Vue components available in slides
- `theme/` - Custom Slidev theme with layouts, components, and styles
- `pages/` - Additional slide pages that can be imported

## Development Commands

### Installation and Setup
```bash
pnpm install
```

### Development Server
```bash
pnpm dev
# or
npm run dev
# Opens development server at http://localhost:3030
```

### Build Commands
```bash
pnpm build
# or  
npm run build
# Builds static files to dist/ directory
```

### Export Options
```bash
pnpm export
# or
npm run export  
# Exports slides to PDF or other formats
```

## Key Configuration

### Package Management
- Uses **PNPM** as the primary package manager (pnpm-lock.yaml present)
- NPM scripts are available as fallback

### Deployment
- **Netlify**: Configured in netlify.toml (builds to dist/, uses Node 20)
- **Vercel**: Configured in vercel.json with SPA routing

### Theme Configuration
The custom theme in `theme/package.json` defines:
- Color schema support for both light/dark modes
- Default fonts: Inter (sans), Georgia (serif), Fira Code (mono)
- 16/9 aspect ratio with 980px canvas width
- Line numbers enabled by default
- Custom theme is still under construction

## Slidev-Specific Patterns

### Slide Content
- Main content in `slides.md` with YAML frontmatter
- Uses Vue components directly in Markdown (e.g., `<Counter :count="10" />`)
- Custom layouts available in `theme/` for slide layouts such a mermaid diagram formatting & layout
- Supports advanced features: animations, diagrams, LaTeX, interactive elements

### Code Integration
- External code snippets referenced with `<<< @/snippets/filename.ts#snippet`
- Monaco editor integration available with `{monaco}` blocks
- TypeScript hover information with TwoSlash syntax

### Custom Components
- Vue components with UnoCSS utility classes
- Example: Counter component uses flex layouts and utility-first styling
- Components automatically available in all slides

## Development Notes

- The project uses **Slidev v52.1.0** with Vue 3.5.18
- Presentations support themes, layouts, components, and interactive elements  
- External code snippets should be placed in `snippets/` directory
- Custom layouts and components go in `theme/` directory structure