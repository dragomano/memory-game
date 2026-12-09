import { mount as svelteMount, unmount as svelteUnmount } from 'svelte';
import App from './App.svelte';

export { getMessage } from './locales.js';

export interface MemoryGameOptions {
  locale?: string;
  translations?: Record<string, string>;
}

export interface MemoryGameInstance {
  destroy: () => Promise<void>;
  $set: (props: Record<string, unknown>) => void;
}

export function mount(
  target: HTMLElement,
  options?: MemoryGameOptions
): MemoryGameInstance {
  const app = svelteMount(App, {
    target,
    props: options ?? {},
  });

  return {
    destroy: () => svelteUnmount(app),
    $set: (props) => {
      if (typeof props.locale === 'string') {
        app.setLocale(props.locale);
      }
    },
  };
}
