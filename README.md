# Professional Portfolio - Astro MVP

A modern portfolio site demonstrating both framework-agnostic and framework-based approaches to web development.

## Tech Stack

- **Astro** - Static site generation with partial hydration
- **React** - Interactive components (React Demo page only)
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS (React Demo page)
- **Web Components** - Native browser APIs for reusable UI components

## Project Structure

```
src/
  components/
    Counter.tsx                 # React component example
    ToggleButton.ts             # Web Component example
  layouts/
    Layout.astro                # Base layout with navigation
  pages/
    index.astro                 # Landing page
    about.astro                 # About page
    web-components-demo.astro   # Web Components showcase
    react-demo.astro            # React + Tailwind showcase
  styles/
    globals.css                 # Global styles
```

## Key Features

### Framework-Agnostic Main Site
- Home and About pages use pure HTML, CSS, and TypeScript
- Zero JavaScript overhead for static content
- Optimal Core Web Vitals performance

### Web Components Demo Page
- Showcases native Web Components using Shadow DOM
- ToggleButton component demonstrates Custom Elements API
- No framework dependencies—pure browser standards
- Ideal for creating portable, reusable UI components
- Includes comparison of all three approaches

### React Demo Page
- Showcases React and Tailwind CSS capabilities
- Interactive Counter component with state management
- Demonstrates when frameworks are beneficial
- Uses Astro's `client:load` directive for efficient hydration

### Design Philosophy
- Build with the minimum necessary complexity
- Choose tools based on project requirements
- Clean, maintainable code with TypeScript
- Pragmatic technology selection: no frameworks, Web Components, or React as needed

## Getting Started

### Prerequisites
- Node.js 18+ (or pnpm, yarn)
- npm/yarn/pnpm package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

The site will be available at `http://localhost:3000`

## Development

### Adding New Pages
Create a new `.astro` file in `src/pages/`:

```astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="Page Title">
  <h1>Your Content</h1>
</Layout>
```

### Adding React Components
Create a `.tsx` file in `src/components/` and use it in your Astro pages:

```astro
---
import MyComponent from '../components/MyComponent';
---

<Layout title="Page">
  <MyComponent client:load />
</Layout>
```

### Adding Web Components
Create a `.ts` file in `src/components/` that extends `HTMLElement`:

```typescript
export class MyComponent extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  private render() {
    this.shadowRoot.innerHTML = `
      <style>/* component styles */</style>
      <div><!-- component markup --></div>
    `;
  }
}

customElements.define('my-component', MyComponent);
```

Then import and use in any `.astro` file:

```astro
---
import '../components/MyComponent';
---

<Layout title="Page">
  <my-component></my-component>
</Layout>
```

## Astro Hydration Strategies

Use these directives on React components to control when they load:

- `client:load` - Load immediately (Counter example)
- `client:idle` - Load when browser is idle
- `client:visible` - Load when component enters viewport
- `client:only` - Client-side render only

## Marketing Angle

This portfolio demonstrates pragmatic web development across three complementary approaches:

1. **Static Content (No Framework)** - Fast, lightweight pages with zero JavaScript overhead
2. **Reusable Components (Web Components)** - Portable UI libraries that work with any framework or standalone
3. **Complex Interactivity (React)** - Full-featured components for data-heavy applications

**Key Message**: "Framework fatigue is optional. Choose the right tool for the job."

This approach showcases:
- Deep understanding of web fundamentals and standards
- Expertise with modern frameworks (React)
- Ability to build performant, accessible experiences
- Pragmatic decision-making over trend-following

## Deployment

Build for production:

```bash
npm run build
```

The `dist/` folder contains your static site, ready to deploy to any static host (Vercel, Netlify, GitHub Pages, etc).

## License

MIT
