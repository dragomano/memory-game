# @dragomano/memory-game

Classic memory training game. Built with Svelte 5, framework-agnostic output.

## Install

```bash
pnpm install @dragomano/memory-game
```

## Usage

```js
import { mount } from '@dragomano/memory-game';

const game = mount(document.getElementById('game'), {
  locale: 'en',
  // or pass your own translations:
  // translations: { ... }
});

// Change the language or remove the game.
game.$set({ locale: 'ru' });
await game.destroy();
```

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `locale` | `string` | `'en'` | Language code (uses built-in translations) |
| `translations` | `Record<string,string>` | — | Custom translations (overrides built-in) |

### Built-in locales

Import separately: `import en from '@dragomano/memory-game/locales/en.json'`

Available: `en`, `ru`, `de`, `fr`, `es`, `it`, `pt`, `nl`, `pl`, `uk`, `sv`, `da`, `nb`, `cs`, `sl`, `el`, `tr`, `ar`.

## Artwork

The cards use Emoji One (v1) artwork under CC BY-SA 4.0. [Emoji One (v1) icon set](https://icon-sets.iconify.design/emojione-v1/)
