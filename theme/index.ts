// Theme entry point
import './styles/index.css'
import './layouts/layouts.css'

// Export theme configuration
export const themeConfig = {
  name: 'cloudticity-theme',
  version: '1.0.0',
  description: 'A clean and professional Slidev theme with blue/gray colors',
  author: 'Your Name',
  colorSchema: 'both' as const,
  defaults: {
    fonts: {
      sans: 'Inter, system-ui, -apple-system, sans-serif',
      serif: 'Georgia, serif',
      mono: 'Fira Code, monospace'
    },
    aspectRatio: '16/9' as const,
    canvasWidth: 980,
    lineNumbers: true,
    theme: 'cloudticity-theme'
  }
}

export default themeConfig