declare module '*.svelte' {
  import type { Component } from 'svelte';
  const component: Component<Record<string, unknown>, { setLocale: (locale: string) => void }>;
  export default component;
}
