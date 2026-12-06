/**
 * Canonical GitHub language colors shared across the studio UI,
 * Express sync API, and GitHub Actions updater script.
 * Keep this module dependency-free so native Node ESM can import it directly.
 */
export const LANGUAGE_COLOR_MAP: Record<string, string> = {
  TypeScript: '#3178c6',
  MATLAB: '#e16737',
  JavaScript: '#f1e05a',
  CSS: '#563d7c',
  Java: '#b07219',
  Python: '#3572a5',
  Rust: '#dea584',
  Go: '#00add8',
  HTML: '#e34c26',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Shell: '#89e051',
  Dart: '#00b4ab',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  SCSS: '#c6538c',
  Jupyter: '#da5b0b',
  'Jupyter Notebook': '#da5b0b',
};
